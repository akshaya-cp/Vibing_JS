function aksh(name){
    this.name = name
};

aksh.prototype.sayHello = function(){
    console.log(`Hii myself ${this.name}`);
};

const obj = new aksh("akshaya");

obj.sayHello();
console.log(obj);