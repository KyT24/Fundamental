// Area of rectangle
const length = 5;
const width = 3;
const area = length * width;

console.log(`Output : ${area}`);

// Perimeter of rectangle
const length = 5;
const width = 3;
const perimeter = 2 * (length + width);

console.log(`Output : ${perimeter}`);

// Area of triangle
const a = 80;
const b = 65;
const c = 180 - (a + b);

console.log(`Output : ${c}`);

// Area of circle
let radius = 5;
let pi = 3.14159;

let diameter = 2 * radius;
let circumference = 2 * pi * radius;
let area = pi * (radius * radius);

console.log(
  `Output : ${diameter}, circumference = ${circumference.toFixed(4)}, area = ${area.toFixed(3)}`,
);

//convert days to years, months, weeks, days
let totalDays = 400;

// Math.floor comes under built-in methods
let years = Math.floor(totalDays / 365);
let remainingDays = totalDays % 365;

let months = Math.floor(remainingDays / 30);
let days = remainingDays % 30;

console.log(`Output : ${years} year, ${months} month, ${days} days`);

//different

// Example string format: "YYYY-MM-DD"
let date1 = '2022-01-20';
let date2 = '2022-01-22';

// Extract day using String methods (slice or split)
let day1 = Number(date1.slice(8, 10));
let day2 = Number(date2.slice(8, 10));

let difference = Math.abs(date2 - date1); // Basic arithmetic subtraction

console.log('Output :', difference);
