// Write a JavaScript program to check whether two given integer values are in
// the range 50..99 (inclusive). Return true if either of them are in the said range.

function CheckRange(a, b){
    return ((a>=50 && a<=99) || (b>=50 && b<=99))
}

console.log(CheckRange(40,60))
console.log(CheckRange(20,60))
console.log(CheckRange(40,35))
console.log(CheckRange(140,60))
console.log(CheckRange(40,130))
console.log(CheckRange(140,160))
console.log(CheckRange(55,55))