import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/api/cocktailDb", () => ({
  searchCocktails: vi.fn(),
}));

import { searchCocktails } from "@/api/cocktailDb";
import { useCocktails } from "@/composables/useCocktails";

function deferred() {
  let resolve;
  const promise = new Promise((res) => {
    resolve = res;
  });
  return { promise, resolve };
}

describe("useCocktails", () => {
  const { drinks, isLoading, errorMessage, hasSearched, search, reset } =
    useCocktails();

  beforeEach(() => {
    reset();
    vi.mocked(searchCocktails).mockReset();
  });

  it("ignores blank queries", async () => {
    await expect(search("   ")).resolves.toBe(false);
    expect(searchCocktails).not.toHaveBeenCalled();
    expect(hasSearched.value).toBe(false);
  });

  it("ignores a stale response that resolves after a newer search", async () => {
    const first = deferred();
    const second = deferred();
    vi.mocked(searchCocktails)
      .mockReturnValueOnce(first.promise)
      .mockReturnValueOnce(second.promise);

    const firstSearch = search("mojito");
    const secondSearch = search("martini");

    second.resolve([{ idDrink: "2", strDrink: "Dry Martini" }]);
    await secondSearch;
    expect(drinks.value).toEqual([{ idDrink: "2", strDrink: "Dry Martini" }]);
    expect(isLoading.value).toBe(false);

    first.resolve([{ idDrink: "1", strDrink: "Mojito" }]);
    await firstSearch;

    expect(drinks.value).toEqual([{ idDrink: "2", strDrink: "Dry Martini" }]);
  });

  it("ignores an in-flight response after reset", async () => {
    const pending = deferred();
    vi.mocked(searchCocktails).mockReturnValueOnce(pending.promise);

    const request = search("mojito");
    reset();
    pending.resolve([{ idDrink: "1", strDrink: "Mojito" }]);
    await request;

    expect(drinks.value).toEqual([]);
    expect(isLoading.value).toBe(false);
    expect(hasSearched.value).toBe(false);
    expect(errorMessage.value).toBe("");
  });
});
