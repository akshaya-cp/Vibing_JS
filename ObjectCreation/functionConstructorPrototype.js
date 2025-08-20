function aksh(){}

aksh.prototype.role = "SDE";
aksh.prototype.age = 22;

let akshaya = new aksh();
let akshaya1 = new aksh();

akshaya1.role = "Full Stack Developer"

console.log(akshaya);
console.log(akshaya.age);

console.log(akshaya1.role);
console.log(akshaya1.age);

// Concept related to prototype chain and saving memory by not creating separate instance for every object
// So in case any method is going to be common in all the object we define it in prototype class
