import {People} from "./people.js";

const peopleObj = new People("Yoon Yoon");
// console.log(peopleObj._name);//  undefined
console.log(peopleObj.getname());// Yoon Yoon (method 1)
console.log(_fullname.get(peopleObj));// error Note: direct WeakMap access (only possible inside this file/module) 