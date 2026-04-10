export class MessageUI{

    constructor(ul){
        this.ul = ul;
    }

    // clear li 
    clearli(){
        this.ul.innerHTML = "";
    }

    // render li 
    renderli(dataobj){

        // console.log(dataobj);

        const when = dateFns.formatDistance(dataobj.createdAt.toDate(),new Date(),{addSuiffix:true});
        // <span class="time">${dataobj.createdAt}</span>

        const htmllitag = `
            <li class="list-group-item">
                <span class="username">${dataobj.username}</span>
                <span class="message">${dataobj.message}</span>
                <span class="time">${when}</span>
            </li>
        `;

        // this.ul.innerHTML.append(htmllitag);
        this.ul.innerHTML += htmllitag;

    }

}