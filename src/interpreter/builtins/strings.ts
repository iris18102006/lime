// Working with text.
import { number, text, size, type Tools } from "./helpers";

export function defineStrings({ def }: Tools): void {
  /** Uppercase copy. */
  def("upper", 1, ([v]) => text(v, "upper").toUpperCase());
  /** Lowercase copy. */
  def("lower", 1, ([v]) => text(v, "lower").toLowerCase());
  /** Cuts a string at a separator. */
  def("split", 2, ([v, sep]) => text(v, "split").split(text(sep, "split")));
  /** Removes surrounding whitespace. */
  def("trim", 1, ([s]) => text(s, "trim").trim());
  /** Checks the beginning of a string. */
  def("starts_with", 2, ([s, p]) => text(s, "starts_with").startsWith(text(p, "starts_with")));
  /** Checks the end of a string. */
  def("ends_with", 2, ([s, p]) => text(s, "ends_with").endsWith(text(p, "ends_with")));
  /** Replaces every match. */
  def("replace", 3, ([s, a, b]) =>
    text(s, "replace").split(text(a, "replace")).join(text(b, "replace")),
  );
  /** Repeats a string n times. */
  def("repeat", 2, ([s, n]) => text(s, "repeat").repeat(size(n, "repeat")));
  /** Position of some text, or -1. */
  def("find", 2, ([s, p]) => text(s, "find").indexOf(text(p, "find")));
  /** List of characters. */
  def("chars", 1, ([s]) => [...text(s, "chars")]);
  /** Pads the start to a given length. */
  def("pad_left", 3, ([s, n, c]) =>
    text(s, "pad_left").padStart(size(n, "pad_left"), text(c, "pad_left")),
  );
  /** Pads the end to a given length. */
  def("pad_right", 3, ([s, n, c]) =>
    text(s, "pad_right").padEnd(size(n, "pad_right"), text(c, "pad_right")),
  );
  /** Uppercases the first letter. */
  def(
    "capitalize",
    1,
    ([s]) => text(s, "capitalize").charAt(0).toUpperCase() + text(s, "capitalize").slice(1),
  );
  /** Splits text into words. */
  def("words", 1, ([s]) => text(s, "words").split(/\s+/).filter(Boolean));
  /** Splits text into lines. */
  def("lines", 1, ([s]) => text(s, "lines").split("\n"));
  /** Capitalizes each word. */
  def("title", 1, ([s]) => text(s, "title").replace(/(^|\s)\S/g, (m) => m.toUpperCase()));
  /** Checks for digits only. */
  def("is_digit", 1, ([s]) => /^[0-9]+$/.test(text(s, "is_digit")));
  /** Checks for uppercase. */
  def("is_upper", 1, ([s]) => /^\p{Lu}+$/u.test(text(s, "is_upper")));
  /** Checks for lowercase. */
  def("is_lower", 1, ([s]) => /^\p{Ll}+$/u.test(text(s, "is_lower")));
  /** Checks for letters only. */
  def("is_alpha", 1, ([s]) => /^\p{L}+$/u.test(text(s, "is_alpha")));
  /** Checks for whitespace only. */
  def("is_space", 1, ([s]) => /^\s+$/.test(text(s, "is_space")));
  /** Flips upper and lower case. */
  def("swap_case", 1, ([s]) =>
    [...text(s, "swap_case")]
      .map((c) => (c === c.toUpperCase() ? c.toLowerCase() : c.toUpperCase()))
      .join(""),
  );
  /** Number code of a character. */
  def("char_code", 1, ([s]) => text(s, "char_code").codePointAt(0) ?? null);
  /** Character from its number code. */
  def("from_char_code", 1, ([n]) => {
    const code = number(n, "from_char_code");
    if (!Number.isInteger(code) || code < 0 || code > 0x10ffff) {
      throw new Error("from_char_code() expects a code from 0 to 1114111");
    }
    return String.fromCodePoint(code);
  });
  /** Shortens a long string. */
  def("truncate", 2, ([s, n]) => [...text(s, "truncate")].slice(0, size(n, "truncate")).join(""));
  /** Removes text from the start. */
  def("remove_prefix", 2, ([s, p]) =>
    ((a: string, b: string) => (a.startsWith(b) ? a.slice(b.length) : a))(
      text(s, "remove_prefix"),
      text(p, "remove_prefix"),
    ),
  );
  /** Removes text from the end. */
  def("remove_suffix", 2, ([s, p]) =>
    ((a: string, b: string) => (b && a.endsWith(b) ? a.slice(0, -b.length) : a))(
      text(s, "remove_suffix"),
      text(p, "remove_suffix"),
    ),
  );
  /** The string backwards. */
  def("reverse_text", 1, ([s]) => [...text(s, "reverse_text")].reverse().join(""));
  /** How many times some text appears. */
  def("count_text", 2, ([s, p]) => {
    const part = text(p, "count_text");
    return part ? text(s, "count_text").split(part).length - 1 : 0;
  });
  /** Pads both sides. */
  def("center", 3, ([s, n, c]) => {
    const value = text(s, "center");
    const width = size(n, "center");
    const fill = text(c, "center");
    const left = value.length + Math.floor(Math.max(0, width - value.length) / 2);
    return value.padStart(left, fill).padEnd(width, fill);
  });
  /** Reads the same both ways, ignoring case and punctuation. */
  def("is_palindrome", 1, ([s]) => {
    const clean = [...text(s, "is_palindrome").toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")];
    return clean.join("") === [...clean].reverse().join("");
  });
  /** Turns a title into a URL-friendly name. */
  def("slugify", 1, ([s]) =>
    text(s, "slugify")
      .toLowerCase()
      .normalize("NFD")
      .replace(/\p{M}/gu, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, ""));
  /** Shifts letters for a secret message. */
  def("caesar", 2, ([s, n]) => {
    const shift = ((number(n, "caesar") % 26) + 26) % 26;
    return text(s, "caesar").replace(/[a-z]/gi, (c) => {
      const base = c <= "Z" ? 65 : 97;
      return String.fromCharCode(((c.charCodeAt(0) - base + shift) % 26) + base);
    });
  });
  /** True if only whitespace. */
  def("is_blank", 1, ([s]) => text(s, "is_blank").trim() === "");
  /** Removes leading whitespace. */
  def("trim_start", 1, ([s]) => text(s, "trim_start").trimStart());
  /** Removes trailing whitespace. */
  def("trim_end", 1, ([s]) => text(s, "trim_end").trimEnd());
  /** The first character. */
  def("first_char", 1, ([s]) => [...text(s, "first_char")][0] ?? "");
  /** The last character. */
  def("last_char", 1, ([s]) => [...text(s, "last_char")].at(-1) ?? "");
  /** Puts the same text on both sides. */
  def("surround", 2, ([s, w]) => text(w, "surround") + text(s, "surround") + text(w, "surround"));
  /** Text before the first separator. */
  def("before", 2, ([s, sep]) => text(s, "before").split(text(sep, "before"))[0] ?? "");
}
