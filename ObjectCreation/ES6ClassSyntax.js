class Aksh{
    constructor(name,purpose,age){
        this.name = name;
        this.purpose = purpose;
        this.age = age;
    }

    welcome(){
        console.log(`Swagat nhi kroge hmara . Naam hmara ${this.name}`);
    }
}


let akshaya = new Aksh("akshaya", "to become a pro JS developer" , 22);
akshaya.welcome();
console.log(akshaya.name);
console.log(akshaya.purpose);
console.log(akshaya.age);


// Automatically uses prototype under the hood (saves memory).