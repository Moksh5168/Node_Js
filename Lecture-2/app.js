const http = require('http');

// type-1
// function requestListner(req, res) {
//   console.log(req);
// }

// type-2
// http.createServer(function(req,res) {
//   console.log(req);
// });


// type-3
// const server = http.createServer((req,res) => {
//   console.log(req);
// })

// server.listen(3000);


const server = http.createServer((req, res) =>{
  console.log(req);
});

const PORT = 3001;
server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`)
});
