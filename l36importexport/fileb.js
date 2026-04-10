// => export 2 ways 
// => naming export / default export 

// -----------exe1-----------------

    // console.log("I am file B");

// -----------exe1-----------------

// -----------exe2-----------------

// export function myfunone(){
//     console.log("Hello i am funone");
// }

// -----------exe2-----------------

// -----------exe3-----------------

// let greeting = "Hello , Good Night sir!";
// export {greeting};

// let id = 1001;
// export {id};

// let greeting = "Hello, Good Night sir!";
// let id = 1001;
// export {greeting,id};

// export let greeting = "Hello, Good Night sir!";
// export let id = 1001;

// export let greeting = "Hello, Good Night sir!",id = 1001;

// let greeting = "Hello, Good Night sir!";
// let id = 1001;
// export {greeting as sayhi,id};

// export let greeting = "Hello, Good Night sir!",id = 1001;
// export {greeting,id};
// export function myfuntwo(){
//     console.log("Hello i am fun two");
// }

// -----------exe3-----------------

// -----------exe4-----------------

// Method 1 
// let hifi = "Ma Gya Lar Par";
// export {hifi as default}// must be default

// Method 2
// let message = "Hello Sir!";
// export default message// must be default

// Method 3 
// let welcome = "Hello Sir!";
// let id = 1001;
// export default [welcome,id]// must be default

// let id = 1003;
// export default {
//     idx:id,
//     fullname:"Honey Nway Oo",
//     age: 25
// };

export default function(){
    console.log("Hello, i am default function");
}

// -----------exe4-----------------