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
    it("РІРѕР·РІСЂР°С‰Р°РµС‚ СѓСЃРїРµС€РЅС‹Р№ СЃС‚Р°С‚СѓСЃ, РµСЃР»Рё Р±Р°Р·Р° РґР°РЅРЅС‹С… РґРѕСЃС‚СѓРїРЅР°", async () => {
      prismaMock.$queryRaw.mockResolvedValueOnce([{ "?column?": 1 }]);

      const response = await app.inject({
        method: "GET",
        url: "/api/health",
      });

      expect(response.statusCode).toBe(200);
      expect(response.json()).toEqual({ ok: true });
      expect(prismaMock.$queryRaw).toHaveBeenCalledOnce();
    });

    it("РІРѕР·РІСЂР°С‰Р°РµС‚ 503, РµСЃР»Рё Р±Р°Р·Р° РґР°РЅРЅС‹С… РЅРµРґРѕСЃС‚СѓРїРЅР°", async () => {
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
    it("РІРѕР·РІСЂР°С‰Р°РµС‚ РїСѓСЃС‚РѕР№ РєР°С‚Р°Р»РѕРі РјР°СЃС‚РµСЂРѕРІ", async () => {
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

    it("РїСЂРёРјРµРЅСЏРµС‚ РїР°СЂР°РјРµС‚СЂС‹ РїР°РіРёРЅР°С†РёРё", async () => {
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

    it("РѕРіСЂР°РЅРёС‡РёРІР°РµС‚ СЂР°Р·РјРµСЂ СЃС‚СЂР°РЅРёС†С‹ Р·РЅР°С‡РµРЅРёРµРј 100", async () => {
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

  describe("GET /api/users", () => {
    it("РІРѕР·РІСЂР°С‰Р°РµС‚ СЃРїРёСЃРѕРє РїРѕР»СЊР·РѕРІР°С‚РµР»РµР№", async () => {
      prismaMock.user.findMany.mockResolvedValueOnce([
        { id: "u1", email: "admin@example.com" },
        { id: "u2", email: "user@example.com" },
      ]);

      const response = await app.inject({
        method: "GET",
        url: "/api/users",
      });

      expect(response.statusCode).toBe(200);
      expect(response.json()).toEqual([
        { id: "u1", email: "admin@example.com" },
        { id: "u2", email: "user@example.com" },
      ]);

      expect(prismaMock.user.findMany).toHaveBeenCalledOnce();
    });
  });

  describe("РќРµСЃСѓС‰РµСЃС‚РІСѓСЋС‰РёР№ РјР°СЂС€СЂСѓС‚", () => {
    it("РІРѕР·РІСЂР°С‰Р°РµС‚ 404 РІ С„РѕСЂРјР°С‚Рµ Problem Details", async () => {
      const response = await app.inject({
        method: "GET",
        url: "/api/unknown",
      });

      expect(response.statusCode).toBe(404);
      expect(response.headers["content-type"]).toContain(
        "application/problem+json",
      );

      expect(response.json()).toMatchObject({
        type: "about:blank",
        title: "Not Found",
        status: 404,
        instance: "/api/unknown",
      });
    });
  });
});