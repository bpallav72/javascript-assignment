// Write a JavaScript program to reverse a given string.

function reverseString(str){
    let reversed = str.split("").reverse().join("")
    return reversed
}

console.log(reverseString("Javascript"))
console.log(reverseString("Javascript is a programming language"))


let str = "JavaScript is fun to learn"
let reverse= ""
for(let i=str.length-1; i>=0; i--){
    reverse = reverse + str[i]
}
console.log(reverse)