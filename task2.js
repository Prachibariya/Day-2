// 1. function to check if a string is a palindrome.

function isPalindrome(str) {
  return str === str.split("").reverse().join("");
}

console.log(isPalindrome("madam")); // true
console.log(isPalindrome("hello")); //false
console.log(isPalindrome("local")); //true

//2. function that flattens a nested array.
function flattenArray(arr) {
     return arr.flat(Infinity);
}
console.log(flattenArray([1, [2, [3, 4]], 5]));  


//3. counts word frequency in a sentence.

function wordCount(sentence) {
  let words = sentence.split(" ");
  let result = {};
  for (let word of words) {
    result[word] = (result[word] || 0) + 1;
  }
  return result;
}

console.log(wordCount("this is a test this"));


