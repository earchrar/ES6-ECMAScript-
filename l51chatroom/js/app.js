import {Chatroom} from "./Chatroom.js";
import {MessageUI} from "./MessageUI.js";

// get dom query 
const chatsidebar = document.querySelector(".chat-sidebars");
const newnamform = document.querySelector('.new-name-forms');
const updatemsg = document.querySelector('.update-msg');
const chatlistgroup = document.querySelector('.chat-lists');
const newchatform = document.querySelector('.new-chat-forms');

const username = localStorage.username ? localStorage.username : "Guest";

// instance Chatroom obj & MessagUI 
const chatroomObj = new Chatroom("general",username);
const messageuiObj = new MessageUI(chatlistgroup);

// add new message 
newchatform.addEventListener('submit',(e)=>{

    e.preventDefault();

    const message = newchatform.message.value.trim();
    console.log(message);
    
    chatroomObj.addChat(message)
        .then(newchatform.reset())
        .catch(err=>console.error(err));

});

// change chat room 
chatsidebar.addEventListener('click',(e)=>{

    if(e.target.tagName === "BUTTON"){
        // console.log("i am btn");
        // console.log("i am btn = ",e.target.getAttribute('id'));

        messageuiObj.clearli();
        chatroomObj.updateRoom(e.target.getAttribute('id'));
        chatroomObj.getChats(data=>messageuiObj.renderli(data));
    }

});

// get chat & render li 
chatroomObj.getChats((data)=>{

    console.log(data); 

    messageuiObj.renderli(data);

});

// update username
newnamform.addEventListener('submit',(e)=>{

    e.preventDefault();

    const newname = newnamform.name.value.trim();
    // console.log(newname);

    // method 1 
    // chatroomObj.updateName(newname);
    // newnamform.reset();

    // method 2 
    chatroomObj.updateName(newname)
        .then(()=>newnamform.reset())
        .catch(err=>console.log(err));
    updatemsg.innerText = `Your name was update to ${newname}`;
    setTimeout(()=>updatemsg.innerText="",3000);

});

