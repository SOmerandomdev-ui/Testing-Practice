export function Capitalize(word) {
    return word[0].toUpperCase() + word.slice(1)
}

export function ReverseString(word) {
    let reverse = ''
    for (let i = word.length - 1; i >= 0; i--) {
        reverse += word[i]
    }

    return reverse
}

export function Calculator(num1, num2, operation) {
    if (typeof num1 != "number" || typeof num2 != "number") {
        console.log("Please enter numbers")
        return
    }
    const op = operation.toLowerCase().trim()

    switch(op) {
        case "add":
            return num1 + num2
        
        case "subtract":
            return num1 - num2 

        case "multiply":
            return num1 * num2

        case "divide":
            return num1 / num2
        
        default:
            console.log("Please enter a valid input")
    }

}

export function CaesarCipher(word, shift) {

    let alpha = "abcdefghijklmnopqrstuvwxyz".split('')
    let NewWord = ''

    for (let letter of word) {
        let index = alpha.indexOf(letter.toLowerCase())
        let Newindex = index + shift
        Newindex = Newindex % 26 

        if (!alpha.includes(letter.toLowerCase())) NewWord += letter
        
        else if (letter == letter.toUpperCase()) NewWord += alpha[Newindex].toUpperCase()
        
        else NewWord += alpha[Newindex]
    }

    return NewWord
}

export function AnalyzeArray(array) { 
    let sum = 0
    let minnum = null
    let maxnum = null

    for (let item of array) {
        sum += item 

        if (minnum === null) minnum = item
        else if (minnum > item) minnum = item

        if (maxnum === null) maxnum = item
        else if (maxnum < item) maxnum = item
    }

    let object = {
        average: sum / array.length,
        min: minnum,
        max: maxnum,
        length: array.length
    }
    
    return object
} 