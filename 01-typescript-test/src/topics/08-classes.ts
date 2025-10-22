export class Person {


    constructor(
        public name: String,
        public adress: String = "No Adress",
        private creditCardNumber: number = 0
    ) {

    }
}


class Hero extends Person {

    constructor(
        name: String,
        public alterEgo: String,
        adress: String = "No Adress",
        creditCardNumber: number = 0,
        
    ) {
        super(name,adress, creditCardNumber)


    }
}

const axel = new Hero(`axel`,`algo` ,`mexico`, 27)
console.table(axel)
console.log(axel.creditCardNumber)