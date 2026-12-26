import { describe, expect, it } from "vitest";

import { tArray } from "@/i18n/tArray";

import { whatsappLink } from "./constants";
import { serializeJsonLd } from "./jsonLd";
import { pageMeta } from "./seo";

describe("whatsappLink", () => {
  it("encodes the message into a wa.me URL", () => {
    const link = whatsappLink("Hi & hello");
    expect(link.startsWith("https://wa.me/")).toBe(true);
    expect(link).toContain(encodeURIComponent("Hi & hello"));
  });
});

describe("serializeJsonLd", () => {
  it("escapes < so data cannot close the script tag", () => {
    expect(serializeJsonLd({ text: "</script><b>" })).not.toContain("<");
  });

  it("round-trips through JSON.parse", () => {
    expect(JSON.parse(serializeJsonLd({ a: "x<y" }))).toEqual({ a: "x<y" });
  });
});

describe("tArray", () => {
  it("returns an empty list for non-arrays", () => {
    expect(tArray("services.items.missing")).toEqual([]);
  });

  it("keeps only object items", () => {
    expect(tArray<{ q: string }>([{ q: "a" }, "bad", null])).toEqual([{ q: "a" }]);
  });
});

describe("pageMeta", () => {
  it("always sets a canonical, an og:image and matching Twitter text", () => {
    const meta = pageMeta({ title: "T", description: "D", path: "/about" });
    expect(meta.alternates?.canonical).toBe("/about");
    expect(meta.openGraph?.images).toBeDefined();
    expect(meta.twitter?.title).toBe("T");
  });
});
