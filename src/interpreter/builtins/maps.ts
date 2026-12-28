// Working with maps.
import { equals, stringify, type Value } from "../values";
import { truthy, list, dict, type Tools } from "./helpers";

export function defineMaps({ def, invoke }: Tools): void {
  /** List of a map's keys. */
  def("keys", 1, ([m]) => {
    if (!(m instanceof Map)) throw new Error("keys() expects a map");
    return [...m.keys()];
  });
  /** List of a map's values. */
  def("values", 1, ([m]) => [...dict(m, "values").values()]);
  /** Checks if a key exists. */
  def("has", 2, ([m, k]) => dict(m, "has").has(stringify(k)));
  /** Deletes a key. */
  def("remove", 2, ([m, k]) => dict(m, "remove").delete(stringify(k)));
  /** List of [key, value] pairs. */
  def("entries", 1, ([m]) => [...dict(m, "entries")].map(([k, v]) => [k, v]));
  /** Combines two maps. */
  def("merge", 2, ([a, b]) => new Map([...dict(a, "merge"), ...dict(b, "merge")]));
  /** Builds a map from pairs. */
  def(
    "from_entries",
    1,
    ([xs]) =>
      new Map(
        list(xs, "from_entries").map((p): [string, Value] => {
          const [k, v] = list(p, "from_entries");
          return [stringify(k), v ?? null];
        }),
      ),
  );
  /** Swaps keys and values. */
  def(
    "invert",
    1,
    ([m]) => new Map([...dict(m, "invert")].map(([k, v]): [string, Value] => [stringify(v), k])),
  );
  /** Value for a key, or a fallback. */
  def("get", 3, ([m, k, d]) =>
    dict(m, "get").has(stringify(k)) ? dict(m, "get").get(stringify(k))! : d,
  );
  /** New map with fn applied to every value. */
  def("map_values", 2, ([m, fn]) => new Map([...dict(m, "map_values")].map(([k, v]): [string, Value] => [k, invoke(fn, [v])])));
  /** Keeps the entries whose value passes. */
  def("filter_map", 2, ([m, fn]) => new Map([...dict(m, "filter_map")].filter(([, v]) => truthy(invoke(fn, [v])))));
  /** Only the listed keys. */
  def("pick", 2, ([m, keys]) => {
    const wanted = new Set(list(keys, "pick").map((k) => stringify(k)));
    return new Map([...dict(m, "pick")].filter(([k]) => wanted.has(k)));
  });
  /** Everything except the listed keys. */
  def("omit", 2, ([m, keys]) => {
    const skipped = new Set(list(keys, "omit").map((k) => stringify(k)));
    return new Map([...dict(m, "omit")].filter(([k]) => !skipped.has(k)));
  });
  /** True if some key holds this value. */
  def("has_value", 2, ([m, v]) => [...dict(m, "has_value").values()].some((x) => equals(x, v)));
}
