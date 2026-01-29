/**
 * Checks if a word is a palindrome using a recursive approach.
 * @param {string} word - The word to test.
 * @returns {boolean} - True if palindrome, false otherwise.
 */
const isPalindrome = (word) => {
  // --- Error Handling ---
  if (typeof word !== 'string') {
    throw new Error("Input must be a string.");
  }

  // remove spaces and convert to lowercase
  const cleanWord = word.trim().toLowerCase();

  // --- The Recursive Helper ---
  const check = (str) => {
    // Stop Condition: Empty word or single character is a palindrome
    if (str.length <= 1) {
      return true;
    }

    // Compare characters at the ends
    const firstChar = str[0];
    const lastChar = str[str.length - 1];

    if (firstChar === lastChar) {
      // If equality, we test the rest of the word
      return check(str.slice(1, -1));
    } else {
      return false;
    }
  };

  return check(cleanWord);
};

// --- Test Cases ---
try {
    console.log(`"kayak": ${isPalindrome("kayak")}`); 
    console.log(`"radar": ${isPalindrome("radar")}`); 
    console.log(`"php": ${isPalindrome("php")}`); 
    console.log(`"hello": ${isPalindrome("hello")}`); 
    console.log(`"testing one character -> A": ${isPalindrome("A")}`);
    console.log(`"testing empty string": ${isPalindrome("")}`);
} catch (error) {
    console.error(`Error: ${error.message}`);
}