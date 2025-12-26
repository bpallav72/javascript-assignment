// Write a JavaScript program to check two given integer values and return true
// if one of the number is 15 or if their sum or difference is 15.

function checkNum(a, b) {
    if ((a === 15 || b === 15) || (a + b === 15) || (Math.abs(a - b) === 15)) {
        return true
    }
    else
        return false
}

console.log(checkNum(15,7))
console.log(checkNum(9,15))
console.log(checkNum(15,15))
console.log(checkNum(8,7))
console.log(checkNum(35,20))
console.log(checkNum(21,36))
console.log(checkNum(4,3))