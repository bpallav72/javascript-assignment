// Write a JavaScript program to check whether three given integer values are
// in the range 50..99 (inclusive). Return true if one or more of them are in the said
// range.


function checkRange(a, b, c) {
    return ((a >= 50 && a <= 99) || (b >= 50 && b <= 99) || (c >= 50 && c <= 99))
}

console.log(checkRange(55, 65, 85))
console.log(checkRange(35, 65, 85))
console.log(checkRange(25, 43, 85))
console.log(checkRange(23, 33, 42))
console.log(checkRange(155, 65, 185))