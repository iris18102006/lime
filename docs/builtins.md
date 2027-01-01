# Built-in functions

## `ceil(v)`

Math: rounds up.

```
print(ceil(1.2))  # 2
```

## `trunc(v)`

Math: drops the fraction.

```
print(trunc(2.9))  # 2
```

## `sign(v)`

Math: gives -1, 0 or 1.

```
print(sign(0 - 5))  # -1
```

## `pow(a, b)`

Math: raises a to the power b.

```
print(pow(2, 8))  # 256
```

## `log(v)`

Math: natural logarithm.

```
print(log(1))  # 0
```

## `sin(v)`

Math: sine, in radians.

```
print(sin(0))  # 0
```

## `cos(v)`

Math: cosine, in radians.

```
print(cos(0))  # 1
```

## `tan(v)`

Math: tangent, in radians.

```
print(tan(0))  # 0
```

## `min(a, b)`

Math: smaller of two numbers.

```
print(min(3, 7))  # 3
```

## `max(a, b)`

Math: larger of two numbers.

```
print(max(3, 7))  # 7
```

## `clamp(v, lo, hi)`

Math: keeps a number inside a range.

```
print(clamp(12, 0, 10))  # 10
```

## `sum(xs)`

Math: adds up a list.

```
print(sum([1, 2, 3]))  # 6
```

## `trim(s)`

Strings: removes outer spaces.

```
print(trim("  hi  "))  # hi
```

## `starts_with(s, p)`

Strings: checks a prefix.

```
print(starts_with("lime", "li"))  # true
```

## `ends_with(s, p)`

Strings: checks a suffix.

```
print(ends_with("lime", "me"))  # true
```

## `replace(s, a, b)`

Strings: replaces every match.

```
print(replace("a-b-c", "-", "+"))  # a+b+c
```

## `repeat(s, n)`

Strings: repeats a string.

```
print(repeat("ab", 3))  # ababab
```

## `find(s, p)`

Strings: position of a match, or -1.

```
print(find("lime", "m"))  # 2
```

## `chars(s)`

Strings: splits into characters.

```
print(chars("abc"))  # [a, b, c]
```

## `pad_left(s, n, c)`

Strings: pads the start.

```
print(pad_left("7", 3, "0"))  # 007
```

## `pad_right(s, n, c)`

Strings: pads the end.

```
print(pad_right("7", 3, "."))  # 7..
```

## `capitalize(s)`

Strings: uppercases the first letter.

```
print(capitalize("lime"))  # Lime
```

## `first(xs)`

Lists: first item, or nil.

```
print(first([4, 5]))  # 4
```

## `last(xs)`

Lists: last item, or nil.

```
print(last([4, 5]))  # 5
```

## `slice(xs, a, b)`

Lists: copies part of a list.

```
print(slice([1, 2, 3, 4], 1, 3))  # [2, 3]
```

## `unique(xs)`

Lists: removes duplicates.

```
print(unique([1, 2, 1]))  # [1, 2]
```

## `flatten(xs)`

Lists: flattens one level.

```
print(flatten([[1], [2, 3]]))  # [1, 2, 3]
```

## `zip(a, b)`

Lists: pairs up two lists.

```
print(zip([1, 2], [3, 4]))  # [[1, 3], [2, 4]]
```

## `count(xs, v)`

Lists: counts matching items.

```
print(count([1, 2, 1], 1))  # 2
```

## `insert(xs, i, v)`

Lists: inserts at a position.

```
let xs = [1, 3]
insert(xs, 1, 2)
print(xs)
```

## `remove_at(xs, i)`

Lists: removes and returns an item.

```
print(remove_at([7, 8], 0))  # 7
```

## `values(m)`

Maps: list of values.

```
print(values({"a": 1}))  # [1]
```

## `has(m, k)`

Maps: checks for a key.

```
print(has({"a": 1}, "a"))  # true
```

## `remove(m, k)`

Maps: deletes a key.

```
print(remove({"a": 1}, "a"))  # true
```

## `entries(m)`

Maps: list of key and value pairs.

```
print(entries({"a": 1}))  # [[a, 1]]
```

## `gcd(a, b)`

Greatest common divisor.

```
print(gcd(12, 18))  # 6
```

## `lcm(a, b)`

Least common multiple.

```
print(lcm(4, 6))  # 12
```

## `factorial(n)`

N! for n up to 170.

```
print(factorial(5))  # 120
```

## `is_prime(n)`

Checks for a prime number.

```
print(is_prime(7))  # true
```

## `exp(x)`

E to the power of x.

```
print(exp(0))  # 1
```

## `log10(x)`

Base 10 logarithm.

```
print(log10(1000))  # 3
```

## `cbrt(x)`

Cube root.

```
print(cbrt(27))  # 3
```

