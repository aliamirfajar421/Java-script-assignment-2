function demoButton(){} 
  
let num = 65;

if (num > 50) {
  console.log("Number is greater than 50");
} else {
  console.log("Number is 50 or less");
}

// -------------------------------
let age = 20;

if (age >= 18) {
  console.log("Eligible to vote");
} else {
  console.log("Not eligible to vote");
}

// -------------------------------
let passwordLength = 10;

if (passwordLength >= 8) {
  console.log("Strong password");
} else {
  console.log("Weak password");
}

// -------------------------------
let marksResult = 55;

if (marksResult >= 50) {
  console.log("Pass");
} else {
  console.log("Fail");
}

// -------------------------------
let temperature = 32;

if (temperature > 30) {
  console.log("It's hot");
} else {
  console.log("Weather is normal");
}
// -------------------------------
let marks = 85;

// Bonus: Validation for invalid marks
if (marks < 0 || marks > 100) {
  console.log("Invalid marks");
} else if (marks >= 90 && marks <= 100) {
  console.log("Marks:", marks, "- Grade A");
} else if (marks >= 80 && marks <= 89) {
  console.log("Marks:", marks, "- Grade B");
} else if (marks >= 70 && marks <= 79) {
  console.log("Marks:", marks, "- Grade C");
} else if (marks >= 60 && marks <= 69) {
  console.log("Marks:", marks, "- Grade D");
} else {
  console.log("Marks:", marks, "- Fail");
}