import pkg from "lodash/fp.js";
const {compose,pipe} = pkg;

function sayhello(){
    return function(){
        return "Hello friend!, How are you";
    }
}

const getfun = sayhello();
const printmsg = getfun();

console.log(printmsg);// Hello friend!, How are you

// => Method 1 

function sumfun(num1){
    return function(num2){
        return num1+num2;
    }
}

const getsumfun = sumfun(5);
const result1 = getsumfun(10);

console.log(result1);// 15

const result2 = sumfun(50);
console.log(result2(1));// 51 

const result3 = sumfun(50)(200);
console.log(result3);// 250

// => shorthand 
let multifun = (num1) => (num2) => num1*num2;

const getmultifun = multifun(5);
const resultone = getmultifun(2);
console.log(resultone);// 10

let resulttwo = multifun(50);
console.log(resulttwo(2));// 100

let resultthree = multifun(25)(4);
console.log(resultthree);// 100

let username = " Hsu Lae ";

const removespace = (name)=>name.trim();

const setuppercase = (name)=>name.toUpperCase();

const setmessage1 = (name)=>`Hello ${name}. Have a nice day.`;

const setmessage2 = (name) => (message) => `Hello ${name} ${message}`;

const setmessage3 = (message) => (name) => `Hello ${name} ${message}`;

// without loadsh
const rstone = setmessage1(setuppercase(removespace(username)));// executed from right to left
console.log(rstone);// Hello HSU LAE. Have a nice day.

// without loadsh
const rsttwo = setmessage2(setmessage1(setuppercase(removespace(username))))("Have a nice day.");// Hello HSU LAE. Have a nice day.
console.log(rsttwo);// Hello Hello HSU LAE. Have a nice day. Have a nice day.

// with loadsh (using compose) 
const rstthree = compose(setmessage1,setuppercase,removespace);// Hello HSU LAE. Have a nice day.
console.log(rstthree(username));// Hello Hello HSU LAE. Have a nice day. Have a nice day.

// with loadsh (using pipe) 
const rstfour = pipe(removespace,setuppercase,setmessage1);// executed from left to right
console.log(rstfour(username));

// with loadsh (using compose) 
const rstfive = compose((name)=>setmessage2(name)("Nice to meet you."),setuppercase,removespace);// Hello HSU LAE. Have a nice day.
console.log(rstfive(username));// Hello Hello HSU LAE. Have a nice day. Have a nice day.

// with loadsh (using pipe) 
const rstsix = pipe(removespace,setuppercase,(name)=>setmessage2(name)("Nice to meet you."));// executed from left to right
console.log(rstsix(username));

const rstseven = pipe(removespace,setuppercase,setmessage3("Nice to meet you."));// executed from left to right
console.log(rstseven(username));

// node index.js 

// https://lodash.com/
// npm i --save lodash

