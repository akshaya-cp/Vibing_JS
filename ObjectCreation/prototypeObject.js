let human = {
    gender: "male",
    ethinicity: "Asian",
    start: function (){
        console.log("human function inherited as a prototype")
    }
};

let akshaya = Object.create(human);

akshaya.role = "SDE";
akshaya.purpose = "to become a pro in js";
akshaya.age = "22"

console.log(akshaya.gender);
console.log(akshaya.ethinicity);
akshaya.start();
console.log(akshaya)

