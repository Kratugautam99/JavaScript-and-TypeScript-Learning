import path from "path"

let myPath = "C:\\Users\\user\\Downloads\\GitHub-Repositories\\JavaScript-and-TypeScript-Learning\\NodeJS and ExpressJS Tutorials\\2)_FS_and_Module\\test1.txt"
console.log(path.extname(myPath))

console.log(path.dirname(myPath))
console.log(path.basename(myPath))

console.log(path.join("c:/", "programs\\test2.txt"))