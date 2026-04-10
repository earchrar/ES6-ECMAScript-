import {produce} from "immer";

    // Immutability in Object
 
    const student = {
        name:"Thuzar",
        age:18,
        contact:{
            city:"Yangon",
            country:"Myanmar"
        }
    };

    const newstudent = {
        ...student,
        contact:{
            ...student.contact,city:"Mandalay"
        }
    }

    console.log(student);
    console.log(newstudent);

    const newstudentbyimmer = produce(student,data=>{
        data.name = "Kyipyar",
        data.contact.city = "PyiOoLwin"
    });

    console.log(student);
    console.log(newstudent);
    console.log(newstudentbyimmer);


// https://immerjs.github.io/immer/
// npm install immer