
// Accessing the document inside the window
window.document;

// Printing the complete HTML document
console.log(window.document);

// Showing all the properties and details of document
console.dir(window.document);

// Accessing the body tag
console.dir(document.body);

// Changing the background color of the webpage
document.body.style.backgroundColor = "green";


// Selecting element using ID
let id = document.getElementById("hello");
console.log(id);


// Selecting all elements having class name hello1
let className = document.getElementsByClassName("hello1");
console.log(className);


// Selecting all paragraph tags
let tag = document.getElementsByTagName("p");
console.log(tag);
