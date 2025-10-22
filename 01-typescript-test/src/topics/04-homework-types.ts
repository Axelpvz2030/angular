

interface Adress{
        street: String
        country: String
        city: String
    }

interface SuperHero {
    name: String
    age: number
    address: Adress
    showAddress: () => String
}

const superHeroe: SuperHero = {
    name: 'Spiderman',
    age: 30,
    address: {
        street: 'Main St',
        country: 'USA',
        city: 'NY'
    },
    showAddress() {
        return this.name + ', ' + this.address.city + ', ' + this.address.country;
    }
}


const address = superHeroe.showAddress();
console.log( address );




export {};