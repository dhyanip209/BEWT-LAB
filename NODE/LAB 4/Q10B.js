//Write a Node.js program that prints:
//● Number of CPU cores
//● Model name of each core
//● Network interface details
const os = require('os');
const cpuCore = os.cpus();
console.log("Total CPU Cores:", cpuCore.length);
cpuCore.forEach((core, index) => {
    console.log(`CPU Core ${index + 1}:`, core.model);
});
console.log("Network Interfaces:");
const networkInterfaces = os.networkInterfaces();

