class Akshaya{
    constructor(name,age){
        this.name = name;
        this.age = age;
    }

    purpose(){
        console.log(`${this.name} Want to become a pro JS developer and he is only ${this.age} years old`)
    }
    helper(){
        return 1
    }
}

const AK = new Akshaya("Akshaya",22);

AK.purpose()
console.log(AK.helper())

//Classes in ES6 make JavaScript’s prototype-based inheritance easier to read and maintain. 
// They provide constructor, methods, and extends for inheritance — similar to OOP in Java — 
// but under the hood, they’re still using prototypes