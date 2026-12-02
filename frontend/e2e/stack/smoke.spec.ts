import { test, expect } from "@playwright/test";

test("backend доступен и подключен к базе данных", async ({ request }) => {
  const response = await request.get("/api/health");

  expect(response.status()).toBe(200);
  await expect(response).toBeOK();
  await expect(response.json()).resolves.toEqual({ ok: true });
});

test("backend возвращает пользователей из PostgreSQL", async ({ request }) => {
  const response = await request.get("/api/users");

  expect(response.status()).toBe(200);

  const users = await response.json();

  expect(Array.isArray(users)).toBe(true);
  expect(users.length).toBeGreaterThanOrEqual(2);
  expect(users).toEqual(
    expect.arrayContaining([
      expect.objectContaining({ id: "u1" }),
      expect.objectContaining({ id: "u2" }),
    ])
  );
});

test("несуществующий API-маршрут возвращает Problem Details", async ({
  request,
}) => {
  const response = await request.get("/api/unknown-stack-test-route");

  expect(response.status()).toBe(404);
  expect(response.headers()["content-type"]).toContain(
    "application/problem+json"
  );

  const body = await response.json();

  expect(body).toMatchObject({
    title: "Not Found",
    status: 404,
  });
});

test("OpenAPI-документация доступна через NGINX", async ({ request }) => {
  const response = await request.get("/openapi.json");

  expect(response.status()).toBe(200);

  const specification = await response.json();

  expect(specification.openapi).toBe("3.1.0");
  expect(specification.info.title).toBe("MyManicurist API");
});

test("главная страница frontend доступна через NGINX", async ({ page }) => {
  await page.goto("/");

  await expect(
    page.getByRole("heading", { name: /Красивые ногти/ })
  ).toBeVisible();

  await expect(
    page.getByRole("link", { name: "Мастера", exact: true })
  ).toBeVisible();
});