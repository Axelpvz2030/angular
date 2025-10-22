interface AudioPlayer {
    audioVolume:number
    songDuration: number
    song: string
    details: Details
}

interface Details{
    author: String
    year: number
}


const audioPlayer: AudioPlayer = {
    audioVolume: 30,
    songDuration: 20,
    song: "aaaaa",
    details: {
        author: "aaaa",
        year: 999
    }
}


const arreglo: string[] = ["1","2","3", "4"/*cuatro*/]

const [ , , , cuantro = "not found"] = arreglo 

const {songDuration, details:{author}} = audioPlayer

console.log(songDuration,author)
console.log(cuantro)

export {}