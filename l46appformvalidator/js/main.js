// Import 
import { formstateproxyfun } from "./stateProxy.js";

// UI 
const form = document.getElementById('form');
const errorsdiv = document.getElementById('errors');

const state = {
    name:'',
    age:'',
    email:''
};

function displayerros(htmlmsg){
    errorsdiv.innerHTML = htmlmsg;
}

const stateproxyfun = formstateproxyfun(state,displayerros);

// displayerros(`Name: Name too short <br/> Age: Must be 18+ <br/> Email: Invalid email`);

form.addEventListener("input",e=>{
    // console.log(e.target.id,e.target.value);

    stateproxyfun[e.target.id] = e.target.value;

});

form.addEventListener("submit",e=>{
    e.preventDefault();

    if(errorsdiv.innerHTML){
        alert("Please fix errors first!");
    }else{
        alert("Form submitted");
    }

    console.log('hay');

});

// exe 1 
// const colors = [
//     ["red","#1111"],
//     ["green",null],
//     ["blue","#222"],
//     ["white",undefined],
//     ["black","#0000"]
// ];

// const filtercolors = colors.filter(([_,color])=>color);
// console.log(filtercolors);// (3) [Array(2), Array(2), Array(2)] // [ ["red","#1111"], ["blue","#222"], ["black","#0000"] ]

// exe 2  
// const colours = [
//     ["red","#1111"],
//     ["","#2222"],
//     [null,"#222"],
//     ["white","#4444"],
//     [undefined,"#0000"]
// ];

// const filtercolours = colours.filter(([color])=>color);
// console.log(filtercolours);// (2) [Array(2), Array(2)] // [ ["red","#1111"]  , ["white","#4444"] ]

// exe 3
// const paints = [
//     ["red","#1111"],
//     ["green",null],
//     ["blue","#222"],
//     ["white",undefined],
//     ["black","#0000"]
// ];

// const filterpaints = paints.filter(([_,paint])=>paint)
// .map(([key,value])=>`${key}:${value}`).join("<br/>");
// console.log(filterpaints);// (2) red:#1111<br/>blue:#222<br/>black:#0000



