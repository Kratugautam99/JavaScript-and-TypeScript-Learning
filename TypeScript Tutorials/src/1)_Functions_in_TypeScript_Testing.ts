function greetchad(name?: string) : void {
    if (name) console.log(`Hello, ${name} from CHAD TypeScript `);
    else console.log("Hello, CHAD from CHAD TypeScript ");
}
// OR
function greetbhai(name?: string) : void {
    console.log(`Hello, ${name ?? "bhai"} from BHAI TypeScript `);
}

const username = "Kratu";
greetchad(username);
greetbhai(username);
greetchad();
greetbhai();