import { describe, expect, it } from "vitest";

import {
  DEFAULT_SELECTION,
  EXPLORE_GROUPS,
  QUERY_KEYS,
  effectiveSelection,
  hasAnySelection,
  intersectCocktails,
  isSameSelection,
  pickExploreQuery,
  queryFromSelection,
  selectionFromQuery,
} from "./explore";

const ALL_OPTIONS = {
  category: ["Cocktail", "Shot", "Ordinary Drink"],
  glass: ["Martini glass", "Highball glass"],
  alcohol: ["Alcoholic", "Non alcoholic"],
};

const drink = (idDrink) => ({ idDrink });

describe("explore constants", () => {
  it("defines the filter groups and their query keys", () => {
    expect(EXPLORE_GROUPS).toEqual(["category", "glass", "alcohol"]);
    expect(QUERY_KEYS).toEqual({
      category: "cat",
      glass: "glass",
      alcohol: "alc",
    });
  });

  it("exposes a frozen default selection", () => {
    expect(DEFAULT_SELECTION).toEqual({
      category: "Cocktail",
      glass: null,
      alcohol: null,
    });
    expect(Object.isFrozen(DEFAULT_SELECTION)).toBe(true);
  });
});

describe("isSameSelection", () => {
  it("returns true for identical selections", () => {
    expect(isSameSelection(DEFAULT_SELECTION, { ...DEFAULT_SELECTION })).toBe(
      true,
    );
    expect(
      isSameSelection(
        { category: "Shot", glass: "Martini glass", alcohol: "Alcoholic" },
        { category: "Shot", glass: "Martini glass", alcohol: "Alcoholic" },
      ),
    ).toBe(true);
  });

  it("normalizes missing, undefined, and null group values", () => {
    expect(isSameSelection(DEFAULT_SELECTION, { category: "Cocktail" })).toBe(
      true,
    );
    expect(
      isSameSelection(
        { category: "Cocktail", glass: null, alcohol: null },
        { category: "Cocktail", glass: undefined, alcohol: undefined },
      ),
    ).toBe(true);
    expect(
      isSameSelection(
        { category: "Shot", glass: undefined, alcohol: null },
        { category: "Shot", glass: null, alcohol: undefined },
      ),
    ).toBe(true);
  });

  it("returns false when any group differs", () => {
    const base = { category: "Cocktail", glass: null, alcohol: null };
    expect(isSameSelection(base, { ...base, category: "Shot" })).toBe(false);
    expect(isSameSelection(base, { ...base, glass: "Martini glass" })).toBe(
      false,
    );
    expect(isSameSelection(base, { ...base, alcohol: "Alcoholic" })).toBe(
      false,
    );
    expect(
      isSameSelection(
        { category: "Cocktail", glass: "Martini glass", alcohol: null },
        { category: "Cocktail", glass: "Highball glass", alcohol: null },
      ),
    ).toBe(false);
  });

  it("handles null and undefined inputs", () => {
    expect(isSameSelection(null, null)).toBe(true);
    expect(isSameSelection(undefined, undefined)).toBe(true);
    expect(isSameSelection(null, undefined)).toBe(true);
    expect(isSameSelection(null, {})).toBe(true);
    expect(isSameSelection(undefined, {})).toBe(true);
    expect(isSameSelection(null, { category: "Cocktail" })).toBe(false);
    expect(isSameSelection({ category: "Cocktail" }, null)).toBe(false);
    expect(isSameSelection(null, { glass: "Martini glass" })).toBe(false);
  });
});

describe("hasAnySelection", () => {
  it("returns false when every group is empty", () => {
    expect(
      hasAnySelection({ category: null, glass: null, alcohol: null }),
    ).toBe(false);
    expect(
      hasAnySelection({
        category: undefined,
        glass: undefined,
        alcohol: undefined,
      }),
    ).toBe(false);
    expect(hasAnySelection({})).toBe(false);
    expect(hasAnySelection({ category: "", glass: "", alcohol: "" })).toBe(
      false,
    );
    expect(hasAnySelection(null)).toBe(false);
    expect(hasAnySelection(undefined)).toBe(false);
  });

  it("returns true when any group has a value", () => {
    expect(
      hasAnySelection({ category: "Cocktail", glass: null, alcohol: null }),
    ).toBe(true);
    expect(
      hasAnySelection({
        category: null,
        glass: "Martini glass",
        alcohol: null,
      }),
    ).toBe(true);
    expect(
      hasAnySelection({ category: null, glass: null, alcohol: "Alcoholic" }),
    ).toBe(true);
    expect(
      hasAnySelection({
        category: "Shot",
        glass: "Martini glass",
        alcohol: "Alcoholic",
      }),
    ).toBe(true);
  });
});