## `hypot(a, b)`

Length of the hypotenuse.

```
print(hypot(3, 4))  # 5
```

## `average(xs)`

Mean of a list, nil when empty.

```
print(average([2, 4, 6]))  # 4
```

## `median(xs)`

Middle value, nil when empty.

```
print(median([3, 1, 2]))  # 2
```

## `product(xs)`

Multiplies a list of numbers.

```
print(product([2, 3, 4]))  # 24
```

## `index_of(xs, v)`

First position of a value, or -1.

```
print(index_of([5, 6], 6))  # 1
```

## `take(xs, n)`

First n items.

```
print(take([1, 2, 3], 2))  # [1, 2]
```

## `drop(xs, n)`

Everything after the first n items.

```
print(drop([1, 2, 3], 2))  # [3]
```

## `chunk(xs, n)`

Splits a list into groups of n.

```
print(chunk([1, 2, 3], 2))  # [[1, 2], [3]]
```

## `words(s)`

Splits text on whitespace.

```
print(words("hi  there"))  # [hi, there]
```

## `lines(s)`

Splits text into lines.

```
print(len(lines("a\nb")))  # 2
```

## `title(s)`

Capitalizes every word.

```
print(title("hello lime"))  # Hello Lime
```

## `is_digit(s)`

True if the text is only digits.

```
print(is_digit("42"))  # true
```

## `merge(a, b)`

Joins two maps, the second wins.

```
print(len(merge({"a": 1}, {"b": 2})))  # 2
```

## `is_empty(x)`

True for an empty list, string or map.

```
print(is_empty([]))  # true
```

## `is_even(n)`

Checks if a number is even.

```
print(is_even(4))  # true
```

## `is_odd(n)`

Checks if a number is odd.

```
print(is_odd(-3))  # true
```

## `is_upper(s)`

Checks for only A-Z.

```
print(is_upper("AB"))  # true
```

## `is_lower(s)`

Checks for only a-z.

```
print(is_lower("ab"))  # true
```

## `is_alpha(s)`

Checks for only letters.

```
print(is_alpha("çaj"))  # true
```

## `is_space(s)`

Checks for only whitespace.

```
print(is_space("  "))  # true
```

## `swap_case(s)`

Flips upper and lower case.

```
print(swap_case("aB"))  # Ab
```

## `char_code(s)`

Gives the code of the first character.

```
print(char_code("A"))  # 65
```

## `from_char_code(n)`

Turns a code into a character.

```
print(from_char_code(65))  # A
```

## `truncate(s, n)`

Keeps the first n characters.

```
print(truncate("lime", 2))  # li
```

## `remove_prefix(s, p)`

Drops a prefix if present.

```
print(remove_prefix("unfair", "un"))  # fair
```

## `remove_suffix(s, p)`

Drops a suffix if present.

```
print(remove_suffix("lime.lime", ".lime"))  # lime
```

## `log2(x)`

Base 2 logarithm.

```
print(log2(8))  # 3
```

## `asin(x)`

Inverse sine.

```
print(asin(0))  # 0
```

## `acos(x)`

Inverse cosine.

```
print(acos(1))  # 0
```

## `atan(x)`

Inverse tangent.

```
print(atan(0))  # 0
```

## `atan2(y, x)`

Angle of the point (x, y).

```
print(atan2(0, 1))  # 0
```

## `degrees(r)`

Radians to degrees.

```
print(degrees(0))  # 0
```

## `radians(d)`

Degrees to radians.

```
print(radians(0))  # 0
```

## `pi()`

The constant pi.

```
print(floor(pi()))  # 3
```

## `digits(n)`

Splits a small whole number into digits.

```
print(digits(305))  # [3, 0, 5]
```

## `to_fixed(x, n)`

Formats with n decimals.

```
print(to_fixed(2.5, 2))  # 2.50
```

## `to_binary(n)`

Writes a number in base 2.

```
print(to_binary(5))  # 101
```

## `to_hex(n)`

Writes a number in base 16.

```
print(to_hex(255))  # ff
```

## `compact(xs)`

Removes nil values.

```
print(compact([1, nil, 2]))  # [1, 2]
```

## `max_of(xs)`

Largest number in a list.

```
print(max_of([2, 9, 4]))  # 9
```

## `min_of(xs)`

Smallest number in a list.

```
print(min_of([2, 9, 4]))  # 2
```

## `rotate(xs, n)`

Moves the first n items to the end.

```
print(rotate([1, 2, 3], 1))  # [2, 3, 1]
```

## `difference(a, b)`

Items in a but not in b.

```
print(difference([1, 2, 3], [2]))  # [1, 3]
```

## `intersection(a, b)`

Items in both lists.

```
print(intersection([1, 2, 3], [3, 1]))  # [1, 3]
```

