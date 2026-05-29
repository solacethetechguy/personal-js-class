// variables

// let name = "solace";
// console.log(name);

// types of variable

// primitive type
let name = 'solace'; //string literal
let age = 17 ; //number literal
let isApproved = false; // boolean literal
let firstName = undefined;
// let selectedColor = null;
 
//object
let person = {
    name: 'solace',
    age: 20,
};
//use of dot notation
person.name = "okey";

//use of brakect notation
person[age] = 13;
console.log(person[age]);


//array

let selectedColor = ["red", "green", "pink"];
//to add a new selectedColor
selectedColor[3] = "purple"

console.log(selectedColor);


//function
//perfuming a task
function greet (name, lastName) {
    console.log( 'Hello ' + name + ' '+ lastName);
    
}
greet( 'mary', 'okey')
greet( 'john', 'matins')

//for calculating
function square(number) {
    
}

//using backtick
let names = ""
let secondName = `hello ${names} welcome` 
console.log(secondName);

//booleens
let age1 = 12;
if (age1 > 18) {
    console.log("cool man");
    
} else{
    console.log("not cool");
    
}


//objects
let person1 = {
    name1: 'solace',
    age2 : 25
}
//to change the objects
//dot notation
console.log(person1);

//arrays
const arr = [1, 2, 3, 4]
console.log(arr);

const date = new Date();
console.log(date);

//types o languages
//statically typed
// javascript is dynamically typed 

//comparison operators
let a = 5;
let b = 10;
//greater than to
console.log(a > b);
//greater than or equal to
console.log(a >= b);
//less than
console.log(a < b );
//less than or equal to
console.log(a <= b );  
//is equal to
console.log( a == b);
//not eqaul
console.log( a != b);
//strict equality
console.log( a === b);
//strict inequality
console.log( a !== b);

//logical operators
// and (&&)
console.log(true && false); // it returns false cuz both are not true

// or || atleast one is true
console.log( true || false)

//not (!) it resverses the value 
console.log(!true);


//if statement
const age3 = 15;
if (age3 > 18) {
    console.log('your welcome');
} else if (age3 === 18){
    console.log('welcome boy you are 18')
}else{
    console.log('go home boy')
}
//while loop
let i = 0;
while (i < 5){
    console.log(i);
    i++;
}

//for loop
for (let o = 0; o < 5; o++){  
    console.log(o);
}//not really a right way to write a for loop but it works

//functions
//function declaration(defining a function)
// function name4(params){
//     //statement
// }

// //a function expression
// const name1 = function(params){
//     //statement
// }

// //an arrow function  most mordern
// const name3 = (params) => {
//     //statement
// }

function sol(name) {
    console.log(` hello ${name} welcome to the world of javascript`);
}
sol('solace');

//arrow function
