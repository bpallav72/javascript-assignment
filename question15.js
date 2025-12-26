// Write a JavaScript program to get the difference between a given number
// and 13, if the number is greater than 13 return double the absolute difference.

function difference(num) {
    if (num > 13) {
        return (num - 13) * 2
    }
    else
        return 13 - num
}

console.log(difference(10))
console.log(difference(20))
console.log(difference(8))
console.log(difference(18))