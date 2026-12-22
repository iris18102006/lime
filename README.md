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

`print`, `len`, `push`, `pop`, `range`, `join`, `contains`, `clock`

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
