// Write a JavaScript program to check whether a given integer is within 20 of 100 or 400.

let checkRange = (num) => {
    return (Math.abs(100 - num) <= 20) || (Math.abs(400 - num) <= 20)
}

console.log(checkRange(90))
console.log(checkRange(95))
console.log(checkRange(110))
console.log("false",checkRange(200))
console.log(checkRange(380))
console.log(checkRange(385))
console.log(checkRange(415))
console.log("false",checkRange(450))
console.log("false",checkRange(850))