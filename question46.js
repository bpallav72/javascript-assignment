// Write a JavaScript program to check two given non-negative integers that
// whether one of the number (not both) is multiple of 7 or 11.

function checkMultiple(a, b){
    let num1 = (a%7===0 || a%11===0)
    let num2 = (b%7===0 || b%11===0)
    return num1 !== num2
}
console.log(checkMultiple(14,20)) // true
console.log(checkMultiple(22,33)) // false
console.log(checkMultiple(8,21))  // true
console.log(checkMultiple(10,25)) // false
console.log(checkMultiple(7,11))  // false
console.log(checkMultiple(13,22)) // true