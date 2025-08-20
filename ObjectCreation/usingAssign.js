const obj1 = {role:"SDE"};
const obj2 = {purpose:"to become a pro in js"};
const obj3 = {age:22, height:{cm : 181}};


const akshaya = Object.assign({},obj1,obj2,obj3);
akshaya.role = "Full Stack Developer";
akshaya.age = 23
akshaya.height.cm = 183
console.log(akshaya);
console.log(obj2); // The original objects (obj2) are not changed.
console.log(obj3); // The original objects (obj3) are not changed but as you can see nested property changed 
                    // This change is because of shallow copy so Object.assign make deep copy of top level properties


//This is used to clone or merge objects into a new one.
//It copies all enumerable own properties from one or more source objects into a target object.