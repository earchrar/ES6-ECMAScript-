import {Phone} from "./phone.js";

const phoneObj = new Phone("iPhone","5G","Rose Gold");
console.log(phoneObj._brandname);// undefined 
console.log(phoneObj.getbrandname());// iPhone
console.log(phoneObj.getnetwork());// 5G
console.log(phoneObj.getcolor());// Red

// console.warn(_brandname.get(phoneObj));// iPhone
// console.warn(_network.get(phoneObj));// 5G
// console.warn(_color.get(phoneObj)());// My iPhone is Rose Gold color.