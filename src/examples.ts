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

  "Map and filter": `let nums = range(1, 11)
let evens = filter(nums, fn(n) { return n % 2 == 0 })
print(map(evens, fn(n) { return n * n }))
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

  "Temperature": `for c in [0, 20, 37] {
  print(str(c) + "C = " + str(c * 9 / 5 + 32) + "F")
}
`,

  "Factorial": `fn fact(n) {
  if n < 2 {
    return 1
  }
  return n * fact(n - 1)
}
print(fact(6))
`,

  "Primes": `for n in range(2, 40) {
  let prime = true
  for d in range(2, n) {
    if n % d == 0 {
      prime = false
      break
    }
  }
  if prime {
    print(n)
  }
}
`,

  "Palindrome": `let word = "level"
print(reverse(word) == word)
`,

  "Word count": `let seen = {}
for w in split("a b a c a", " ") {
  if has(seen, w) {
    seen[w] = seen[w] + 1
  } else {
    seen[w] = 1
  }
}
print(seen)
`,

  "Grade average": `let grades = [9, 10, 8, 10]
print(sum(grades) / len(grades))
`,

  "Caesar cipher": `let abc = "abcdefghijklmnopqrstuvwxyz"
let out = ""
for c in "lime" {
  out += abc[(find(abc, c) + 3) % 26]
}
print(out)
`,

  "Bubble sort": `let xs = [5, 2, 4, 1]
for i in range(len(xs)) {
  for j in range(len(xs) - i - 1) {
    if xs[j] > xs[j + 1] {
      let t = xs[j]
      xs[j] = xs[j + 1]
      xs[j + 1] = t
    }
  }
}
print(xs)
`,

  "Binary search": `let xs = [1, 3, 5, 7, 9]
let lo = 0
let hi = len(xs) - 1
while lo <= hi {
  let mid = floor((lo + hi) / 2)
  if xs[mid] == 7 {
    print("found at " + mid)
    break
  }
  if xs[mid] < 7 {
    lo = mid + 1
  } else {
    hi = mid - 1
  }
}
`,

  "Stack": `let stack = []
for x in range(3) {
  push(stack, x)
}
while len(stack) > 0 {
  print(pop(stack))
}
`,

  "Queue": `let q = ["ana", "ben", "cara"]
while len(q) > 0 {
  print(remove_at(q, 0))
}
`,

  "Triangle": `for i in range(1, 6) {
  print(repeat("*", i))
}
`,

  "Pyramid": `for i in range(1, 6) {
  print(repeat(" ", 5 - i) + repeat("*", 2 * i - 1))
}
`,

  "Times table": `for i in range(1, 11) {
  print("7 x " + i + " = " + 7 * i)
}
`,

  "Vowel counter": `let n = 0
for c in "programming language" {
  if contains(chars("aeiou"), c) {
    n += 1
  }
}
print(n)
`,

  "GCD": `fn gcd(a, b) {
  if b == 0 {
    return a
  }
  return gcd(b, a % b)
}
print(gcd(48, 18))
`,

  "Name tags": `for name in ["iris", "ana"] {
  print(pad_right(capitalize(name), 8, ".") + "ok")
}
`,

  "Scoreboard": `let scores = {"ana": 7, "ben": 9}
for pair in entries(scores) {
  print(pair[0] + ": " + pair[1])
}
`,

  "Zip it": `for pair in zip(["a", "b"], [1, 2]) {
  print(pair)
}
`,

  "Unique words": `print(unique(split("to be or not to be", " ")))
`,

  "Digit sum": `let total = 0
for d in str(2026) {
  total += num(d)
}
print(total)
`,

  "Countdown": `let n = 10
while n > 0 {
  print(n)
  n -= 1
}
print("liftoff")
`,

  "Letter tally": `let tally = {"a": 0, "n": 0}
for ch in "banana" {
  if ch == "a" or ch == "n" {
    tally[ch] += 1
  }
}
print(tally["a"], tally["n"])
`,

  "Primes with is_prime": `for n in range(30) {
  if is_prime(n) {
    print(n)
  }
}
`,

  "GCD and LCM": `print(gcd(48, 36), lcm(4, 10))
`,

  "Big factorials": `for n in range(10) {
  print(n, factorial(n))
}
`,

  "Right triangle": `print(hypot(5, 12))
`,

  "Class stats": `let marks = [9, 10, 8, 9]
print(average(marks), median(marks))
`,

  "Teams": `print(chunk(["ana", "ben", "cara", "dan"], 2))
`,

  "Podium": `let times = sort([42, 37, 51, 40])
print(take(times, 3))
print(drop(times, 3))
`,

  "Title case": `print(title("the lime programming language"))
`,

  "Longest word": `let best = ""
for w in words("lime is a tiny language") {
  if len(w) > len(best) {
    best = w
  }
}
print(best)
`,

  "Line numbers": `let n = 1
for row in lines("one\\ntwo\\nthree") {
  print(n, row)
  n += 1
}
`,

  "Merge maps": `let base = {"theme": "dark", "size": 12}
let mine = merge(base, {"size": 16})
print(mine["theme"], mine["size"])
`,

  "Search a list": `let fruit = ["lime", "kiwi", "fig"]
print(index_of(fruit, "kiwi"))
`,

  "Number check": `for x in ["12", "a1", "007"] {
  print(x, is_digit(x))
}
`,

  "Sort names": `let a = "mira"
let b = "arta"
if a > b {
  print(b, a)
} else {
  print(a, b)
}
`,

  "Shopping cart": `let cart = {"milk": 1}
cart["milk"] += 2
print(cart["milk"])
`,

  "Product": `print(product([1, 2, 3, 4, 5]))
`,

  "Cube roots": `for n in [1, 8, 27, 64] {
  print(cbrt(n))
}
`,

  "Empty check": `print(is_empty([]), is_empty("lime"))
`,

  "Try and catch": `try {
  throw "boom"
} catch e {
  print("caught " + e)
}
`,

  "Dot access": `let user = {"name": "Ana", "age": 20}
user.age += 1
print(user.name, user.age)
`,

  "Powers": `for i in range(1, 9) {
  print(2 ** i)
}
`,

  "Secret message": `let secret = caesar('meet me at noon', 3)
print(secret)
print(caesar(secret, -3))
`,

  "Group words": `let words = ["fig", "kiwi", "lime", "date", "yuzu"]
print(group_by(words, len))
`,
};
