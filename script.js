// Using let and const
const numbers = [1, 2, 3, 4, 5];
let doubledNumbers = numbers.map(n => n * 2);

// Arrow functions with filter
const evenNumbers = numbers.filter(n => n % 2 === 0);

// Reduce
const sum = numbers.reduce((acc, n) => acc + n, 0);

// forEach
let text = "";
numbers.forEach(n => {
  text += n + " ";
});

// splice
let fruits = ["apple", "banana", "orange", "grape"];
fruits.splice(2, 1, "mango"); // remove "orange", add "mango"

// Objects
const student = {
  name: "Aliyu",
  age: 23,
  skills: ["JavaScript", "React", "CSS"]
};

// Display results
const outputDiv = document.getElementById("output");

function show(title, content) {
  const block = document.createElement("div");
  block.className = "example";
  block.innerHTML = `<h3>${title}</h3><p>${content}</p>`;
  outputDiv.appendChild(block);
}

show("Original numbers", numbers.join(", "));
show("Doubled numbers (map)", doubledNumbers.join(", "));
show("Even numbers (filter)", evenNumbers.join(", "));
show("Sum of numbers (reduce)", sum);
show("Numbers listed (forEach)", text);
show("Updated fruits (splice)", fruits.join(", "));
show("Student object", `Name: ${student.name}, Age: ${student.age}, Skills: ${student.skills.join(", ")}`);
