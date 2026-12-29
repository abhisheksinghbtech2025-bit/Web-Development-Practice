/*Write a JavaScript program that takes the names of N students from the user and stores them in an array.

Perform the following operations:
1. Take the number of students as input.
2. Take each student's name as input and store it in an array.
3. Display all student names.
4. Find and display the total number of names.
5. Find the longest name in the array.
6. Search for a particular student's name entered by the user.
7. Display all names starting with the letter 'A'.
8. Convert all student names into uppercase.*/


let n = Number(prompt("Enter the number of students:"));

let students = [];

// Taking names from the user
for (let i = 0; i < n; i++) {
    let name = prompt(`Enter name of student ${i + 1}:`);
    students.push(name.trim());
}

// Display all names
console.log("All Student Names:", students);

// Total number of students
console.log("Total Students:", students.length);

// Find the longest name
let longestName = students[0];

for (let i = 1; i < students.length; i++) {
    if (students[i].length > longestName.length) {
        longestName = students[i];
    }
}

console.log("Longest Name:", longestName);

// Search for a student
let searchName = prompt("Enter name to search:");

let found = false;

for (let i = 0; i < students.length; i++) {
    if (students[i].toLowerCase() === searchName.trim().toLowerCase()) {
        found = true;
        break;
    }
}

if (found) {
    console.log("Student Found!");
} else {
    console.log("Student Not Found!");
}

// Names starting with A
console.log("Names starting with A:");

for (let i = 0; i < students.length; i++) {
    if (students[i].toLowerCase().startsWith("a")) {
        console.log(students[i]);
    }
}

// Convert names into uppercase
let upperNames = students.map(name => name.toUpperCase());

console.log("Uppercase Names:", upperNames);
