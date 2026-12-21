// Write a program that prints how long the system has been running (uptime) in
//seconds and in hours.
const os = require('os');
const uptimeSeconds = os.uptime();
const uptimeHours = uptimeSeconds / 3600;
console.log('System Uptime (seconds):', uptimeSeconds);
console.log('System Uptime (hours):', uptimeHours.toFixed(2));