let skills: String [] = [`aaaaa`, `bbbbb`]


interface Character {
    name: String
    hp: number
    skills: String[]
    hoemtown?: String
}


const strider: Character = {
    name: `Strider`,
    hp: 10,
    skills: [`salto`,`espada`]
}

strider.hoemtown = `aaqa`

console.table(strider)

export {}