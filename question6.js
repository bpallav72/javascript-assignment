// Write a JavaScript program to determine whether a given year is a leap year in
// the Gregorian calendar.

let year = 1900

if ((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)) {
    console.log(`${year} is a leap year`)
}
else {
    console.log(`${year} is not a leap year`)
}

// for (let yr = 2000; yr <= 2025; yr++) {
//     if ((yr % 4 === 0 && yr % 100 !== 0) || (yr % 400 === 0)) {
//         console.log(`${yr} is a leap year`)
//     }
//     else {
//         console.log(`${yr} is not a leap year`)
//     }
// }