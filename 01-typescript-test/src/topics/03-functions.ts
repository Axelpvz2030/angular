function addNumbers (a: number, b:number): number{
    return a + b
}




const addNumbersArrow = (a:number, b:number): string => {
    return `${a+b}`
}

function multiply (firstNumber: number, secondNumber?: number , base: number = 2): number{
    return firstNumber*base
}

const result: number = addNumbers(1,2)

const result2 = addNumbersArrow(1,2)
console.log(result, result2,multiply(1,2))

interface Character{
    name: string
    hp: number
    showHp: () => void
}

const healCharacter = (character: Character, amount: number) =>{
    character.hp += amount
}

const strider: Character = {
    name: `strider`,
    hp: 0,
    showHp: function (): void {
        console.log(`Vida: ${this.hp}`)
    }
}

healCharacter(strider,10)

strider.showHp()

export {}