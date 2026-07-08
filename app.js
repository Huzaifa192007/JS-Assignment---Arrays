// display of all stuents
var array = ["huzaifa", "azan", "shayan", "asad", "bilal"]
console.log(array)



// Search student
console.log(array[2])



// Remove student
var firstname = array.shift();
console.log(array)



// Add student
var newname = array.unshift("hamza")
console.log(array)



// Count students
var classlenght = array.length;
console.log(classlenght);



// Display names in uppercase
for (var i = 0; i <= 4; i++) {
    console.log(i);
    console.log(array[i].toUpperCase())

    
}