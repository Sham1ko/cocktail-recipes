import { describe, expect, it } from "vitest";

import {
  FAVORITES_STORAGE_KEY,
  isValidFavorite,
  parseFavorites,
  toFavoriteSnapshot,
} from "./favorites";

const fullDrink = {
  idDrink: "11007",
  strDrink: "Margarita",
  strDrinkThumb:
    "https://www.thecocktaildb.com/images/media/drink/5noda61589575158.jpg",
  strCategory: "Ordinary Drink",
  strAlcoholic: "Alcoholic",
  strGlass: "Margarita glass",
  strInstructions: "Rub the rim of the glass with the lime slice.",
  strIngredient1: "Tequila",
  strMeasure1: "1 3/4 shot",
  strTags: "IBA,ContemporaryClassic",
  strVideo: null,
  dateModified: "2015-08-18 14:42:59",
};

describe("FAVORITES_STORAGE_KEY", () => {
  it("uses the versioned favorites storage key", () => {
    expect(FAVORITES_STORAGE_KEY).toBe("cocktail-recipes:favorites-v1");
  });
});

describe("isValidFavorite", () => {
  it("accepts objects with non-empty string idDrink and strDrink", () => {
    expect(isValidFavorite(fullDrink)).toBe(true);
    expect(isValidFavorite({ idDrink: "11007", strDrink: "Margarita" })).toBe(
      true,
    );
    expect(
      isValidFavorite({
        idDrink: "11007",
        strDrink: "Margarita",
        extra: "value",
      }),
    ).toBe(true);
  });

  it("rejects null, undefined, and primitives", () => {
    expect(isValidFavorite(null)).toBe(false);
    expect(isValidFavorite(undefined)).toBe(false);
    expect(isValidFavorite("11007")).toBe(false);
    expect(isValidFavorite(42)).toBe(false);
    expect(isValidFavorite(true)).toBe(false);
    expect(isValidFavorite(false)).toBe(false);
    expect(isValidFavorite(0)).toBe(false);
    expect(isValidFavorite("")).toBe(false);
  });

  it("rejects objects without usable idDrink and strDrink", () => {
    expect(isValidFavorite({})).toBe(false);
    expect(isValidFavorite({ strDrink: "Margarita" })).toBe(false);
    expect(isValidFavorite({ idDrink: "11007" })).toBe(false);
    expect(isValidFavorite({ idDrink: "", strDrink: "Margarita" })).toBe(false);
    expect(isValidFavorite({ idDrink: " ", strDrink: "Margarita" })).toBe(
      false,
    );
    expect(isValidFavorite({ idDrink: null, strDrink: "Margarita" })).toBe(
      false,
    );
    expect(isValidFavorite({ idDrink: 11007, strDrink: "Margarita" })).toBe(
      false,
    );
    expect(isValidFavorite({ idDrink: true, strDrink: "Margarita" })).toBe(
      false,
    );
    expect(isValidFavorite({ idDrink: {}, strDrink: "Margarita" })).toBe(false);
    expect(isValidFavorite({ idDrink: [], strDrink: "Margarita" })).toBe(false);
    expect(isValidFavorite({ idDrink: "11007", strDrink: "" })).toBe(false);
    expect(isValidFavorite({ idDrink: "11007", strDrink: "  " })).toBe(false);
    expect(isValidFavorite({ idDrink: "11007", strDrink: 42 })).toBe(false);
    expect(isValidFavorite(["11007"])).toBe(false);
  });
});

describe("toFavoriteSnapshot", () => {
  it("keeps only idDrink, strDrink, and strDrinkThumb", () => {
    const snapshot = toFavoriteSnapshot(fullDrink);

    expect(snapshot).toEqual({
      idDrink: "11007",
      strDrink: "Margarita",
      strDrinkThumb: fullDrink.strDrinkThumb,
    });
    expect(Object.keys(snapshot)).toEqual([
      "idDrink",
      "strDrink",
      "strDrinkThumb",
    ]);

    const droppedKeys = [
      "strCategory",
      "strAlcoholic",
      "strGlass",
      "strInstructions",
      "strIngredient1",
      "strMeasure1",
      "strTags",
      "strVideo",
      "dateModified",
    ];
    for (const key of droppedKeys) {
      expect(snapshot).not.toHaveProperty(key);
    }
  });

  it("returns a new object without mutating the drink", () => {
    const original = structuredClone(fullDrink);
    const snapshot = toFavoriteSnapshot(fullDrink);

    expect(snapshot).not.toBe(fullDrink);
    expect(fullDrink).toEqual(original);
  });

  it("keeps all three keys when fields are missing", () => {
    expect(toFavoriteSnapshot({ idDrink: "11007" })).toStrictEqual({
      idDrink: "11007",
      strDrink: undefined,
      strDrinkThumb: undefined,
    });
  });

  it("handles empty input", () => {
    expect(toFavoriteSnapshot({})).toStrictEqual({
      idDrink: undefined,
      strDrink: undefined,
      strDrinkThumb: undefined,
    });
  });
});

