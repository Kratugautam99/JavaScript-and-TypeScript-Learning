// CommonJS Module System [Set "type" : "commonjs" in package.json]

// Named Export (exports = module.exports = {})
let g = 34;
let h = 56;
exports.g = g;
exports.h = h;

// Default Export (Overwrite the exports object)
// let z = 56;
// module.exports = z;
module.exports = { x: 11, y: 22 };