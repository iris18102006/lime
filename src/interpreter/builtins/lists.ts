// Working with lists.
import { equals, stringify, type Value } from "../values";
import { number, list, size, isWhole, truthy, text, type Tools } from "./helpers";

export function defineLists({ def, invoke }: Tools): void {
  /** Adds an item to the end of a list. */
  def("push", 2, ([list, item]) => {
    if (!Array.isArray(list)) throw new Error("push() expects a list");
    list.push(item);
    return null;
  });
  /** Removes and returns the last item. */
  def("pop", 1, ([list]) => {
    if (!Array.isArray(list) || list.length === 0) {
      throw new Error("pop() expects a non-empty list");
    }
    return list.pop() as Value;
  });
  /** List of whole numbers, end not included. */
  def("range", -1, (args) => {
    const [start, end] = args.length === 1 ? [0, args[0]] : args;
    if (args.length > 2 || !isWhole(start) || !isWhole(end) || end - start > 100_000) {
      throw new Error("range() expects 1 or 2 whole numbers, up to 100000 items");
    }
    return Array.from({ length: Math.max(0, end - start) }, (_, i) => start + i);
  });
  /** Glues list items into one string. */
  def("join", 2, ([list, sep]) => {
    if (!Array.isArray(list) || typeof sep !== "string") {
      throw new Error("join() expects a list and a string");
    }
    return list.map((x) => stringify(x)).join(sep);
  });
  /** Checks if a list has an item. */
  def("contains", 2, ([list, item]) => {
    if (!Array.isArray(list)) throw new Error("contains() expects a list");
    return list.some((x) => equals(x, item));
  });
  /** Reversed copy of a list or string. */
  def("reverse", 1, ([v]) => {
    if (Array.isArray(v)) return [...v].reverse();
    return [...text(v, "reverse")].reverse().join("");
  });
  /** Sorted copy of numbers or strings. */
  def("sort", 1, ([v]) => {
    if (!Array.isArray(v)) throw new Error("sort() expects a list");
    if (v.every((x) => typeof x === "number")) return [...(v as number[])].sort((a, b) => a - b);
    if (v.every((x) => typeof x === "string")) return [...(v as string[])].sort();
    throw new Error("sort() needs all numbers or all strings");
  });
  /** Applies a function to every item. */
  def("map", 2, ([xs, fn]) => list(xs, "map").map((x) => invoke(fn, [x])));
  /** Keeps items that pass the test. */
  def("filter", 2, ([xs, fn]) =>
    list(xs, "filter").filter((x) => {
      const keep = invoke(fn, [x]);
      return truthy(keep);
    }),
  );
  /** Combines all items into one value. */
  def("reduce", 3, ([xs, fn, start]) =>
    list(xs, "reduce").reduce((acc: Value, x) => invoke(fn, [acc, x]), start),
  );
  /** Adds up a list of numbers. */
  def("sum", 1, ([xs]) => list(xs, "sum").reduce((t: number, x) => t + number(x, "sum"), 0));
  /** First item, or nil. */
  def("first", 1, ([xs]) => list(xs, "first")[0] ?? null);
  /** Last item, or nil. */
  def("last", 1, ([xs]) => list(xs, "last").at(-1) ?? null);
  /** Part of a list. */
  def("slice", 3, ([xs, a, b]) => list(xs, "slice").slice(number(a, "slice"), number(b, "slice")));
  /** Removes duplicates. */
  def("unique", 1, ([xs]) =>
    list(xs, "unique").filter((x, i, all) => all.findIndex((y) => equals(x, y)) === i),
  );
  /** Unpacks nested lists by one level. */
  def("flatten", 1, ([xs]) => list(xs, "flatten").flatMap((x) => (Array.isArray(x) ? x : [x])));
  /** Pairs up items from two lists. */
  def("zip", 2, ([a, b]) =>
    list(a, "zip")
      .slice(0, list(b, "zip").length)
      .map((x, i) => [x, list(b, "zip")[i]]),
  );
  /** How many times an item appears. */
  def("count", 2, ([xs, v]) => list(xs, "count").filter((x) => equals(x, v)).length);
  /** Puts an item at a given position. */
  def("insert", 3, ([xs, i, v]) => (list(xs, "insert").splice(size(i, "insert"), 0, v), null));
  /** Removes the item at a position. */
  def(
    "remove_at",
    2,
    ([xs, i]) => list(xs, "remove_at").splice(size(i, "remove_at"), 1)[0] ?? null,
  );
  /** Mean of a list of numbers. */
  def("average", 1, ([xs]) =>
    ((ns: number[]) => (ns.length ? ns.reduce((a, b) => a + b, 0) / ns.length : null))(
      list(xs, "average").map((x) => number(x, "average")),
    ),
  );
  /** Middle value of a list of numbers. */
  def("median", 1, ([xs]) =>
    ((ns: number[]) => {
      if (!ns.length) return null;
      const m = Math.floor(ns.length / 2);
      return ns.length % 2 ? ns[m] : (ns[m - 1] + ns[m]) / 2;
    })(
      list(xs, "median")
        .map((x) => number(x, "median"))
        .sort((a, b) => a - b),
    ),
  );
  /** Multiplies a list of numbers. */
  def("product", 1, ([xs]) =>
    list(xs, "product").reduce<number>((a, x) => a * number(x, "product"), 1),
  );
  /** Position of an item, or -1. */
  def("index_of", 2, ([xs, v]) => list(xs, "index_of").findIndex((x) => equals(x, v)));
  /** First n items. */
  def("take", 2, ([xs, n]) => list(xs, "take").slice(0, size(n, "take")));
  /** Everything after the first n items. */
  def("drop", 2, ([xs, n]) => list(xs, "drop").slice(size(n, "drop")));
  /** Splits a list into groups of n. */
  def("chunk", 2, ([xs, n]) =>
    ((items: Value[], size: number) => {
      if (size < 1) throw new Error("chunk() size must be at least 1");
      return Array.from({ length: Math.ceil(items.length / size) }, (_, i) =>
        items.slice(i * size, (i + 1) * size),
      );
    })(list(xs, "chunk"), size(n, "chunk")),
  );
  /** Checks if there is nothing inside. */
  def(
    "is_empty",
    1,
    ([x]) =>
      (x instanceof Map
        ? x.size
        : typeof x === "string"
          ? x.length
          : list(x, "is_empty").length) === 0,
  );
  /** Removes nil values. */
  def("compact", 1, ([xs]) => list(xs, "compact").filter((x) => x !== null));
  /** Largest number in a list. */
  def("max_of", 1, ([xs]) =>
    list(xs, "max_of").reduce<number | null>(
      (m, x) => (m === null ? number(x, "max_of") : Math.max(m, number(x, "max_of"))),
      null,
    ),
  );
  /** Smallest number in a list. */
  def("min_of", 1, ([xs]) =>
    list(xs, "min_of").reduce<number | null>(
      (m, x) => (m === null ? number(x, "min_of") : Math.min(m, number(x, "min_of"))),
      null,
    ),
  );
  /** Shifts items around the list. */
  def("rotate", 2, ([xs, n]) =>
    ((a: Value[], k: number) => {
      const i = a.length ? k % a.length : 0;
      return [...a.slice(i), ...a.slice(0, i)];
    })(list(xs, "rotate"), size(n, "rotate")),
  );
  /** Items only in the first list. */
  def("difference", 2, ([a, b]) =>
    list(a, "difference").filter((x) => !list(b, "difference").some((y) => equals(x, y))),
  );
  /** Items in both lists. */
  def("intersection", 2, ([a, b]) =>
    list(a, "intersection").filter((x) => list(b, "intersection").some((y) => equals(x, y))),
  );
  /** Items from both lists, no duplicates. */
  def("union", 2, ([a, b]) =>
    [...list(a, "union"), ...list(b, "union")].filter(
      (x, i, all) => all.findIndex((y) => equals(x, y)) === i,
    ),
  );
  /** Counts how often each item appears. */
  def("frequencies", 1, ([xs]) =>
    list(xs, "frequencies").reduce<Map<string, Value>>(
      (m, x) => m.set(stringify(x), ((m.get(stringify(x)) as number) ?? 0) + 1),
      new Map(),
    ),
  );
  /** Splits into passing and failing items. */
  def("partition", 2, ([xs, fn]) =>
    ((a: Value[]) => {
      const yes: Value[] = [],
        no: Value[] = [];
      for (const x of a) {
        const r = invoke(fn, [x]);
        (truthy(r) ? yes : no).push(x);
      }
      return [yes, no];
    })(list(xs, "partition")),
  );
  /** True if all items pass the test. */
  def("every", 2, ([xs, fn]) =>
    list(xs, "every").every((x) => {
      const r = invoke(fn, [x]);
      return truthy(r);
    }),
  );
  /** True if any item passes the test. */
  def("some", 2, ([xs, fn]) =>
    list(xs, "some").some((x) => {
      const r = invoke(fn, [x]);
      return truthy(r);
    }),
  );
  /** First item that passes the test, or nil. */
  def(
    "find_first",
    2,
    ([xs, fn]) =>
      list(xs, "find_first").find((x) => {
        const r = invoke(fn, [x]);
        return truthy(r);
      }) ?? null,
  );
  /** Sorted copy, ordered by what fn returns. */
  def("sort_by", 2, ([xs, fn]) => {
    const keyed = list(xs, "sort_by").map((x) => [x, invoke(fn, [x])] as const);
    keyed.sort(([, a], [, b]) =>
      typeof a === "number" && typeof b === "number" ? a - b : stringify(a).localeCompare(stringify(b)),
    );
    return keyed.map(([x]) => x);
  });
  /** Map from each fn result to the items that gave it. */
  def("group_by", 2, ([xs, fn]) => {
    const groups = new Map<string, Value[]>();
    for (const x of list(xs, "group_by")) {
      const key = stringify(invoke(fn, [x]));
      groups.set(key, [...(groups.get(key) ?? []), x]);
    }
    return groups;
  });
  /** How many items pass. */
  def("count_if", 2, ([xs, fn]) => list(xs, "count_if").filter((x) => truthy(invoke(fn, [x]))).length);
  /** Adds up what fn returns for each item. */
  def("sum_by", 2, ([xs, fn]) => list(xs, "sum_by").reduce<number>((n, x) => n + number(invoke(fn, [x]), "sum_by"), 0));
  /** Maps, then flattens one level. */
  def("flat_map", 2, ([xs, fn]) => list(xs, "flat_map").flatMap((x) => invoke(fn, [x])));
  /** Position of the first item that passes, or -1. */
  def("find_index", 2, ([xs, fn]) => list(xs, "find_index").findIndex((x) => truthy(invoke(fn, [x]))));
  /** Last position of an item, or -1. */
  def("last_index_of", 2, ([xs, v]) => list(xs, "last_index_of").findLastIndex((x) => equals(x, v)));
  /** Copy with every matching item removed. */
  def("without", 2, ([xs, v]) => list(xs, "without").filter((x) => !equals(x, v)));
  /** Every run of n neighbouring items. */
  def("windows", 2, ([xs, n]) => {
    const items = list(xs, "windows");
    const width = size(n, "windows");
    if (width === 0) throw new Error("windows() needs a width above 0");
    if (items.length * width > 1_000_000) throw new Error("windows() result is too big");
    return Array.from({ length: Math.max(0, items.length - width + 1) }, (_, i) => items.slice(i, i + width));
  });
  /** True if the numbers never go down. */
  def("is_sorted", 1, ([xs]) => list(xs, "is_sorted").every((x, i, all) => i === 0 || number(all[i - 1], "is_sorted") <= number(x, "is_sorted")));
  /** Takes turns between two lists. */
  def("interleave", 2, ([a, b]) => {
    const left = list(a, "interleave");
    const right = list(b, "interleave");
    const length = Math.max(left.length, right.length);
    return Array.from({ length }, (_, i) => [...left.slice(i, i + 1), ...right.slice(i, i + 1)]).flat(1);
  });
  /** Turns rows into columns. */
  def("transpose", 1, ([rows]) => {
    const grid = list(rows, "transpose").map((r) => list(r, "transpose"));
    const width = grid.length ? Math.min(...grid.map((r) => r.length)) : 0;
    return Array.from({ length: width }, (_, i) => grid.map((r) => r[i]));
  });
  /** First item, or nil. */
  def("head", 1, ([xs]) => list(xs, "head")[0] ?? null);
  /** Everything but the first item. */
  def("tail", 1, ([xs]) => list(xs, "tail").slice(1));
  /** Everything but the last item. */
  def("init", 1, ([xs]) => list(xs, "init").slice(0, -1));
  /** Second item, or nil. */
  def("second", 1, ([xs]) => list(xs, "second")[1] ?? null);
  /** Keeps the even numbers. */
  def("evens", 1, ([xs]) => list(xs, "evens").filter((x) => number(x, "evens") % 2 === 0));
  /** Keeps the odd numbers. */
  def("odds", 1, ([xs]) => list(xs, "odds").filter((x) => Math.abs(number(x, "odds") % 2) === 1));
  /** Keeps numbers above zero. */
  def("positives", 1, ([xs]) => list(xs, "positives").filter((x) => number(x, "positives") > 0));
  /** Keeps numbers below zero. */
  def("negatives", 1, ([xs]) => list(xs, "negatives").filter((x) => number(x, "negatives") < 0));
  /** Squares every number. */
  def("squares", 1, ([xs]) => list(xs, "squares").map((x) => number(x, "squares") ** 2));
  /** Length of every string. */
  def("lengths", 1, ([xs]) => list(xs, "lengths").map((x) => text(x, "lengths").length));
  /** Neighbouring items, two at a time. */
  def("pairs_of", 1, ([xs]) => list(xs, "pairs_of").slice(1).map((x, i) => [list(xs, "pairs_of")[i], x]));
  /** Third item, or nil. */
  def("third", 1, ([xs]) => list(xs, "third")[2] ?? null);
  /** Doubles every number. */
  def("doubles", 1, ([xs]) => list(xs, "doubles").map((x) => number(x, "doubles") * 2));
}
