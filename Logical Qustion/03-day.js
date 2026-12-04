// Palindrome using loop

let word = "ankit";
let reverse = "";

for (let i = word.length - 1; i >= 0; i--) {
  reverse += word[i];
}

if (word.toLowerCase() === reverse.toLowerCase()) {
  console.log("Palindrome");
} else {
  console.log("Not Palindrome");
}