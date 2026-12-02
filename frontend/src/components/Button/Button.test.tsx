import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Button } from "./Button";

describe("Button", () => {
  it("отображает переданный текст", () => {
    render(<Button>Записаться</Button>);

    expect(
      screen.getByRole("button", { name: "Записаться" })
    ).toBeInTheDocument();
  });

  it("вызывает обработчик при нажатии", async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();

    render(<Button onClick={handleClick}>Нажать</Button>);

    await user.click(screen.getByRole("button", { name: "Нажать" }));

    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("не позволяет нажать на отключённую кнопку", async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();

    render(
      <Button disabled onClick={handleClick}>
        Недоступно
      </Button>
    );

    const button = screen.getByRole("button", { name: "Недоступно" });

    expect(button).toBeDisabled();

    await user.click(button);

    expect(handleClick).not.toHaveBeenCalled();
  });

  it("передаёт выбранный тип кнопки", () => {
    render(<Button type="submit">Отправить</Button>);

    expect(
      screen.getByRole("button", { name: "Отправить" })
    ).toHaveAttribute("type", "submit");
  });
});