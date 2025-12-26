// Write a JavaScript program to check whether three given numbers are
// increasing in strict mode or in soft mode.
// Note: Strict mode -> 10, 15, 31 : Soft mode -> 24, 22, 31 or 22, 22, 31

//  question based soft mode

function checkInc(a, b, c, mode) {
    if (mode === "strict")
        return a < b && b < c
    else if (mode === "soft")
        return c >= a && c >= b
}

console.log(checkInc(10, 15, 31, "strict"))
console.log(checkInc(10, 32, 31, "strict"))
console.log(checkInc(24, 22, 31, "soft"))
console.log(checkInc(22, 22, 31, "soft"))
console.log(checkInc(29, 32, 31, "soft"))



// standard soft mode

// function checkInc(a, b, c, mode) {
//     if (mode === "strict")
//         return a < b && b < c
//     else if (mode === "soft")
//         return a <= b && b <= c
// }

// console.log(checkInc(10, 15, 31, "strict"))
// console.log(checkInc(24, 22, 31, "soft"))
// console.log(checkInc(22, 22, 31, "soft"))


