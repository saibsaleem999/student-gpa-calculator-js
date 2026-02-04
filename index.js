// Assignment: Student Management System
// Part 1: Data Setup

let students = [
  { name: "umer", rollNumber: 101, scores: [85, 92, 78, 88, 95] },
  { name: "Ali", rollNumber: 102, scores: [75, 80, 85, 70, 90] },
  { name: "faizan", rollNumber: 103, scores: [60, 65, 70, 68, 72] },
  { name: "usman", rollNumber: 104, scores: [95, 90, 93, 89, 97] },
  { name: "rayyan", rollNumber: 105, scores: [50, 58, 62, 55, 60] }
];

// // Part 2: Calculate GPA 
// //  Step 1: Student Data

let calculateGPAArrow = (students) => {
  const total = students.scores.reduce((sum, scores) => sum + scores, 0);
  const avg = Math.round((total / students.scores.length) * 100)/100;
  return avg
}

console.log(calculateGPAArrow(students[2]));

// function getGrade(avg) {
//   let grade;
//   if (avg >= 90) {
//     grade = "A";
//   } else if (avg >= 80) {
//     grade = "B";
//   } else if (avg >= 70) {
//     grade = "C";
//   } else if (avg >= 60) {
//     grade = "D";
//   } else {
//     grade = "F";
//   }
//   return grade; 
// }

// console.log(getGrade(45));

// Task B: Create an arrow function Write an arrow function getStudentStatus()
// that:
//  Takes a GPA as parameter
//  Returns "Excellent" if GPA >= 85, "Good" if GPA >= 75, "Average" if GPA >= 
// 60, otherwise "Needs Improvement"
//  Use ternary operators for compact code
let  getStudentStatus = (avg) => {
    return avg >=85 ? "Excellent " : 
    avg >= 75 ? "Good " : 
    avg  >= 60 ? "Average " : 
    "need improvement"

}
console.log(getStudentStatus(78))



// Part 3: Array Methods - Map (All Three Variations)
// Task A: Regular Function with Map
//  Create a function expression using regular function syntax
// const getStudentGPAs = function(students) {
//  return students.map(function(student) {
//   Calculate GPA for each student using your calculateGPA function
//   Return an object with name and gpa
//  });
// };

let getStudentGPAs = function (students) {
  return students.map(function (student) {
    const gpa = calculateGPAArrow(student);
    return {
      name: student.name,
      gpa: gpa
    };
  });
};

let result = getStudentGPAs(students)

console.log("🎓 Students GPA List:");
console.log(result);


// Task B: Arrow Function with Map
// // Create an arrow function version
// const getStudentGPAsArrow = (students) => {
//  return students.map((student) => {
//  // Same logic but using arrow function syntax
//  });
// };

let getStudentGPAsArrow = (students) => {
  return students.map((student) => {
    const avg = calculateGPAArrow(student);
    let gpa;
    if (avg >= 85) gpa = 4.0
    else if (avg >= 75) gpa = 3.5
    else if (avg >= 65) gpa = 3.0;
    else if (avg >= 50) gpa = 2.5;
    else gpa = 0;
    
    return {
      name: student.name,
      gpa: gpa
    };
  });
};

let gpaResult = getStudentGPAsArrow(students);

console.log("🎓 Students GPA List (Arrow Function):");
console.log(gpaResult);


// Task C: Simplified Arrow Function (One-liner if possible)
// // Most concise version
// const getStudentNames = (students) => students.map(s => s.name);
// Part 4: Filtering and Conditional Logic
// Create the following functions:
// Task A: Filter students by grade
// const filterByGrade = (students, targetGrade) => {
//  return students.filter(student => {
//  const gpa = calculateGPA(student);
//  const grade = getGradeFromGPA(gpa);
//  return grade === targetGrade;
//  });
// };

