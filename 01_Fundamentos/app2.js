const fs = require('fs'); //FileSystem

const data = fs.readFileSync('readme.md', 'utf8');

//console.log(data);

const newData = data.replace(/Fortnite/gi, 'Si pue');

console.log(newData);

fs.writeFileSync('NewDocument.md', newData);