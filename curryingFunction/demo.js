const name1 = (firstName) => (middleName) => (lastName) => {
    return firstName +" "+ middleName +" "+ lastName;
}

const a  = name1("Akshaya");
const b = a("Pratap");

console.log(b("singh"));
console.log(name1("Inder")("shah")("Chauhan"));
console.log(name1("Vir"));      // returns function (middleName) => ....
console.log(name1("vir")("bhogya"));    // returns function (lastName) => ....
console.log(name1("vir")("Bhogya")("vasundhara"));

//Currying transforms an n-ary function into a chain of unary functions, which makes it easy to partially apply arguments and reuse logic.