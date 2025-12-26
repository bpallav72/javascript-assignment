// Write a JavaScript program to find the largest of three given integers.

function largestNum(a, b, c) {
    if (a >= b && a >= c) {
        console.log(`${a} is the largest number`)
    }
    else if (b >= c) {
        console.log(`${b} is the largest number`)
    }
    else {
        console.log(`${c} is the largest number`)
    }
}

largestNum(10, 20, 30)
largestNum(50, 90, 80)
largestNum(0, 45, 70)