describe("effectiveSelection", () => {
  it("returns a clone of the default for an empty selection", () => {
    const emptyInputs = [
      {},
      null,
      undefined,
      { category: null, glass: null, alcohol: null },
    ];

    for (const input of emptyInputs) {
      const result = effectiveSelection(input);
      expect(result).toEqual(DEFAULT_SELECTION);
      expect(result).not.toBe(DEFAULT_SELECTION);
    }
  });

  it("returns a distinct clone on every call", () => {
    const first = effectiveSelection({});
    const second = effectiveSelection({});
    expect(first).not.toBe(second);
  });

  it("does not expose the frozen default selection", () => {
    const result = effectiveSelection({});
    result.category = "Shot";
    result.glass = "Martini glass";
    result.alcohol = "Alcoholic";

    expect(DEFAULT_SELECTION).toEqual({
      category: "Cocktail",
      glass: null,
      alcohol: null,
    });
    expect(effectiveSelection({})).toEqual(DEFAULT_SELECTION);
  });

  it("keeps given values and nulls the remaining groups", () => {
    expect(effectiveSelection({ glass: "Martini glass" })).toEqual({
      category: null,
      glass: "Martini glass",
      alcohol: null,
    });
    expect(
      effectiveSelection({ category: "Shot", alcohol: "Alcoholic" }),
    ).toEqual({
      category: "Shot",
      glass: null,
      alcohol: "Alcoholic",
    });
    expect(effectiveSelection({ category: "Cocktail" })).toEqual({
      category: "Cocktail",
      glass: null,
      alcohol: null,
    });
  });

  it("normalizes undefined values to null", () => {
    expect(
      effectiveSelection({
        category: undefined,
        glass: "Highball glass",
        alcohol: undefined,
      }),
    ).toEqual({
      category: null,
      glass: "Highball glass",
      alcohol: null,
    });
  });

  it("drops unknown keys and leaves the input untouched", () => {
    const input = { category: "Shot", unknown: "value" };
    const result = effectiveSelection(input);

    expect(result).toEqual({
      category: "Shot",
      glass: null,
      alcohol: null,
    });
    expect(result).not.toHaveProperty("unknown");
    expect(input).toEqual({ category: "Shot", unknown: "value" });
  });
});