describe("parseFavorites", () => {
  it("returns an empty list for null, undefined, and empty strings", () => {
    expect(parseFavorites(null)).toEqual([]);
    expect(parseFavorites(undefined)).toEqual([]);
    expect(parseFavorites("")).toEqual([]);
  });

  it("returns an empty list for malformed JSON", () => {
    expect(parseFavorites("{")).toEqual([]);
    expect(parseFavorites("not json")).toEqual([]);
    expect(parseFavorites("[{")).toEqual([]);
    expect(parseFavorites('{"idDrink":}')).toEqual([]);
    expect(parseFavorites("   ")).toEqual([]);
  });

  it("returns an empty list for non-array JSON", () => {
    expect(parseFavorites("{}")).toEqual([]);
    expect(parseFavorites('{"idDrink":"11007"}')).toEqual([]);
    expect(parseFavorites('"x"')).toEqual([]);
    expect(parseFavorites("1")).toEqual([]);
    expect(parseFavorites("true")).toEqual([]);
    expect(parseFavorites("null")).toEqual([]);
  });

  it("returns an empty list for an empty JSON array", () => {
    expect(parseFavorites("[]")).toEqual([]);
  });

  it("filters out invalid entries from an array", () => {
    const raw = JSON.stringify([
      null,
      {},
      { idDrink: "" },
      { idDrink: null },
      { idDrink: 0 },
      { idDrink: false },
      { strDrink: "Missing id" },
      { idDrink: "11007" },
      { idDrink: "11007", strDrink: " " },
      { idDrink: true, strDrink: "Bool" },
      { idDrink: {}, strDrink: "Object" },
      "string",
      42,
      true,
      [],
    ]);

    expect(parseFavorites(raw)).toEqual([]);
  });

  it("keeps valid entries and drops invalid neighbors", () => {
    const margarita = {
      idDrink: "11007",
      strDrink: "Margarita",
      strDrinkThumb: "https://example.com/margarita.jpg",
    };
    const daiquiri = {
      idDrink: "11006",
      strDrink: "Daiquiri",
      strDrinkThumb: "https://example.com/daiquiri.jpg",
      strCategory: "Ordinary Drink",
    };
    const raw = JSON.stringify([
      margarita,
      null,
      {},
      { idDrink: "" },
      { idDrink: "11007" },
      { idDrink: true, strDrink: "Bool" },
      daiquiri,
      { strDrink: "Missing id" },
      "junk",
      [],
    ]);

    expect(parseFavorites(raw)).toEqual([margarita, daiquiri]);
  });

  it("drops duplicate ids and trims padded ids", () => {
    const raw = JSON.stringify([
      { idDrink: "11007", strDrink: "Margarita" },
      { idDrink: " 11007 ", strDrink: "Duplicate Margarita" },
      { idDrink: "11006", strDrink: "Daiquiri" },
    ]);

    expect(parseFavorites(raw)).toEqual([
      { idDrink: "11007", strDrink: "Margarita" },
      { idDrink: "11006", strDrink: "Daiquiri" },
    ]);
  });

  it("keeps all valid entries unchanged", () => {
    const entries = [
      { idDrink: "11007", strDrink: "Margarita", strDrinkThumb: "a.jpg" },
      { idDrink: "11006", strDrink: "Daiquiri", strDrinkThumb: "b.jpg" },
      { idDrink: "11005", strDrink: "Dry Martini", strDrinkThumb: "c.jpg" },
    ];

    expect(parseFavorites(JSON.stringify(entries))).toEqual(entries);
  });

  it("parses JSON surrounded by whitespace", () => {
    const entries = [{ idDrink: "11007", strDrink: "Margarita" }];

    expect(parseFavorites(`  ${JSON.stringify(entries)}  `)).toEqual(entries);
  });

  it("round-trips snapshots written as JSON", () => {
    const snapshot = toFavoriteSnapshot(fullDrink);

    expect(parseFavorites(JSON.stringify([snapshot]))).toEqual([snapshot]);
  });
});
