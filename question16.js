// Write a JavaScript program to compute the sum of the two given integers. If
// the two values are same, then returns triple their sum.

function computeSum(a, b) {
    if (a === b) {
        return (a + b) * 3
    }
    else {
        return a + b
    }
}
console.log(computeSum(10, 20))
console.log(computeSum(10, 10))
console.log(computeSum(20, 25))
console.log(computeSum(25, 25))