describe("selectionFromQuery", () => {
  const emptySelection = { category: null, glass: null, alcohol: null };

  it("accepts valid category, glass, and alcohol strings", () => {
    expect(
      selectionFromQuery(
        { cat: "Shot", glass: "Martini glass", alc: "Non alcoholic" },
        ALL_OPTIONS,
      ),
    ).toEqual({
      category: "Shot",
      glass: "Martini glass",
      alcohol: "Non alcoholic",
    });
  });

  it("drops unknown values to null", () => {
    expect(
      selectionFromQuery(
        { cat: "Not a category", glass: "Not a glass", alc: "Not an alcohol" },
        ALL_OPTIONS,
      ),
    ).toEqual(emptySelection);
  });

  it("drops array values even when they contain valid options", () => {
    expect(
      selectionFromQuery(
        { cat: ["Shot"], glass: ["Martini glass"], alc: ["Alcoholic"] },
        ALL_OPTIONS,
      ),
    ).toEqual(emptySelection);
  });

  it("drops non-string values", () => {
    expect(
      selectionFromQuery(
        { cat: 1, glass: true, alc: { value: "Alcoholic" } },
        ALL_OPTIONS,
      ),
    ).toEqual(emptySelection);
  });

  it("handles missing or malformed options safely", () => {
    expect(selectionFromQuery({ cat: "Shot" })).toEqual(emptySelection);
    expect(selectionFromQuery({ cat: "Shot" }, undefined)).toEqual(
      emptySelection,
    );
    expect(selectionFromQuery({ cat: "Shot" }, null)).toEqual(emptySelection);
    expect(selectionFromQuery({ cat: "Shot" }, {})).toEqual(emptySelection);
    expect(
      selectionFromQuery(
        { cat: "Shot", glass: "Martini glass" },
        {
          category: "Shot",
          glass: null,
        },
      ),
    ).toEqual(emptySelection);
  });

  it("handles missing queries safely", () => {
    expect(selectionFromQuery(null, ALL_OPTIONS)).toEqual(emptySelection);
    expect(selectionFromQuery(undefined, ALL_OPTIONS)).toEqual(emptySelection);
    expect(selectionFromQuery({}, ALL_OPTIONS)).toEqual(emptySelection);
  });

  it("keeps valid values while dropping invalid ones", () => {
    expect(
      selectionFromQuery(
        { cat: "Shot", glass: "Bogus glass", alc: "Alcoholic" },
        ALL_OPTIONS,
      ),
    ).toEqual({
      category: "Shot",
      glass: null,
      alcohol: "Alcoholic",
    });
  });

  it("only reads the mapped query keys", () => {
    expect(
      selectionFromQuery(
        { category: "Shot", alcohol: "Alcoholic" },
        ALL_OPTIONS,
      ),
    ).toEqual(emptySelection);
    expect(selectionFromQuery({ glass: "Martini glass" }, ALL_OPTIONS)).toEqual(
      {
        category: null,
        glass: "Martini glass",
        alcohol: null,
      },
    );
  });

  it("does not apply the default selection to an empty query", () => {
    expect(selectionFromQuery({}, ALL_OPTIONS)).toEqual(emptySelection);
  });
});

describe("queryFromSelection", () => {
  it("returns an empty query for the default selection", () => {
    expect(queryFromSelection(DEFAULT_SELECTION)).toEqual({});
    expect(queryFromSelection({ ...DEFAULT_SELECTION })).toEqual({});
    expect(queryFromSelection({ category: "Cocktail" })).toEqual({});
  });

  it("returns an empty query for empty or missing selections", () => {
    expect(queryFromSelection({})).toEqual({});
    expect(queryFromSelection(null)).toEqual({});
    expect(queryFromSelection(undefined)).toEqual({});
  });

  it("maps a custom category to cat", () => {
    expect(
      queryFromSelection({ category: "Shot", glass: null, alcohol: null }),
    ).toEqual({ cat: "Shot" });
  });

  it("outputs multiple groups in cat, glass, alc order", () => {
    const query = queryFromSelection({
      category: "Shot",
      glass: "Martini glass",
      alcohol: "Alcoholic",
    });

    expect(query).toEqual({
      cat: "Shot",
      glass: "Martini glass",
      alc: "Alcoholic",
    });
    expect(Object.keys(query)).toEqual(["cat", "glass", "alc"]);
  });

  it("omits null and undefined values", () => {
    expect(
      queryFromSelection({
        category: null,
        glass: "Martini glass",
        alcohol: null,
      }),
    ).toEqual({ glass: "Martini glass" });

    expect(
      queryFromSelection({
        category: "Shot",
        glass: undefined,
        alcohol: undefined,
      }),
    ).toEqual({ cat: "Shot" });

    expect(queryFromSelection({ alcohol: "Alcoholic" })).toEqual({
      alc: "Alcoholic",
    });
  });

  it("includes the default category when another group is selected", () => {
    expect(
      queryFromSelection({
        category: "Cocktail",
        glass: "Martini glass",
        alcohol: null,
      }),
    ).toEqual({ cat: "Cocktail", glass: "Martini glass" });
  });

  it("ignores unknown keys", () => {
    expect(queryFromSelection({ category: "Shot", unknown: "value" })).toEqual({
      cat: "Shot",
    });
  });
});

