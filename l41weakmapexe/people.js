// WeakMap() 
// exe 1 
const _fullname = new WeakMap();

export class People{

    // protected properties 
    constructor(name){
        _fullname.set(this,name);
    }

    getname(){
        return _fullname.get(this);
    }

}

        