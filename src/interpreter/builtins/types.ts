// Checking what kind of value you have.
import type { Tools } from "./helpers";

export function defineTypes({ def }: Tools): void {
  /** True if the value is nil. */
  def("is_nil", 1, ([v]) => v === null);
}
