function memoizedFib(){
    const dp = {}
    return function fib(n){
        if(n <= 1){
            return n;
        }
        if(dp[n] !== undefined){
            return dp[n];
        }
        dp[n] = fib(n-1) + fib(n-2);
        return dp[n];
    }
}

const fib = memoizedFib();  // has its own dp. // creates its own closure and manages and updates the state of dp
const fib1 = memoizedFib();  // separate dp.  // creates its own closure and manages and updates the state of dp
console.log(fib(5))
console.log(fib1(15))


