import fs from "fs/promises"

let a = await fs.readFile("test2.txt")

let b = await fs.appendFile("test2.txt", "\n\n\nThis is the appended text")
console.log(a.toString(), b)