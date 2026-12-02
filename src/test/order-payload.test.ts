import { afterEach, describe, expect, it, vi } from "vitest";

import { storeApi } from "../lib/api";

type FetchCall = [string, RequestInit];

function stubFetchOnce(payload: unknown) {
  const fetchMock = vi.fn(async () => ({
    ok: true,
    status: 200,
    json: async () => payload,
  }));
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}

describe("storeApi.createOrder", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("sends productName in the order creation request body", async () => {
    const fetchMock = stubFetchOnce({ data: { orderNumber: "XLX-2026-000001" } });

    await storeApi.createOrder({
      productName: "Hair Dryer",
      fullName: "Test Customer",
      address: "123 Main Street, Karachi",
      phone: "03001234567",
      quantity: 1,
      paymentMethod: "cod",
    });

    const [url, init] = fetchMock.mock.calls[0] as unknown as FetchCall;
    expect(url).toContain("/orders");
    expect(init.method).toBe("POST");

    const body = JSON.parse(String(init.body)) as Record<string, unknown>;
    expect(body["productName"]).toBe("Hair Dryer");
  });
});
