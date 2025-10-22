

class Something {
   

    constructor( public p1: Number, 
    public p2?: number){}
}

const something_ = new Something(1)

console.log(something_.p2 || 17)