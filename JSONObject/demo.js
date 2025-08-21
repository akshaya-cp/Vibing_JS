const obj = JSON.parse('{"name":"akshaya","Purpose" : "to become pro in JS"}');

const str = JSON.stringify(obj);

console.log(obj);   // JSON string to JS object
console.log(str);   // JS object to JSON string

// JSON is a text format for data exchange. We use JSON.parse() to read it and JSON.stringify() to send/store it.