// Traditional Sync Version

// const fs = require("fs")
// console.log("starting")
// fs.writeFileSync("test1.txt", "kratu is an engineer")

// fs.writeFile("test2.txt", "kratu work with softwares", ()=>{
//     console.log("done")
//     fs.readFile("test2.txt", (error, data)=>{
//         console.log(error, data.toString())
//     })
// })

// fs.appendFile("test1.txt", " and completed his work", (e, d)=>{
//     console.log(d)
// })

// console.log("ending")


// Modern Async Version with Promises

const fs = require("fs/promises") // and use methods in an async/await format 

async function run() {
  console.log("starting");
  await fs.writeFile("test1.txt", "kratu is an engineer");
  await fs.writeFile("test2.txt", "kratu work with softwares");
  console.log("done");
  const data = await fs.readFile("test2.txt");
  console.log(null, data.toString());
  await fs.appendFile("test1.txt", " and completed his work");
  console.log("ending");
}

run().catch(err => console.error(err));
