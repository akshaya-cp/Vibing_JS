//without callback
function first(name){
    setTimeout(() => {
        console.log(`${name} from first function is loaded`)
    },1000)
}

function second(name){
    console.log(`${name} from second function is loaded`)
}

const Name = "akshaya"
first(Name)
second(Name)

// with callback
function first_c(name,callback){
    setTimeout(() => {
        console.log(`${name} from first function is loaded with callback`)
        callback(name)
    },1000)
}

function second_c(name){
    console.log(`${name} from second function is loaded with callback`)
}

const Name_c = "akshaya"
first_c(Name_c,second_c)