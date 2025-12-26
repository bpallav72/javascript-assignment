// Write a JavaScript program to compute the sum of the two given integers, If
// the sum is in the range 50..80 return 65 other wise return 80.

const computeSum = (a, b) => {
    let sum = a + b
    return sum >= 50 && sum <= 80 ? 65 : 80
}
console.log(computeSum(30, 20))
console.log(computeSum(65, 75))
console.log(computeSum(50, 30))