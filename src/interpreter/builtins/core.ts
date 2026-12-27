// Basics: printing, types and conversion.
import { stringify } from "../values";
import { type Tools } from "./helpers";

export function defineCore({ def, out }: Tools): void {
  /** Prints values separated by spaces. */
  def("print", -1, (args) => {
    out(args.map((a) => stringify(a)).join(" "));
    return null;
  });
  /** Length of a string, list or map. */
  def("len", 1, ([v]) => {
    if (v instanceof Map) return v.size;
    if (typeof v !== "string" && !Array.isArray(v)) {
      throw new Error("len() expects a string or list");
    }
    return v.length;
  });
  /** Current time in seconds. */
  def("clock", 0, () => Date.now() / 1000);
  /** Turns a value into text. */
  def("str", 1, ([v]) => stringify(v));
  /** Turns text into a number, or nil. */
  def("num", 1, ([v]) => {
    const n = typeof v === "string" && v.trim() !== "" ? Number(v) : NaN;
    return Number.isNaN(n) ? null : n;
  });
  /** Name of a value's type. */
  def("type", 1, ([v]) => {
    if (v === null) return "nil";
    if (Array.isArray(v)) return "list";
    if (v instanceof Map) return "map";
    return typeof v === "object" ? "function" : typeof v;
  });
}
