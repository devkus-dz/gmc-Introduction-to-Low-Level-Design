# 🔄 Palindrome Checker (Recursive Implementation)

A modern ES6 JavaScript project designed to test if a word is a **palindrome**. This implementation focuses on the recursive "shrink-from-ends" logic, comparing characters at the extremities and narrowing down to the center.

---

## 📖 Definition

A word is a **palindrome** if it reads the same forward and backward.

- **Examples:** `gag`, `kayak`, `php`, `radar`, `level`.

---

## 🧠 Why Use Recursion?

Recursion is the process of a function calling itself to solve smaller instances of the same problem. For a palindrome check, recursion is highly intuitive because:

1.  **Natural Decomposition:** A palindrome is simply a string where the first and last characters match, AND the "middle" part is also a palindrome.
2.  **Clean Stop Conditions:** It provides an elegant way to handle the "base cases" (empty strings or single characters), which are palindromes by default.
3.  **Declarative Logic:** Instead of managing loop counters (`i`, `j`), we describe _what_ a palindrome is: a series of nested matching pairs.

---

## 🛠️ Logic Breakdown

Following the project instructions, the processing follows these strict rules:

1.  **Comparison:** We compare the characters located at the ends of the word.
2.  **Equality Case:** If the characters match, we strip them and test the **rest of the word** (the substring).
3.  **Difference Case:** If they do not match, we stop immediately—the word is not a palindrome.
4.  **Stop Condition:** If we reach an empty word or a word with a single character, we confirm it is a palindrome.

---

## 🚀 Implementation Details

The solution uses **ES6 Features**:

- `const` / Arrow Functions for clean syntax.
- `String.prototype.slice()` to extract the "rest of the word."
- `try...catch` blocks for robust error handling.

### Code Snippet

```javascript
const check = (str) => {
  // Base Case
  if (str.length <= 1) return true;

  // Recursive Case
  if (str[0] === str[str.length - 1]) {
    return check(str.slice(1, -1));
  }
  return false;
};
```

## 🚦 How to Run

```bash
node Palindrome.js
```
