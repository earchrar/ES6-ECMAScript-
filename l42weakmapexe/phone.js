const _brandname = new WeakMap();
const _network = new WeakMap();
const _color = new WeakMap();

export class Phone{

    constructor(brandname,network,color){
        _brandname.set(this,brandname);
        _network.set(this,network);
        _color.set(this,()=>{
        return `My iPhone is ${color} color.`;
    })};

    getbrandname(){
        return _brandname.get(this);
    }

    getnetwork(){
        return _network.get(this);
    }
    
    getcolor(){
        return _color.get(this)();
    }
}