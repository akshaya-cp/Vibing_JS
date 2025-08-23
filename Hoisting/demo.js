// ====== VAR HOISTING ======
console.log(a);   // What do you expect?  (undefined)
var a = 10;       
console.log(a);   // 10

// ====== LET HOISTING ======
try {
  console.log(b); // ReferenceError (TDZ)
  let b = 20;
  console.log(b);
} catch (err) {
  console.log("Error with let:", err.message);
}

// ====== CONST HOISTING ======
try {
  console.log(c); // ReferenceError (TDZ)
  const c = 30;
  console.log(c);
} catch (err) {
  console.log("Error with const:", err.message);
}

// ====== FUNCTION DECLARATION HOISTING ======
sayHello("Akshaya");  // ✅ Works
function sayHello(name) {
  console.log("Hello", name);
}

// ====== FUNCTION EXPRESSION HOISTING ======
try {
  sayHi("Akshaya");   // ❌ Error: sayHi is not a function
  var sayHi = function(name) {
    console.log("Hi", name);
  };
  sayHi("Akshaya");   // ✅ Works after declaration
} catch (err) {
  console.log("Error with function expression:", err.message);
}