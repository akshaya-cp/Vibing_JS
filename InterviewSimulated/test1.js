function createCounter(){
    let counter = 0;
    return {
        increment: () => {
            counter += 1
            // console.log(counter)
            return counter
        },
        reset: () => {
            counter = 0
            // console.log(counter)
            return counter
        }
    }
    
}

const cnt = createCounter();

console.log(cnt.increment())
console.log(cnt.reset())