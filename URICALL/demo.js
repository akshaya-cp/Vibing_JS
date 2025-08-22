let uri = "https://www.glassdoor.co.in/Salary/Mastercard-Software-Engineer-1-Salaries-E3677_D_KO11,30.htm";
let encode1 = encodeURI(uri);

let encode2 = encodeURIComponent(uri);

console.log(encode1);
console.log(encode2);