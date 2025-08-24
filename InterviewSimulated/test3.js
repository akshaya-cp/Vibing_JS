function debounce(func,delay){
    return async function(){
        const p = setTimeout(() => {
                resolve(func);
            },delay)
        const ans = await(ans);
        return ans
    } 
}

function logSearch(value) {
  console.log("Search query:", value);
}

const debouncedSearch = debounce(logSearch, 1000);

debouncedSearch("hel");  
debouncedSearch("hell");  
debouncedSearch("hello"); 


