//Write a program to fix the path="//folder//subfolder////file.txt" using
//path.normalize() and display the clean normalised path
const path = require('path');
const filePath = "//folder//subfolder////file.txt";
const normalized = path.normalize(filePath);
console.log('Normalized Path:', normalized);