## `union(a, b)`

Items from either list, once each.

```
print(union([1, 2], [2, 3]))  # [1, 2, 3]
```

## `frequencies(xs)`

Counts how often each item appears.

```
print(frequencies(["a", "b", "a"]))  # {a: 2, b: 1}
```

## `from_entries(xs)`

Builds a map from pairs.

```
print(from_entries([["a", 1]]))  # {a: 1}
```

## `invert(m)`

Swaps keys and values.

```
print(invert({"a": "x"}))  # {x: a}
```

## `get(m, k, d)`

Reads a key with a fallback.

```
print(get({"a": 1}, "b", 0))  # 0
```

## `partition(xs, fn)`

Splits a list into matches and the rest.

```
print(partition([1, 2, 3], is_odd))  # [[1, 3], [2]]
```

## `every(xs, fn)`

True if every item passes.

```
print(every([2, 4], is_even))  # true
```

## `some(xs, fn)`

True if any item passes.

```
print(some([1, 2], is_even))  # true
```

## `find_first(xs, fn)`

First item that passes, or nil.

```
print(find_first([1, 2, 3], is_even))  # 2
```

## `is_nil(v)`

True if the value is nil.

```
print(is_nil(nil))  # true
```

## `is_bool(v)`

True if the value is a bool.

```
print(is_bool(false))  # true
```

## `is_number(v)`

True if the value is a number.

```
print(is_number(3))  # true
```

## `is_string(v)`

True if the value is a string.

```
print(is_string("a"))  # true
```

## `is_list(v)`

True if the value is a list.

```
print(is_list([]))  # true
```

## `is_map(v)`

True if the value is a map.

```
print(is_map({}))  # true
```

## `is_function(v)`

True if the value is a function.

```
print(is_function(print))  # true
```

## `sort_by(xs, fn)`

Sorted copy, ordered by what fn returns.

```
print(sort_by(["ccc", "a", "bb"], len))  # [a, bb, ccc]
```

## `group_by(xs, fn)`

Map from each fn result to the items that gave it.

```
print(group_by(["a", "bb", "c"], len))  # {1: [a, c], 2: [bb]}
```

## `count_if(xs, fn)`

How many items pass.

```
print(count_if([1, 2, 3, 4], is_even))  # 2
```

## `sum_by(xs, fn)`

Adds up what fn returns for each item.

```
print(sum_by(["ab", "c"], len))  # 3
```

## `flat_map(xs, fn)`

Maps, then flattens one level.

```
print(flat_map([1, 2], fn(x) { return [x, x] }))  # [1, 1, 2, 2]
```

## `find_index(xs, fn)`

Position of the first item that passes, or -1.

```
print(find_index([1, 3, 4], is_even))  # 2
```

## `last_index_of(xs, v)`

Last position of an item, or -1.

```
print(last_index_of([1, 2, 1], 1))  # 2
```

## `without(xs, v)`

Copy with every matching item removed.

```
print(without([1, 2, 1, 3], 1))  # [2, 3]
```

## `windows(xs, n)`

Every run of n neighbouring items.

```
print(windows([1, 2, 3], 2))  # [[1, 2], [2, 3]]
```

## `is_sorted(xs)`

True if the numbers never go down.

```
print(is_sorted([1, 2, 2, 5]))  # true
```

## `interleave(a, b)`

Takes turns between two lists.

```
print(interleave([1, 3, 5], [2]))  # [1, 2, 3, 5]
```

## `transpose(rows)`

Turns rows into columns.

```
print(transpose([[1, 2], [3, 4]]))  # [[1, 3], [2, 4]]
```

## `reverse_text(s)`

The string backwards.

```
print(reverse_text("lime"))  # emil
```

## `count_text(s, part)`

How many times some text appears.

```
print(count_text("banana", "a"))  # 3
```

## `center(s, width, fill)`

Pads both sides.

```
print(center("hi", 6, "*"))  # **hi**
```

## `is_palindrome(s)`

Reads the same both ways, ignoring case and punctuation.

```
print(is_palindrome("Never odd or even"))  # true
```

## `slugify(s)`

Turns a title into a URL-friendly name.

```
print(slugify("Hello, Lime World!"))  # hello-lime-world
```

## `caesar(s, shift)`

Shifts letters for a secret message.

```
print(caesar("Lime", 3))  # Olph
```

## `mod(a, b)`

Remainder that is never negative for a positive b.

```
print(mod(-1, 5))  # 4
```

## `lerp(a, b, t)`

A point between a and b.

```
print(lerp(0, 10, 0.5))  # 5
```

## `random_int(lo, hi)`

Random whole number, both ends included.

```
print(random_int(7, 7))  # 7
```

## `round_to(n, places)`

Rounds to some decimal places and stays a number.

