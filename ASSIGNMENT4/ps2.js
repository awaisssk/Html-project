// Assignment 2: Student Management System using JavaScript arrays.
const students = [
  { id: 1, name: "Rahul", age: 20, marks: 85, course: "JavaScript" },
  { id: 2, name: "Priya", age: 21, marks: 72, course: "Python" },
  { id: 3, name: "Amit", age: 19, marks: 91, course: "Java" },
  { id: 4, name: "Sneha", age: 22, marks: 65, course: "JavaScript" },
  { id: 5, name: "Rohan", age: 20, marks: 45, course: "Python" }
];

// Part A — Basic Array Operations
console.log("1. All students:", students);
console.log("2. Student count:", students.length);
const addedAtEnd = { id: 6, name: "Neha", age: 20, marks: 78, course: "JavaScript" };
students.push(addedAtEnd);
console.log("3. After adding at the end:", students);
const addedAtBeginning = { id: 7, name: "Karan", age: 19, marks: 88, course: "Python" };
students.unshift(addedAtBeginning);
console.log("4. After adding at the beginning:", students);
const removedFirst = students.shift();
console.log("5. Removed first student:", removedFirst, "Remaining:", students);
const removedLast = students.pop();
console.log("6. Removed last student:", removedLast, "Remaining:", students);
const rahulIndex = students.findIndex((student) => student.name === "Rahul");
console.log("7. Index of Rahul:", rahulIndex);
console.log("8. Does Amit exist?", students.some((student) => student.name === "Amit"));

// Part B — map()
console.log("9. Student names:", students.map((student) => student.name));
console.log("10. Marks after adding 5:", students.map((student) => ({ ...student, marks: student.marks + 5 })));
console.log("11. Names in uppercase:", students.map((student) => student.name.toUpperCase()));

// Part C — filter()
console.log("12. Scored above 80:", students.filter((student) => student.marks > 80));
console.log("13. Failed (below 50):", students.filter((student) => student.marks < 50));
console.log("14. Enrolled in JavaScript:", students.filter((student) => student.course === "JavaScript"));

// Part D — find()
console.log("15. First student above 90:", students.find((student) => student.marks > 90));
console.log("16. Student with ID 3:", students.find((student) => student.id === 3));

// Part E — reduce()
const totalMarks = students.reduce((total, student) => total + student.marks, 0);
console.log("17. Total marks:", totalMarks);
console.log("18. Average marks:", totalMarks / students.length);
console.log("19. Highest marks:", students.reduce((highest, student) => Math.max(highest, student.marks), -Infinity));
console.log("20. Lowest marks:", students.reduce((lowest, student) => Math.min(lowest, student.marks), Infinity));

// Part F — some() and every()
console.log("21. At least one student above 90?", students.some((student) => student.marks > 90));
console.log("22. Did all students pass (35 or more)?", students.every((student) => student.marks >= 35));

// Part G — sort(). Use copies so the original order is kept for later tasks.
console.log("23. Marks ascending:", [...students].sort((a, b) => a.marks - b.marks));
console.log("24. Marks descending:", [...students].sort((a, b) => b.marks - a.marks));
console.log("25. Names alphabetically:", [...students].sort((a, b) => a.name.localeCompare(b.name)));

// Part H — slice() and splice()
console.log("26. First three students:", students.slice(0, 3));
const middleIndex = Math.floor(students.length / 2);
const removedMiddle = students.splice(middleIndex, 1);
console.log("27. Removed from the middle:", removedMiddle, "Remaining:", students);
const secondPositionStudent = { id: 8, name: "Isha", age: 20, marks: 80, course: "Java" };
students.splice(1, 0, secondPositionStudent);
console.log("28. Inserted at the second position:", students);

// Part I — Challenge Tasks
const topper = students.reduce((best, student) => student.marks > best.marks ? student : best, students[0]);
console.log("29. Topper:", topper);
const averageAge = students.reduce((total, student) => total + student.age, 0) / students.length;
console.log("30. Average age:", averageAge);
const courseCounts = students.reduce((counts, student) => {
  counts[student.course] = (counts[student.course] || 0) + 1;
  return counts;
}, {});
console.log("31. Students in each course:", courseCounts);
const challengeAverageMarks = students.reduce((total, student) => total + student.marks, 0) / students.length;
console.log("32. Names above average marks:", students.filter((student) => student.marks > challengeAverageMarks).map((student) => student.name));
console.log("33. Student names and courses:", students.map(({ name, course }) => ({ name, course })));
console.log("34. Students in reverse order:", [...students].reverse());
console.log("35. Names separated by commas:", students.map((student) => student.name).join(", "));
console.log("36. Unique courses:", [...new Set(students.map((student) => student.course))]);
console.log("37. Names starting with R:", students.filter((student) => student.name.startsWith("R")));

const report = {
  totalStudents: students.length,
  passedStudents: students.filter((student) => student.marks >= 35).length,
  failedStudents: students.filter((student) => student.marks < 35).length,
  highestMarks: students.reduce((highest, student) => Math.max(highest, student.marks), -Infinity),
  lowestMarks: students.reduce((lowest, student) => Math.min(lowest, student.marks), Infinity),
  averageMarks: students.reduce((total, student) => total + student.marks, 0) / students.length,
  topperName: topper.name
};
console.log("38. Student report:", report);