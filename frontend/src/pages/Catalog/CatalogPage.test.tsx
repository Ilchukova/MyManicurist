import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { http, HttpResponse } from "msw";
import { server } from "../../mocks/node";
import CatalogPage from "./CatalogPage";

function renderCatalog() {
  return render(
    <MemoryRouter>
      <CatalogPage />
    </MemoryRouter>
  );
}

describe("CatalogPage", () => {
  it("показывает список мастеров после загрузки", async () => {
    renderCatalog();

    expect(await screen.findByText("Алина Петрова")).toBeInTheDocument();
    expect(screen.getByText("Мария Соколова")).toBeInTheDocument();
    expect(screen.getByText("Виктория Ким")).toBeInTheDocument();
    expect(screen.getByText("Полина Егорова")).toBeInTheDocument();
  });

  it("ищет мастера по имени", async () => {
    const user = userEvent.setup();

    renderCatalog();

    await screen.findByText("Алина Петрова");

    await user.type(
      screen.getByPlaceholderText("Поиск по имени"),
      "Мария"
    );

    expect(screen.getByText("Мария Соколова")).toBeInTheDocument();
    expect(screen.queryByText("Алина Петрова")).not.toBeInTheDocument();
  });

  it("фильтрует мастеров по району", async () => {
    const user = userEvent.setup();

    renderCatalog();

    await screen.findByText("Алина Петрова");

    await user.click(screen.getByRole("button", { name: "Эжва" }));

    expect(screen.getByText("Виктория Ким")).toBeInTheDocument();
    expect(screen.queryByText("Алина Петрова")).not.toBeInTheDocument();
    expect(screen.queryByText("Мария Соколова")).not.toBeInTheDocument();
  });

  it("показывает сообщение при ошибке загрузки", async () => {
    server.use(
      http.get("/api/masters", () =>
        HttpResponse.json(
          { message: "Ошибка сервера" },
          { status: 500 }
        )
      )
    );

    renderCatalog();

    expect(
      await screen.findByText(
        "Не удалось загрузить мастеров. Проверьте подключение и попробуйте обновить страницу."
      )
    ).toBeInTheDocument();
  });

  it("показывает сообщение, если мастеров нет", async () => {
    server.use(
      http.get("/api/masters", () =>
        HttpResponse.json({
          items: [],
          page: 1,
          total: 0,
        })
      )
    );

    renderCatalog();

    expect(
      await screen.findByText(
        "Ничего не нашли. Попробуйте изменить фильтры."
      )
    ).toBeInTheDocument();
  });
});