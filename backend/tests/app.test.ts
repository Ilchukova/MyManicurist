import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { buildApp } from "../src/app.js";

const prismaMock = vi.hoisted(() => ({
  $queryRaw: vi.fn(),
  $disconnect: vi.fn(),
  user: {
    findMany: vi.fn(),
  },
  master: {
    findMany: vi.fn(),
    count: vi.fn(),
  },
}));

vi.mock("../src/plugins/prisma.js", async () => {
  const fp = (await import("fastify-plugin")).default;

  return {
    default: fp(async (app) => {
      app.decorate("prisma", prismaMock as never);
    }),
  };
});

describe("Backend API", () => {
  let app: Awaited<ReturnType<typeof buildApp>>;

  beforeAll(async () => {
    app = await buildApp();
    await app.ready();
  });

  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterAll(async () => {
    await app.close();
  });

  describe("GET /api/health", () => {
    it("возвращает успешный статус, если база данных доступна", async () => {
      prismaMock.$queryRaw.mockResolvedValueOnce([{ "?column?": 1 }]);

      const response = await app.inject({
        method: "GET",
        url: "/api/health",
      });

      expect(response.statusCode).toBe(200);
      expect(response.json()).toEqual({ ok: true });
      expect(prismaMock.$queryRaw).toHaveBeenCalledOnce();
    });

    it("возвращает 503, если база данных недоступна", async () => {
      prismaMock.$queryRaw.mockRejectedValueOnce(
        new Error("Database connection failed"),
      );

      const response = await app.inject({
        method: "GET",
        url: "/api/health",
      });

      expect(response.statusCode).toBe(503);
      expect(response.json()).toMatchObject({
        title: "Service Unavailable",
        status: 503,
        detail: "Database ping failed",
      });
    });
  });

  describe("GET /api/masters", () => {
    it("возвращает пустой каталог мастеров", async () => {
      prismaMock.master.findMany.mockResolvedValueOnce([]);
      prismaMock.master.count.mockResolvedValueOnce(0);

      const response = await app.inject({
        method: "GET",
        url: "/api/masters",
      });

      expect(response.statusCode).toBe(200);
      expect(response.json()).toEqual({
        items: [],
        page: 1,
        total: 0,
      });
    });

    it("применяет параметры пагинации", async () => {
      prismaMock.master.findMany.mockResolvedValueOnce([]);
      prismaMock.master.count.mockResolvedValueOnce(0);

      const response = await app.inject({
        method: "GET",
        url: "/api/masters?page=2&pageSize=5",
      });

      expect(response.statusCode).toBe(200);
      expect(response.json()).toMatchObject({
        page: 2,
        total: 0,
      });

      expect(prismaMock.master.findMany).toHaveBeenCalledWith(
        expect.objectContaining({
          skip: 5,
          take: 5,
        }),
      );
    });

    it("ограничивает размер страницы значением 100", async () => {
      prismaMock.master.findMany.mockResolvedValueOnce([]);
      prismaMock.master.count.mockResolvedValueOnce(0);

      const response = await app.inject({
        method: "GET",
        url: "/api/masters?pageSize=200",
      });

      expect(response.statusCode).toBe(200);

      expect(prismaMock.master.findMany).toHaveBeenCalledWith(
        expect.objectContaining({
          take: 100,
        }),
      );
    });
  });
});