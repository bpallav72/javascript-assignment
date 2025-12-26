// Write a JavaScript program to check three given numbers, if the three
// numbers are same return 30 otherwise return 20 and if two numbers are same
// return 40.

function checkNum(a, b, c){
    if(a===b && b===c)
        return 30
    else if((a===b || a===c) || (b===c) )
        return 40
    else
        return 20
}

console.log(checkNum(10,10,10))
console.log(checkNum(20,20,10))
console.log(checkNum(30,40,40))
console.log(checkNum(11,13,15))