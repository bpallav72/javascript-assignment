// Write a JavaScript program to check whether a given number is presents in
// the range 40..10000.
// For example 40 presents in 40 and 4000

function inRange(num){
    return num>=40 && num<=10000
}

console.log(inRange(39))
console.log(inRange(139))
console.log(inRange(389))
console.log(inRange(8839))
console.log(inRange(21))
console.log(inRange(3954))
console.log(inRange(39687))