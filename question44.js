// Write a JavaScript program to check from three given integers that whether a
// number is greater than or equal to 20 and less than one of the others.


function checkNum(a, b, c) {
    return (a >= 20 && (a < b || a < c)) ||
        (b >= 20 && (b < a || b < c)) ||
        (c >= 20 && (c < b || c < a))
}

console.log(checkNum(20, 25, 30)) // true
console.log(checkNum(21, 19, 25)) // true
console.log(checkNum(30, 10, 5)) // false
console.log(checkNum(30, 40, 5)) // true
console.log(checkNum(40, 35, 30)) // true
console.log(checkNum(19, 18, 17)) // false