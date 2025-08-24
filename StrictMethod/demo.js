x = 4. // no strict method so can be used without declaration

function usingStrict(){
    "use strict"
    console.log(x). // Allowed 
    y = 4
    console.log(x + " yes " + y);  // Not allowed because y is not declared under string method
}

usingStrict()