// Write a JavaScript program to compute the absolute difference between aspecified number and 19. 
// Returns triple their absolute difference if the specified number is greater than 19.

let difference = (num)=>{
    let diff = Math.abs(num -19)
    return num>19 ? diff*3 : diff;
}

console.log(difference(10))
console.log(difference(25))
console.log(difference(18))
console.log(difference(21))