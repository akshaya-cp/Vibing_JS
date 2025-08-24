const arr = [" alice ", "", null, "BOB", " charlie  ", undefined, 0]

function cleanAndFormatNames(arr){
    const excluded = new Set([null, undefined, 0, ""]);
    const finalarr = arr
        .filter(val => {
            if(excluded.has(val)){
                return false;
            }
            if(typeof val === 'string' && val.trim() === ''){
                return false;
            }
            return true;
        })
        .map(val => {
            if(typeof val === 'string'){
                const trimmed = val.trim();
                return trimmed.charAt(0).toUpperCase() + trimmed.slice(1).toLowerCase();
            }
            return val;
        })
    return finalarr 
}

const ansarr = cleanAndFormatNames(arr)
console.log(ansarr)
