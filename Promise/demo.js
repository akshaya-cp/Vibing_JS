const promise = new Promise((resolve, reject) =>{
    setTimeout(() =>{
        resolve("I am a Promise function")
    },5000);
});

promise
    .then((value) => console.log(value))
    .catch((error) => console.log(error))
    .finally(() => console.log("Done"));
