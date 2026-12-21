//Write a program that prints the total memory and free memory in GB
const os = require('os');
const totalMemoryGB = os.totalmem() / (1024*1024*1024);
const freeMemoryGB = os.freemem() / (1024*1024*1024);
console.log('Total Memory (GB):', totalMemoryGB.toFixed(2));
console.log('Free Memory (GB):', freeMemoryGB.toFixed(2));