describe("pickExploreQuery", () => {
  it("keeps known non-empty string keys", () => {
    expect(
      pickExploreQuery({
        cat: "Shot",
        glass: "Martini glass",
        alc: "Alcoholic",
      }),
    ).toEqual({ cat: "Shot", glass: "Martini glass", alc: "Alcoholic" });
  });

  it("drops unknown keys, arrays, empty strings, and non-string values", () => {
    expect(
      pickExploreQuery({
        cat: "Shot",
        glass: ["Martini glass"],
        alc: "",
        unknown: "value",
        page: 2,
        flag: true,
      }),
    ).toEqual({ cat: "Shot" });

    expect(pickExploreQuery({ cat: 5, glass: null, alc: undefined })).toEqual(
      {},
    );
  });

  it("outputs keys in cat, glass, alc order regardless of input order", () => {
    const picked = pickExploreQuery({
      alc: "Alcoholic",
      glass: "Martini glass",
      cat: "Shot",
    });

    expect(Object.keys(picked)).toEqual(["cat", "glass", "alc"]);
  });

  it("handles empty and missing input", () => {
    expect(pickExploreQuery({})).toEqual({});
    expect(pickExploreQuery(null)).toEqual({});
    expect(pickExploreQuery(undefined)).toEqual({});
  });

  it("returns a new object", () => {
    const input = { cat: "Shot" };
    const picked = pickExploreQuery(input);

    expect(picked).not.toBe(input);

    picked.cat = "Cocktail";
    expect(input.cat).toBe("Shot");
  });
});

describe("intersectCocktails", () => {
  const ids = (drinks) => drinks.map((item) => item.idDrink);

  it("returns an empty list for empty or missing input", () => {
    expect(intersectCocktails([])).toEqual([]);
    expect(intersectCocktails(null)).toEqual([]);
    expect(intersectCocktails(undefined)).toEqual([]);
  });

  it("returns the drinks of a single list", () => {
    const list = [drink("1"), drink("2"), drink("3")];

    expect(intersectCocktails([list])).toEqual(list);
    expect(ids(intersectCocktails([list]))).toEqual(["1", "2", "3"]);
    expect(intersectCocktails([[]])).toEqual([]);
  });

  it("intersects two lists by idDrink", () => {
    const a = [drink("1"), drink("2"), drink("3")];
    const b = [drink("2"), drink("3"), drink("4")];

    expect(ids(intersectCocktails([a, b]))).toEqual(["2", "3"]);
    expect(intersectCocktails([a, b])).toEqual([drink("2"), drink("3")]);
  });

  it("intersects three or more lists by idDrink", () => {
    const a = [drink("1"), drink("2"), drink("3"), drink("4")];
    const b = [drink("2"), drink("3"), drink("4"), drink("5")];
    const c = [drink("3"), drink("4"), drink("2")];

    expect(intersectCocktails([a, b, c])).toEqual([
      drink("3"),
      drink("4"),
      drink("2"),
    ]);
    expect(intersectCocktails([a, b, [drink("9")]])).toEqual([]);
  });

  it("returns objects from the shortest list", () => {
    const long = [
      { idDrink: "1", strDrink: "Long One" },
      { idDrink: "2", strDrink: "Long Two" },
      { idDrink: "3", strDrink: "Long Three" },
    ];
    const short = [
      { idDrink: "3", strDrink: "Short Three" },
      { idDrink: "2", strDrink: "Short Two" },
    ];

    const result = intersectCocktails([long, short]);

    expect(result).toEqual(short);
    expect(result[0].strDrink).toBe("Short Three");
    expect(ids(result)).toEqual(["3", "2"]);
  });

  it("returns an empty list when any list is empty", () => {
    expect(intersectCocktails([[drink("1"), drink("2")], []])).toEqual([]);
    expect(intersectCocktails([[], [drink("1")]])).toEqual([]);
  });

  it("returns an empty list when there is no overlap", () => {
    expect(
      intersectCocktails([[drink("1"), drink("2")], [drink("3")]]),
    ).toEqual([]);
  });

  it("does not mutate the input array or its order", () => {
    const long = [drink("1"), drink("2"), drink("3")];
    const short = [drink("2")];
    const lists = [long, short];
    const listsSnapshot = [...lists];
    const longSnapshot = [...long];
    const shortSnapshot = [...short];

    intersectCocktails(lists);

    expect(lists).toEqual(listsSnapshot);
    expect(lists[0]).toBe(long);
    expect(lists[1]).toBe(short);
    expect(long).toEqual(longSnapshot);
    expect(short).toEqual(shortSnapshot);
    expect(intersectCocktails(lists)).toEqual(short);
  });
});
