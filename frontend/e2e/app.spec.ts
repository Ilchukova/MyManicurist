import { test, expect } from "@playwright/test";

const testMaster = {
  id: "e2e-master",
  name: "Анна Иванова",
  district: "Центр",
  styleTags: ["минимализм", "френч"],
  avatar: "https://example.com/avatar.jpg",
  status: "active" as const,
  rating: 4.9,
  reviewCount: 12,
  bio: "Мастер маникюра с опытом работы",
  services: [
    {
      id: "service-1",
      masterId: "e2e-master",
      name: "Маникюр",
      price: 1500,
      durationMin: 90,
    },
  ],
  portfolio: [],
  reviews: [],
  availableSlots: [],
};

test("переход с главной страницы в каталог мастеров", async ({ page }) => {
  await page.route("**/api/masters**", async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        items: [testMaster],
        page: 1,
        total: 1,
      }),
    });
  });

  await page.goto("/");

  await expect(
    page.getByRole("heading", { name: /Красивые ногти/ })
  ).toBeVisible();

  await page.getByRole("link", { name: "Мастера", exact: true }).click();

  await expect(
    page.getByRole("heading", { name: /Каталог мастеров/ })
  ).toBeVisible();

  await expect(page.getByText("Анна Иванова")).toBeVisible();
  await expect(page.getByText("Свободна")).toBeVisible();
});

test("поиск мастера и фильтрация по району", async ({ page }) => {
  const secondMaster = {
    ...testMaster,
    id: "e2e-master-2",
    name: "Мария Петрова",
    district: "Эжва",
  };

  await page.route("**/api/masters**", async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        items: [testMaster, secondMaster],
        page: 1,
        total: 2,
      }),
    });
  });

  await page.goto("/");

  await page.getByRole("link", { name: "Мастера", exact: true }).click();

  const search = page.getByPlaceholder("Поиск по имени");

  await search.fill("Мария");

  await expect(page.getByText("Мария Петрова")).toBeVisible();
  await expect(page.getByText("Анна Иванова")).toHaveCount(0);

  await search.clear();

  await page.getByRole("button", { name: "Эжва", exact: true }).click();

  await expect(page.getByText("Мария Петрова")).toBeVisible();
  await expect(page.getByText("Анна Иванова")).toHaveCount(0);
});

test("показывает сообщение, если каталог мастеров пуст", async ({ page }) => {
  await page.route("**/api/masters**", async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        items: [],
        page: 1,
        total: 0,
      }),
    });
  });

  await page.goto("/");

  await page.getByRole("link", { name: "Мастера", exact: true }).click();

  await expect(
    page.getByText("Ничего не нашли. Попробуйте изменить фильтры.")
  ).toBeVisible();

  await expect(page.getByText("Найдено мастеров: 0")).toBeVisible();
});

test("показывает сообщение при ошибке загрузки каталога", async ({ page }) => {
  await page.route("**/api/masters**", async (route) => {
    await route.fulfill({
      status: 500,
      contentType: "application/json",
      body: JSON.stringify({
        message: "Ошибка сервера",
      }),
    });
  });

  await page.goto("/");

  await page.getByRole("link", { name: "Мастера", exact: true }).click();

  await expect(
    page.getByText(
      "Не удалось загрузить мастеров. Проверьте подключение и попробуйте обновить страницу."
    )
  ).toBeVisible();

  await expect(
    page.getByRole("button", { name: "Обновить страницу" })
  ).toBeVisible();
});