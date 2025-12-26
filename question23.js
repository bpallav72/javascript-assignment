// Write a JavaScript program to create a new string from a given string
// changing the position of first and last characters. The string length must be
// greater than or equal to 1.

function swapFirstLast(str) {
    if (str.length <= 1) {
        return str;
    }
    let firstChar = str.charAt(0)
    let lastChar = str.charAt(str.length - 1)
    let middleChar = str.substring(1, str.length - 1)
    return lastChar + middleChar + firstChar;
}

console.log(swapFirstLast("Hello"))
console.log(swapFirstLast("Goodbye"))
console.log(swapFirstLast("Welcome"))