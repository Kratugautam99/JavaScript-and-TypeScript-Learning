// EcmaScript Module System [Set "type" : "module" in package.json]

// We have to use node utilites as the hidden code of commonjs is not availabe when "type" : "module" in package.json.
import {fileURLToPath} from "url";
import {dirname} from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Named Import
import {a, b, c} from "./exporterEcmaScript.js";
console.log(a, b, c);

// Default Import
import obj_EcmaScript from "./exporterEcmaScript.js";
console.log(obj_EcmaScript, __dirname, __filename);