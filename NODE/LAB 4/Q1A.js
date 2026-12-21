//Write a Node.js program that prints the directory name, file name, file extension,
//and full path of the code file.

    const path =require('path');
    const filePath = __filename;
    console.log('Directory Name:', path.dirname(filePath));
    console.log('File Name:', path.basename(filePath));
    console.log('File Extension:', path.extname(filePath));
    console.log('Full Path:', filePath);