```
print(round_to(3.14159, 2))  # 3.14
```

## `divisors(n)`

Every whole number that divides n.

```
print(divisors(12))  # [1, 2, 3, 4, 6, 12]
```

## `map_values(m, fn)`

New map with fn applied to every value.

```
print(map_values({"a": 4}, sqrt))  # {a: 2}
```

## `filter_map(m, fn)`

Keeps the entries whose value passes.

```
print(filter_map({"a": 1, "b": 2}, is_even))  # {b: 2}
```

## `pick(m, keys)`

Only the listed keys.

```
print(pick({"a": 1, "b": 2}, ["a"]))  # {a: 1}
```

## `omit(m, keys)`

Everything except the listed keys.

```
print(omit({"a": 1, "b": 2}, ["a"]))  # {b: 2}
```

## `has_value(m, v)`

True if some key holds this value.

```
print(has_value({"a": 1}, 1))  # true
```

## `print(v)`

Output: writes a value to the run panel.

```
print("hi")  # hi
```

## `square(v)`

A number times itself.

```
print(square(4))  # 16
```

## `cube(v)`

A number to the third power.

```
print(cube(3))  # 27
```

## `negate(v)`

Flips the sign.

```
print(negate(5))  # -5
```

## `double(v)`

Twice the number.

```
print(double(21))  # 42
```

## `half(v)`

Half the number.

```
print(half(9))  # 4.5
```

## `is_positive(v)`

True above zero.

```
print(is_positive(3))  # true
```

## `is_negative(v)`

True below zero.

```
print(is_negative(3))  # false
```

## `is_zero(v)`

True for zero.

```
print(is_zero(0))  # true
```

## `is_whole(v)`

True without a fraction.

```
print(is_whole(2.5))  # false
```

## `frac(v)`

The part after the decimal point.

```
print(frac(2.5))  # 0.5
```

## `distance(a, b)`

Gap between two numbers.

```
print(distance(3, 10))  # 7
```

## `percent(part, whole)`

Part as a percentage of whole.

```
print(percent(1, 4))  # 25
```

## `sum_to(n)`

Adds 1 up to n.

```
print(sum_to(4))  # 10
```

## `is_blank(s)`

True if only whitespace.

```
print(is_blank("  "))  # true
```

## `trim_start(s)`

Removes leading whitespace.

```
print(trim_start("  hi"))  # hi
```

## `trim_end(s)`

Removes trailing whitespace.

```
print(trim_end("hi  "))  # hi
```

## `first_char(s)`

The first character.

```
print(first_char("lime"))  # l
```

## `last_char(s)`

The last character.

```
print(last_char("lime"))  # e
```

## `head(xs)`

First item, or nil.

```
print(head([1, 2]))  # 1
```

## `tail(xs)`

Everything but the first item.

```
print(tail([1, 2, 3]))  # [2, 3]
```

## `init(xs)`

Everything but the last item.

```
print(init([1, 2, 3]))  # [1, 2]
```

## `second(xs)`

Second item, or nil.

```
print(second([1, 2]))  # 2
```

## `evens(xs)`

Keeps the even numbers.

```
print(evens([1, 2, 3, 4]))  # [2, 4]
```

## `odds(xs)`

Keeps the odd numbers.

```
print(odds([1, 2, 3]))  # [1, 3]
```

## `positives(xs)`

Keeps numbers above zero.

```
print(positives([0 - 1, 2]))  # [2]
```

## `negatives(xs)`

Keeps numbers below zero.

```
print(negatives([0 - 1, 2]))  # [-1]
```

## `squares(xs)`

Squares every number.

```
print(squares([2, 3]))  # [4, 9]
```

## `lengths(xs)`

Length of every string.

```
print(lengths(["a", "abc"]))  # [1, 3]
```

## `pairs_of(xs)`

Neighbouring items, two at a time.

```
print(pairs_of([1, 2, 3]))  # [[1, 2], [2, 3]]
```

## `quadruple(v)`

Four times the number.

```
print(quadruple(3))  # 12
```

## `reciprocal(v)`

One divided by the number.

```
print(reciprocal(4))  # 0.25
```

## `midpoint(a, b)`

Halfway between two numbers.

```
print(midpoint(2, 8))  # 5
```

## `is_multiple(a, b)`

True if a divides evenly by b.

```
print(is_multiple(9, 3))  # true
```

## `surround(s, w)`

Puts the same text on both sides.

```
print(surround("hi", "*"))  # *hi*
```

## `before(s, sep)`

Text before the first separator.

```
print(before("a=b", "="))  # a
```

## `third(xs)`

Third item, or nil.

```
print(third([1, 2, 3]))  # 3
```

## `doubles(xs)`

Doubles every number.

```
print(doubles([1, 2]))  # [2, 4]
```
