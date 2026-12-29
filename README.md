# Lime

**[Try it in your browser](https://iris18102006.github.io/lime/)**

Lime is a small programming language with a lexer, parser and interpreter, written in TypeScript.

```
let x = 10
fn add(a, b) {
  return a + b 
}

while x > 0 {
  if x % 2 == 0 {
    print(add(x, 1))
  }
  x = x - 1
}
```

## Lists

```
let xs = [1, 2, 3]
xs[0] = 10
print(xs + [4])
```

## Loops

```
for x in range(5) {
  if x == 3 {
    break
  }
  print(x)
}
```

`continue` works too, and `for` also loops over strings.

## Built-in functions

| Group | Functions |
|---|---|
| General | `print` `len` `type` `str` `num` `clock` |
| Lists | `push` `pop` `range` `join` `contains` `sort` `reverse` `map` `filter` `reduce` |
| Strings | `upper` `lower` `split` |
| Math | `floor` `round` `abs` `sqrt` `random` |
| Maps | `keys` |
| Types | `is_nil` `is_bool` `is_number` `is_string` `is_list` `is_map` `is_function` |
| New | `sort_by` `group_by` `count_if` `windows` `transpose` `slugify` `caesar` `map_values` `pick` `omit` and [more](docs/builtins.md) |

## Maps

```
let ages = {"ana": 20}
ages["ben"] = 22
print(keys(ages))
```

Missing keys give `nil`.

## Anonymous functions

```
print(map([1, 2, 3], fn(x) { return x * 2 }))
```

## Operators

`and`, `or`, `not` work like `&&`, `||`, `!`. Compound assignment (`+=`, `-=`, `*=`, `/=`, `%=`) works on variables, list items and map values, and negative indexes count from the end.

## Comparing strings

`<`, `<=`, `>` and `>=` work on two strings as well as two numbers.

```
print("ana" < "ben") # true
```

## Friendly errors

```
[line 1] Expected variable name
  1 | let = 5
    |     ^
```

Typos get a hint too: `Undefined variable 'pritn'. Did you mean 'print'?`

## Block comments

```
/* this can span
   many lines */
```

## Big numbers

`1_000_000` reads better than `1000000`.

## Quotes

Strings can use `"double"` or `'single'` quotes.

## Powers

```
print(2 ** 10) # 1024
```

## Fallbacks

`a ?? b` gives `b` only when `a` is `nil`.

```
let ages = {}
print(ages["ana"] ?? 0) # 0
```

## Membership

```
print("im" in "lime") # true
```

## Dot access

```
let user = {"name": "Ana"}
print(user.name) # Ana
```

## Constants

```
const PI2 = 6.28
PI2 = 1 # error
```

## Errors

```
try {
  throw "boom"
} catch e {
  print(e) # boom
}
```

## How it works

Your code goes through three steps:

1. **Lexer** (`src/lexer/`) cuts the text into small pieces called tokens: `let`, `x`, `=`, `10`.
2. **Parser** (`src/parser/`) arranges those tokens into a tree that shows what belongs to what.
3. **Interpreter** (`src/interpreter/`) walks the tree and runs it.

Built-in functions live in `src/interpreter/builtins/`, one file per topic. To add one, open the matching file and write:

```ts
def("double", 1, ([v]) => number(v, "double") * 2);
```

## Browser IDE

Lime includes a browser IDE with multi-file tabs, an Explorer, syntax highlighting, live parser diagnostics, built-in completions and isolated execution. See [the IDE guide](docs/ide.md) for keyboard shortcuts and workspace details.

## Run it locally

```
npm install
npm run dev                        # playground
npm run lime                       # REPL
npm run lime examples/maps.lime    # run a file
npm test
```

See [docs/builtins.md](docs/builtins.md) for more built-ins.
