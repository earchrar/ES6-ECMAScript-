import FormValidator from "./FormValidator.js";

const validatorObj = new FormValidator();

export function formstateproxyfun(stateObj,displayerros){

    return new Proxy(stateObj,{

        set(target,property,value){

            target[property] = value;

            validatorObj.validate(property,value);
            displayerros(validatorObj.geterrors());

            return true;

        }

    });

}