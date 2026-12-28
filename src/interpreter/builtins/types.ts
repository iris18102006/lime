// Checking what kind of value you have.
import type { Tools } from "./helpers";

export function defineTypes({ def }: Tools): void {
  /** True if the value is nil. */
  def("is_nil", 1, ([v]) => v === null);
  /** True if the value is a bool. */
  def("is_bool", 1, ([v]) => typeof v === "boolean");
  /** True if the value is a number. */
  def("is_number", 1, ([v]) => typeof v === "number");
  /** True if the value is a string. */
  def("is_string", 1, ([v]) => typeof v === "string");
  /** True if the value is a list. */
  def("is_list", 1, ([v]) => Array.isArray(v));
  /** True if the value is a map. */
  def("is_map", 1, ([v]) => v instanceof Map);
  /** True if the value is a function. */
  def("is_function", 1, ([v]) => v !== null && typeof v === "object" && !Array.isArray(v) && !(v instanceof Map));
}
