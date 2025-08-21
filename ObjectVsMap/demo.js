// Using Object as a "map"
let obj = {};
let key1 = { id: 1 };
let key2 = { id: 2 };

obj[key1] = "Value for key1";
obj[key2] = "Value for key2";

console.log(obj[key1]); // ❌ Both return "Value for key2"
console.log(obj[key2]); // because objects get stringified as "[object Object]"

// Map
let mp = new Map();

mp.set(key1, "Myself Akshaya");
mp.set(key2 , "As Raj kapoor said jeena yhan marna yha tere siwa ab jana kahan")

console.log(mp.get(key1));
console.log(mp.get(key2));
