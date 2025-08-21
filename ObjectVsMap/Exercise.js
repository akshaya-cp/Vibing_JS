let marks = [30,50,45,26,34]
let updateMarks = marks.map(val => val + 5)
let passed = updateMarks.filter(val => val >= 50)

console.log(updateMarks);
console.log(passed);

let classroom = {
    name : "Batch A",
    students : ["Akshaya", "Madhav", "Ayush"],

    printStudentsWrong : function(){
        this.students.forEach(function(s){
            console.log(this.name + "->" + s);
        });
    },

    printStudentsRight : function() {
        this.students.forEach(s => {
            console.log(this.name + " -> " + s);
        })
        
    }
};


classroom.printStudentsWrong()
classroom.printStudentsRight()