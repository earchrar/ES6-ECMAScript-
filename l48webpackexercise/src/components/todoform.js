export default class TodoForm{

    constructor(root){
        this.root = root;
        this.todos = [];
        this.render();
    }

    addTodo(text){
        if (text.trim() === "") return;

        this.todos.push(text);
        this.render();
    }

    deleteTodo(idx){
        // console.log(idx);
        this.todos.splice(idx,1);

        this.render();
    }

    render(){

        this.root.innerHTML = `

            <form id="form">
                <input type="text" name="input" id="input" class="form-control" placeholder="Enter a Task" />
                <button type="submit" class="add">Add</button>
            </form>

            <ul>
                ${this.todos.map((todo,idx)=>`
                    <li>
                        ${todo}
                        <button type="button" class="delete" data-index="${idx}">Delete</button> 
                    </li>
                `).join("")}
            </ul>
        `;

        this.root.querySelector("#form").onsubmit = (e)=>{
            e.preventDefault();

            const input = this.root.querySelector("input");
            // console.log(input.value);

            this.addTodo(input.value);
            input.value = "";
            input.focus();

        }

        this.root.querySelectorAll(".delete").forEach((deletebtn)=>{
            deletebtn.addEventListener('click',()=>this.deleteTodo(deletebtn.getAttribute("data-index")));
        });

    }

}