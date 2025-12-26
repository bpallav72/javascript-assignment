// Write a JavaScript program to check whether two numbers are in range 40..60 or in the range 70..100 inclusive.

function checkRange(a, b) {

    return ((a >= 40 && a <= 60) && (b >= 40 && b <= 60) || (a >= 70 && a <= 100) && (b >= 70 && b <= 100))

}

console.log(checkRange(10, 20))
console.log(checkRange(90, 80))
console.log(checkRange(50, 55))
console.log(checkRange(120, 99))