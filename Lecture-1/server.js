console.log('First Server');

const fs = require('fs');

fs.writeFile("output.txt", "writing File", (err) => {
  if(err) console.log("Err Occurred");
  else console.log('File written Succesfully');
});