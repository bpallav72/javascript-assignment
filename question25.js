// Write a JavaScript program to check whether a given positive number is a multiple of 3 or a multiple of 7.

function checkNumber(num) {
    if (num === 0) {
        return false
    }
    return (num % 3 === 0 || num % 7 === 0)
}


console.log(checkNumber(9))
console.log(checkNumber(14))
console.log(checkNumber(21))
console.log(checkNumber(25))
console.log(checkNumber(0))