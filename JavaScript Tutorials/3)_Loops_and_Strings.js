// Loops and Strings in JavaScript: Methods, Properties, and Iteration

// Base string
let str = "  Hello JavaScript!  ";

// --- String Properties ---
console.log("Length:", str.length);

// --- Character Access ---
console.log("charAt(1):", str.charAt(1));
console.log("charCodeAt(1):", str.charCodeAt(1));
console.log("codePointAt(1):", str.codePointAt(1));
console.log("at(-1):", str.at(-1));
console.log("Bracket access [0]:", str[0]);

// --- Substring Extraction ---
console.log("slice(2, 7):", str.slice(2, 7));
console.log("substring(2, 7):", str.substring(2, 7));
console.log("substr(2, 5):", str.substr(2, 5)); // legacy

// --- Case Conversion ---
console.log("toUpperCase:", str.toUpperCase());
console.log("toLowerCase:", str.toLowerCase());

// --- Trimming & Padding ---
console.log("trim:", str.trim());
console.log("trimStart:", str.trimStart());
console.log("trimEnd:", str.trimEnd());
console.log("padStart(25, '*'):", str.trim().padStart(25, "*"));
console.log("padEnd(25, '-'):", str.trim().padEnd(25, "-"));

// --- Searching ---
console.log("indexOf('Java'):", str.indexOf("Java"));
console.log("lastIndexOf('!'):", str.lastIndexOf("!"));
console.log("includes('Script'):", str.includes("Script"));
console.log("startsWith('  He'):", str.startsWith("  He"));
console.log("endsWith('!  '):", str.endsWith("!  "));
console.log("search(/Java/) :", str.search(/Java/));
console.log("match(/o/g):", str.match(/o/g));
console.log("matchAll(/a/g):", [...str.matchAll(/a/g)]);

// --- Modification ---
console.log("concat:", str.concat(" Rocks!"));
console.log("repeat(2):", str.repeat(2));
console.log("replace('JavaScript', 'JS'):", str.replace("JavaScript", "JS"));
console.log("replaceAll('l', 'L'):", str.replaceAll("l", "L"));
console.log("split(' '):", str.split(" "));

// --- Advanced ---
console.log("normalize:", str.normalize());
console.log("isWellFormed:", str.isWellFormed());
console.log("toWellFormed:", str.toWellFormed());
console.log("valueOf:", str.valueOf());
console.log("toString:", str.toString());

// --- Loops Demonstration ---

// For loop (also break and continue)
console.log("FOR LOOP:");
for (let i = 0; i < str.length; i++) {
  // break; // Skips Current Loop
  // continue; // Skips Current Iteration
  console.log(`Index ${i}: ${str[i]}`);
}

// While loop
console.log("WHILE LOOP:");
let i = 0;
while (i < str.length) {
  console.log(`Index ${i}: ${str[i]}`);
  i++;
}

// Do…while loop
console.log("DO WHILE LOOP:");
let j = 0;
do {
  console.log(`Index ${j}: ${str[j]}`);
  j++;
} while (j < str.length);

// For…of loop (string iteration)
console.log("FOR…OF LOOP (String):");
for (let ch of str) {
  console.log(ch);
}

// For…in loop (object iteration)
console.log("FOR…IN LOOP (Object):");
let obj = { name: "Kratu", lang: "JavaScript", level: "Intermediate" };
for (let key in obj) {
  console.log(`${key}: ${obj[key]}`);
}

const message = "All string methods and loop demonstrations executed. Check console for output.";
if (typeof alert !== "undefined") {
  alert(message);
} else {
  console.log(message);
}
