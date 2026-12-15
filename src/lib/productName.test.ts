import { normalizeProductName } from "./productName";

describe("normalizeProductName", () => {
  it("turns an all-caps name into title case", () => {
    expect(normalizeProductName("C • BLACK ACID WASH 01")).toBe("C • Black Acid Wash 01");
  });

  it("leaves a name that is already mixed case alone", () => {
    expect(normalizeProductName("C • Corduroy Black 01")).toBe("C • Corduroy Black 01");
    expect(normalizeProductName("iD Tee")).toBe("iD Tee");
  });

  it("keeps single letters, numbers and symbols as they are", () => {
    expect(normalizeProductName("C • TEE 02")).toBe("C • Tee 02");
  });

  it("trims and collapses extra spaces", () => {
    expect(normalizeProductName("  C •  BLACK   TEE ")).toBe("C • Black Tee");
  });

  it("returns an empty string for an empty name", () => {
    expect(normalizeProductName("")).toBe("");
  });
});
