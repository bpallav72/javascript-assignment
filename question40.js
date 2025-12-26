// Write a JavaScript program to check from two given integers whether one of
// them is 8 or their sum or difference is 8.


function checkNumber(a, b) {
    return (a === 8 || b === 8) || (a + b === 8) || (Math.abs(a - b )=== 8)
}
console.log(checkNumber(8, 8))
console.log(checkNumber(8, 7))
console.log(checkNumber(5, 3))
console.log(checkNumber(19, 11))
console.log(checkNumber(15, 13))
console.log(checkNumber(5, 13))