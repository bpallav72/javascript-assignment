// Write a JavaScript program to find a value which is nearest to 100 from two
// different given integer values.

function nearestNum(a, b) {
    let diffA = Math.abs(100 - a)
    let diffB = Math.abs(100 - b)
    if (diffA === diffB) {
        return `Both numbers are equally near to 100`
    }
    else if (diffA > diffB) {
        return `${b} is nearest to 100`
    }
    else
        return `${a} is nearest to 100`
}

console.log(nearestNum(80, 120))
console.log(nearestNum(1800, 500))
console.log(nearestNum(88, 120))
console.log(nearestNum(180, 10))