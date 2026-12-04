// JavaScript Assignment: Understanding Functions (12 questions)

// Q1. Declare and call a function.
function greet() {
  console.log("Hello Students");
}
greet();

// Q2. Call the same function three times.
function welcome() {
  console.log("Welcome to JavaScript");
}
welcome();
welcome();
welcome();

// Q3. Accept a student's name and print a welcome message.
function greetStudent(name) {
  console.log(`Welcome ${name}`);
}
greetStudent("Rahul");
greetStudent("Priya");

// Q4. Accept and display a student's name and age.
function studentDetails(name, age) {
  console.log(`Student Name: ${name}`);
  console.log(`Student Age: ${age}`);
}
studentDetails("Rahul", 20);

// Q5. Return a number, store it, and display it.
function getNumber() {
  return 100;
}
const number = getNumber();
console.log(number);

// Q6. Return the sum of two numbers.
function addNumbers(firstNumber, secondNumber) {
  return firstNumber + secondNumber;
}
const sum = addNumbers(10, 20);
console.log(sum);

// Q7. Return the product of two numbers.
function multiplyNumbers(firstNumber, secondNumber) {
  return firstNumber * secondNumber;
}
console.log(multiplyNumbers(5, 4));

// Q8. Return a student's name and display the returned value.
function getStudentName(name) {
  return name;
}
const studentName = getStudentName("Amit");
console.log(studentName);

// Q9. Compare displaying a value with returning a value.
function showMessage() {
  console.log("Hello JavaScript");
}
function getMessage() {
  return "Hello JavaScript";
}
const result1 = showMessage(); // Prints the message; result1 is undefined.
const result2 = getMessage();  // Returns the message; result2 stores it.
console.log(result1);
console.log(result2);

// Q10. Return a different message depending on a person's age.
function checkAge(age) {
  if (age >= 18) {
    return "Eligible to Vote";
  }
  return "Not Eligible to Vote";
}
console.log(checkAge(20));
console.log(checkAge(15));

// Q11. Create and call an arrow function.
const greetWithArrow = () => {
  console.log("Hello Students");
};
greetWithArrow();

// Q12. Use an arrow function to return the difference.
const subtract = (firstNumber, secondNumber) => firstNumber - secondNumber;
console.log(subtract(20, 10));