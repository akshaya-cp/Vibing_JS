// Assign function to a variable

const stVar = function(name){
    return name;
}
const ans = stVar("Akshaay");
console.log(ans)

//function as a parameter
function funcPass(fn,age){
    return fn("Akshaya") + "'s age is " + age;
} 

console.log(funcPass(stVar,22));

// return a function from another function
function nestedsup(dollarToRuppe){
    return function(hourRate){
        return dollarToRuppe*hourRate;
    }
}

const helper = nestedsup(88);
console.log(helper(12));