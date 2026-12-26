import { describe, expect, it } from "vitest";

import { SERVICE_PAGES } from "./service-pages";
import { SERVICES } from "./services";

describe("service landing pages", () => {
  it("have unique slugs", () => {
    const slugs = SERVICE_PAGES.map((page) => page.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("only reference services that exist", () => {
    const ids = new Set(SERVICES.map((service) => service.id));
    SERVICE_PAGES.forEach((page) =>
      page.serviceIds.forEach((id) => expect(ids.has(id)).toBe(true)),
    );
  });

  it("keep titles and descriptions within search-result limits", () => {
    SERVICE_PAGES.forEach((page) => {
      expect(page.title.length).toBeLessThanOrEqual(65);
      expect(page.description.length).toBeLessThanOrEqual(160);
    });
  });

  it("make no price, rating or delivery claims", () => {
    const text = JSON.stringify(SERVICE_PAGES);
    expect(text).not.toMatch(/₹|rs\.? ?\d|rating|same[- ]day|24 hours/i);
  });
});
