// console.log(c)   // var cannot be accessed here
function akshaya(){
    console.log(c);  // Var hoisted on top of the functional scope with undefined
    let a;
    console.log(a);
    console.log(b);   // TDZ
    let b=10;
    var c = 10
}

akshaya();
//The TDZ is the period before a let or const variable is initialized. Unlike var (hoisted with undefined), accessing them before initialization throws a ReferenceError, enforcing safer use of variables