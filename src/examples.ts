export const EXAMPLES: Record<string, string> = {
  "Hello, Lime": `print("Hello, Lime!")
let name = "world"
print("Hello, " + name)
`,

  Fibonacci: `fn fib(n) {
  if n < 2 {
    return n
  }
  return fib(n - 1) + fib(n - 2)
}

let i = 0
while i < 10 {
  print("fib(" + i + ") = " + fib(i))
  i = i + 1
}
`,

  Closures: `fn counter() {
  let n = 0
  fn inc() {
    n = n + 1
    return n
  }
  return inc
}

let c = counter()
print(c())
print(c())
print(c())
`,

  Lists: `let fruits = ["lime", "kiwi"]
push(fruits, "fig")
fruits[1] = "mango"
print(fruits)
print(len(fruits))
`,

  "For loops": `for i in range(10) {
  if i == 7 {
    break
  }
  if i % 2 == 0 {
    continue
  }
  print(i)
}
`,

  Maps: `let ages = {"ana": 20, "ben": 22}
ages["cara"] = 19
for name in ages {
  print(name + " is " + ages[name])
}
`,

  FizzBuzz: `let i = 1
while i <= 20 {
  if i % 15 == 0 {
    print("FizzBuzz")
  } else if i % 3 == 0 {
    print("Fizz")
  } else if i % 5 == 0 {
    print("Buzz")
  } else {
    print(i)
  }
  i = i + 1
}
`,
};
