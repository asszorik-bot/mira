import { describe, expect, it } from "vitest";
import { FORMATS, formatTenge, getFormat, savings } from "@/lib/course";

describe("course prices", () => {
  it("self-study shows 70 000 crossed out and sells for 49 000", () => {
    const self = getFormat("self");
    expect(self?.oldPrice).toBe(70_000);
    expect(self?.price).toBe(49_000);
  });

  it("online with the expert sells just under 150 000", () => {
    expect(getFormat("online")?.price).toBe(149_000);
  });

  it("offline in Aktobe sells just under 180 000", () => {
    expect(getFormat("offline")?.price).toBe(179_000);
  });

  it("every crossed-out price is higher than the real one", () => {
    for (const f of FORMATS) expect(savings(f)).toBeGreaterThan(0);
  });

  it("formats tenge with thousands separators", () => {
    expect(formatTenge(49_000)).toBe("49\u00A0000\u00A0₸");
  });
});
