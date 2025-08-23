function memo(fn){
    const dp = {}

    return function(n){
        if(dp[n] !== undefined){
            console.log(dp[n] + " is the cube of "+ n)
            return dp[n]
        }
        else{
            const result = fn(n);
            dp[n] = result;
            console.log(dp[n] + " is th cube of " + n)
            return dp[n]
        }
    }
}

const cube = memo(num => num*num*num);

console.log(cube(2))