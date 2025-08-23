// A closure happens when a function “remembers” the variables from the place where it was created, 
// even if that place is gone.
// It’s like the function carries a backpack 🧳 with it — 
// inside the backpack are the outer variables it might need later.

function outer(){
    let counter = 0;
    function inner(){
        counter += 1;
        return counter;
    }
    return inner
}

const closure = outer();

console.log(closure());
console.log(closure());
console.log(closure());