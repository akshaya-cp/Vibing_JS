function greet(greetings,feelings){
    console.log(`${greetings} ${this.name} ${feelings}`);
}

const p1 = {name: "Akshaya"}
const p2 = {name: "Aashi"}

//call
greet.call(p2,"Heeyy","remember me!!!")
greet.call(p1,"","this side just wanted to say you are a good human being :)")

//apply
greet.apply(p2,["Good morning","going office!!!"]);
greet.apply(p1,["let me throw you a joke ","naam toh suna hi hoga :)"]);

//bind
const greetAashi = greet.bind(p2,"Helllooo miss");
greetAashi("I really like you as a person :)");

// Note: call and apply are used to immediately invoke a function with a chosen this context, the only difference is 
// how arguments are passed (comma vs array). bind instead creates a new function with that context, which you can call later.