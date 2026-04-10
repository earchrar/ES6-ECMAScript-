import {BookManage} from "./app.js";

const manage = new BookManage();

// Add Book 
manage.addbook("Book One","Aung Kyaw",2020);
manage.addbook("Book Two","Aung Kyaw",2020);
manage.addbook("Book Three","Aung Kyaw",2021);
manage.addbook("Book Four","Aung Aung",2021);
manage.addbook("Book Five","Su Su",2022);
manage.addbook("Book Six","Su Su",2023);
manage.addbook("Book Seven","Yu Yu",2024);

// List Book 
manage.listbooks();

// Search Book 
const authorname = "Su Su";
const getfilter = manage.searchbyauthor(authorname);
console.log(getfilter);

for(const {title,year} of getfilter){
    console.log(`${title} public in - ${year}`);
}