function classDecorator(constructor: any){
    return class extends constructor{
        newProperty = `New Property`
        hello = `Override`
    }
}


@classDecorator
class SuperClass {
    public myProperty: string = `aaaa`

    print() {
        console.log(this.myProperty)
    }
}


console.log(SuperClass)

console.log(new SuperClass())