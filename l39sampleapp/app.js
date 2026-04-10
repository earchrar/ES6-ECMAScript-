import Book from "./book.js";

export class BookManage{

    constructor(){
        this.books = [];
    }

    addbook = (title,author,year)=>{
        const newbook = new Book(title,author,year);
        this.books.push(newbook);
        console.log(`New Book created : ${title}`);
    }

    listbooks = ()=>{
        console.log("All Book List:");
        this.books.forEach((book,index)=>{
            console.log(`${++index} ${book.bookinfo()}`);
        });
    }

    searchbyauthor = (author)=>{
        return this.books.filter(book => book.author.toLowerCase() === book.author.toLowerCase());
    }

}