// Write a JavaScript program to check whether the last digit of the three given positive integers is same.


function checkLastDigit(a, b, c) {
    let num = [a, b, c]
    let lastdigit = num[0] % 10

    for (let i = 1; i < num.length; i++) {
        if (num[i] % 10 !== lastdigit)
            return false
    }
    return true
}

// function checkLastDigit(a, b, c) {
//     let digA = a % 10
//     let digB = b % 10
//     let digC = c % 10
//     if (digA === digB && digB === digC) {
//         return true
//     }
//     else
//         return false
// }

console.log(checkLastDigit(23, 53, 33))
console.log(checkLastDigit(23, 13, 39))
console.log(checkLastDigit(23, 55, 43))
console.log(checkLastDigit(24, 55, 47))