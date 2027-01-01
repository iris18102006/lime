// Numbers and math.
import { number, size, type Tools } from "./helpers";

export function defineMath({ def }: Tools): void {
  /** Rounds down. */
  def("floor", 1, ([v]) => Math.floor(number(v, "floor")));
  /** Rounds to the nearest whole number. */
  def("round", 1, ([v]) => Math.round(number(v, "round")));
  /** Distance from zero. */
  def("abs", 1, ([v]) => Math.abs(number(v, "abs")));
  /** Square root. */
  def("sqrt", 1, ([v]) => {
    const n = number(v, "sqrt");
    if (n < 0) throw new Error("sqrt() of a negative number");
    return Math.sqrt(n);
  });
  /** Random number from 0 up to 1. */
  def("random", 0, () => Math.random());
  /** Rounds up. */
  def("ceil", 1, ([v]) => Math.ceil(number(v, "ceil")));
  /** Drops the decimal part. */
  def("trunc", 1, ([v]) => Math.trunc(number(v, "trunc")));
  /** -1, 0 or 1. */
  def("sign", 1, ([v]) => Math.sign(number(v, "sign")));
  /** a to the power of b. */
  def("pow", 2, ([a, b]) => number(a, "pow") ** number(b, "pow"));
  /** Natural logarithm. */
  def("log", 1, ([v]) => {
    const n = number(v, "log");
    if (n <= 0) throw new Error("log() needs a number above 0");
    return Math.log(n);
  });
  /** Sine, in radians. */
  def("sin", 1, ([v]) => Math.sin(number(v, "sin")));
  /** Cosine, in radians. */
  def("cos", 1, ([v]) => Math.cos(number(v, "cos")));
  /** Tangent, in radians. */
  def("tan", 1, ([v]) => Math.tan(number(v, "tan")));
  /** Smaller of two numbers. */
  def("min", 2, ([a, b]) => Math.min(number(a, "min"), number(b, "min")));
  /** Larger of two numbers. */
  def("max", 2, ([a, b]) => Math.max(number(a, "max"), number(b, "max")));
  /** Keeps a number between two limits. */
  def("clamp", 3, ([v, lo, hi]) => {
    if (number(lo, "clamp") > number(hi, "clamp")) throw new Error("clamp() needs lo <= hi");
    return Math.min(Math.max(number(v, "clamp"), number(lo, "clamp")), number(hi, "clamp"));
  });
  /** Greatest common divisor. */
  def("gcd", 2, ([a, b]) =>
    ((a: number, b: number) => {
      while (b) [a, b] = [b, a % b];
      return a;
    })(
      ((x: number) => {
        if (!Number.isInteger(x) || x < 0 || x > 1_000_000_000)
          throw new Error("gcd() expects a whole number from 0 to 1000000000");
        return x;
      })(number(a, "gcd")),
      ((x: number) => {
        if (!Number.isInteger(x) || x < 0 || x > 1_000_000_000)
          throw new Error("gcd() expects a whole number from 0 to 1000000000");
        return x;
      })(number(b, "gcd")),
    ),
  );
  /** Least common multiple. */
  def("lcm", 2, ([a, b]) =>
    ((a: number, b: number) =>
      a && b
        ? (a /
            ((a: number, b: number) => {
              while (b) [a, b] = [b, a % b];
              return a;
            })(a, b)) *
          b
        : 0)(
      ((x: number) => {
        if (!Number.isInteger(x) || x < 0 || x > 1_000_000_000)
          throw new Error("lcm() expects a whole number from 0 to 1000000000");
        return x;
      })(number(a, "lcm")),
      ((x: number) => {
        if (!Number.isInteger(x) || x < 0 || x > 1_000_000_000)
          throw new Error("lcm() expects a whole number from 0 to 1000000000");
        return x;
      })(number(b, "lcm")),
    ),
  );
  /** n times every whole number below it. */
  def("factorial", 1, ([n]) =>
    ((n: number) => {
      if (n > 170) throw new Error("factorial() is limited to 170");
      let r = 1;
      for (let i = 2; i <= n; i++) r *= i;
      return r;
    })(
      ((x: number) => {
        if (!Number.isInteger(x) || x < 0 || x > 1_000_000_000)
          throw new Error("factorial() expects a whole number from 0 to 1000000000");
        return x;
      })(number(n, "factorial")),
    ),
  );
  /** Checks for a prime number. */
  def("is_prime", 1, ([n]) =>
    ((n: number) => {
      if (n < 2) return false;
      for (let i = 2; i * i <= n; i++) if (n % i === 0) return false;
      return true;
    })(
      ((x: number) => {
        if (!Number.isInteger(x) || x < 0 || x > 1_000_000_000)
          throw new Error("is_prime() expects a whole number from 0 to 1000000000");
        return x;
      })(number(n, "is_prime")),
    ),
  );
  /** e to the power of n. */
  def("exp", 1, ([x]) => Math.exp(number(x, "exp")));
  /** Base 10 logarithm. */
  def("log10", 1, ([x]) => {
    const n = number(x, "log10");
    if (n <= 0) throw new Error("log10() needs a number above 0");
    return Math.log10(n);
  });
  /** Cube root. */
  def("cbrt", 1, ([x]) => Math.cbrt(number(x, "cbrt")));
  /** Long side of a right triangle. */
  def("hypot", 2, ([a, b]) => Math.hypot(number(a, "hypot"), number(b, "hypot")));
  /** Checks for an even number. */
  def("is_even", 1, ([n]) => number(n, "is_even") % 2 === 0);
  /** Checks for an odd number. */
  def("is_odd", 1, ([n]) => Math.abs(number(n, "is_odd") % 2) === 1);
  /** Base 2 logarithm. */
  def("log2", 1, ([x]) => {
    const n = number(x, "log2");
    if (n <= 0) throw new Error("log2() needs a number above 0");
    return Math.log2(n);
  });
  /** Inverse sine. */
  def("asin", 1, ([x]) => {
    const n = number(x, "asin");
    if (n < -1 || n > 1) throw new Error("asin() needs a number from -1 to 1");
    return Math.asin(n);
  });
  /** Inverse cosine. */
  def("acos", 1, ([x]) => {
    const n = number(x, "acos");
    if (n < -1 || n > 1) throw new Error("acos() needs a number from -1 to 1");
    return Math.acos(n);
  });
  /** Inverse tangent. */
  def("atan", 1, ([x]) => Math.atan(number(x, "atan")));
  /** Angle of the point (x, y). */
  def("atan2", 2, ([y, x]) => Math.atan2(number(y, "atan2"), number(x, "atan2")));
  /** Radians to degrees. */
  def("degrees", 1, ([r]) => (number(r, "degrees") * 180) / Math.PI);
  /** Degrees to radians. */
  def("radians", 1, ([d]) => (number(d, "radians") * Math.PI) / 180);
  /** The number pi. */
  def("pi", 0, () => Math.PI);
  /** List of a number's digits. */
  def("digits", 1, ([n]) => [...String(size(n, "digits"))].map(Number));
  /** Number as text with fixed decimals. */
  def("to_fixed", 2, ([x, n]) => number(x, "to_fixed").toFixed(Math.min(size(n, "to_fixed"), 20)));
  /** Number as binary text. */
  def("to_binary", 1, ([n]) => size(n, "to_binary").toString(2));
  /** Number as hex text. */
  def("to_hex", 1, ([n]) => size(n, "to_hex").toString(16));
  /** Remainder that is never negative for a positive b. */
  def("mod", 2, ([a, b]) => {
    const x = number(a, "mod");
    const y = number(b, "mod");
    if (y === 0) throw new Error("Division by zero");
    return ((x % y) + y) % y;
  });
  /** A point between a and b. */
  def("lerp", 3, ([a, b, t]) => number(a, "lerp") + (number(b, "lerp") - number(a, "lerp")) * number(t, "lerp"));
  /** Random whole number, both ends included. */
  def("random_int", 2, ([lo, hi]) => {
    const a = number(lo, "random_int");
    const b = number(hi, "random_int");
    if (!Number.isInteger(a) || !Number.isInteger(b) || a > b) {
      throw new Error("random_int() expects two whole numbers, low first");
    }
    return a + Math.floor(Math.random() * (b - a + 1));
  });
  /** Rounds to some decimal places and stays a number. */
  def("round_to", 2, ([n, p]) => {
    const factor = 10 ** Math.min(size(p, "round_to"), 15);
    return Math.round(number(n, "round_to") * factor) / factor;
  });
  /** Every whole number that divides n. */
  def("divisors", 1, ([n]) => {
    const value = size(n, "divisors");
    return Array.from({ length: value }, (_, i) => i + 1).filter((d) => value % d === 0);
  });
  /** A number times itself. */
  def("square", 1, ([v]) => number(v, "square") ** 2);
  /** A number to the third power. */
  def("cube", 1, ([v]) => number(v, "cube") ** 3);
  /** Flips the sign. */
  def("negate", 1, ([v]) => 0 - number(v, "negate"));
  /** Twice the number. */
  def("double", 1, ([v]) => number(v, "double") * 2);
  /** Half the number. */
  def("half", 1, ([v]) => number(v, "half") / 2);
  /** True above zero. */
  def("is_positive", 1, ([v]) => number(v, "is_positive") > 0);
  /** True below zero. */
  def("is_negative", 1, ([v]) => number(v, "is_negative") < 0);
  /** True for zero. */
  def("is_zero", 1, ([v]) => number(v, "is_zero") === 0);
  /** True without a fraction. */
  def("is_whole", 1, ([v]) => Number.isInteger(number(v, "is_whole")));
  /** The part after the decimal point. */
  def("frac", 1, ([v]) => number(v, "frac") % 1);
  /** Gap between two numbers. */
  def("distance", 2, ([a, b]) => Math.abs(number(a, "distance") - number(b, "distance")));
  /** Part as a percentage of whole. */
  def("percent", 2, ([part, whole]) => (number(part, "percent") / number(whole, "percent")) * 100);
  /** Adds 1 up to n. */
  def("sum_to", 1, ([n]) => (size(n, "sum_to") * (size(n, "sum_to") + 1)) / 2);
  /** Four times the number. */
  def("quadruple", 1, ([v]) => number(v, "quadruple") * 4);
  /** One divided by the number. */
  def("reciprocal", 1, ([v]) => 1 / number(v, "reciprocal"));
  /** Halfway between two numbers. */
  def("midpoint", 2, ([a, b]) => (number(a, "midpoint") + number(b, "midpoint")) / 2);
  /** True if a divides evenly by b. */
  def("is_multiple", 2, ([a, b]) => number(a, "is_multiple") % number(b, "is_multiple") === 0);
}
