// var
for(var i = 0 ; i < 3 ;i++){
    setTimeout(() => console.log(i , 100));
}

// let
for(let i = 0 ; i < 3 ;i++){
    setTimeout(() => console.log(i , 100));
}

// 	var → function-scoped → all callbacks see the same i (final value = 3).
// 	let → block-scoped → each iteration creates a new j value, so callbacks remember the right number.