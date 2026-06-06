// CommonJS Module System [Set "type" : "commonjs" in package.json]

// This is default hidden code that is availabe when "type" : "commonjs" in package.json.
/* (function(exports, require, module, __filename, __dirname) {

    // Module code actually lives here
  
  }); */

// Named Import
const {x, y} = require("./exporterCommonJS.js"); 
console.log(x, y);

// Default Import
const obj_CommonJS = require("./exporterCommonJS.js");
console.log(obj_CommonJS, __dirname, __filename);

