import { afterEach, describe, expect, it, vi } from "vitest";
import {
  analyzeInvestment,
  getInvestmentMarketSnapshot,
  getApiUserHeaders,
  getApiUserId,
  previewInvestmentImport,
  simulateCanIBuy,
  updateMarketIndicators
} from "./api";

function mockFetch(data: unknown, ok = true) {
  const fetchMock = vi.fn().mockResolvedValue({
    ok,
    json: vi.fn().mockResolvedValue(data)
  });

  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}

describe("api helpers", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("builds Bearer headers from the app token", () => {
    expect(getApiUserId({ id: "user-id", email: "user@example.com", appToken: "token" })).toBe("user-id");
    expect(getApiUserHeaders({ appToken: "token" })).toEqual({
      Authorization: "Bearer token"
    });
  });

  it("throws when the app token is missing", () => {
    expect(getApiUserId({ email: "user@example.com", name: "User" })).toBeNull();
    expect(() => getApiUserHeaders({ email: "user@example.com", name: "User" })).toThrow("Sessao sem token");
  });

  it("posts can-i-buy simulations with auth headers and json body", async () => {
    const fetchMock = mockFetch({
      ready: true,
      decision: "CAN_BUY",
      message: "Cabe sem drama."
    });

    await simulateCanIBuy(
      { email: "user@example.com", appToken: "token" },
      {
        description: "Tenis",
        amountCents: 25000,
        installmentsCount: 1,
        paymentType: "DEBIT"
      }
    );

    expect(fetchMock).toHaveBeenCalledWith(
      "http://localhost:3333/api/simulator/can-i-buy",
      expect.objectContaining({
        method: "POST",
        headers: expect.objectContaining({
          "content-type": "application/json",
          Authorization: "Bearer token"
        }),
        body: JSON.stringify({
          description: "Tenis",
          amountCents: 25000,
          installmentsCount: 1,
          paymentType: "DEBIT"
        })
      })
    );
  });

  it("returns the investment import preview payload", async () => {
    mockFetch({
      preview: {
        institution: "XP",
        fileType: "CSV",
        status: "READY_FOR_CONFIRMATION",
        summary: {
          operations: 1,
          incomes: 0,
          positions: 0,
          assets: 1,
          reviewItems: 0
        },
        rows: [],
        issues: [],
        nextStep: "user_confirmation_required"
      }
    });

    const preview = await previewInvestmentImport(
      { email: "user@example.com", appToken: "token" },
      {
        institution: "XP",
        fileType: "CSV",
        content: "data,..."
      }
    );

    expect(preview.status).toBe("READY_FOR_CONFIRMATION");
    expect(preview.summary.operations).toBe(1);
  });

  it("throws when investment analysis fails", async () => {
    mockFetch({ error: "boom" }, false);

    await expect(
      analyzeInvestment({ email: "user@example.com", appToken: "token" }, { ticker: "PETR4" })
    ).rejects.toThrow("Nao foi possivel gerar a analise inteligente.");
  });

  it("loads an investment market snapshot with auth headers", async () => {
    const fetchMock = mockFetch({
      snapshot: {
        requestedTicker: "PETR4",
        ticker: "PETR4",
        name: "Petroleo Brasileiro SA Pfd",
        currency: "BRL",
        fetchedAt: "2026-06-30T03:10:00.000Z",
        marketData: {
          price: 38.14,
          dailyChangePercent: 0.21,
          source: "brapi"
        },
        fundamentals: {
          pl: 4.56,
          source: "brapi"
        },
        news: [],
        sources: [{ name: "brapi", kind: "quote", status: "ok" }],
        warnings: []
      }
    });

    const snapshot = await getInvestmentMarketSnapshot({ email: "user@example.com", appToken: "token" }, "petr4");

    expect(snapshot.ticker).toBe("PETR4");
    expect(snapshot.marketData?.price).toBe(38.14);
    expect(fetchMock).toHaveBeenCalledWith(
      "http://localhost:3333/api/investments/market-snapshot/PETR4",
      expect.objectContaining({
        headers: {
          Authorization: "Bearer token"
        },
        cache: "no-store"
      })
    );
  });

  it("posts a market indicator update with auth headers", async () => {
    const fetchMock = mockFetch({
      updated: 1,
      indicators: [
        {
          id: "selic",
          code: "SELIC_META",
          name: "Meta Selic",
          value: 10.5,
          referenceAt: "2026-06-30T00:00:00.000Z",
          source: "Banco Central SGS",
          updatedAt: "2026-06-30T03:20:00.000Z"
        }
      ]
    });

    const result = await updateMarketIndicators({ email: "user@example.com", appToken: "token" });

    expect(result.updated).toBe(1);
    expect(fetchMock).toHaveBeenCalledWith(
      "http://localhost:3333/api/market-data/update",
      expect.objectContaining({
        method: "POST",
        headers: {
          Authorization: "Bearer token"
        },
        cache: "no-store"
      })
    );
  });
});
