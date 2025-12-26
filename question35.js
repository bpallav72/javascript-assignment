// Write a program to check whether a specified character exists within the 2nd
// to 4th position in a given string.

function charRange(str, char){
    if(str.length < 4){
        return false
    }
    let substr = str.substring(1,4)
    return substr.includes(char)
}

console.log(charRange("Python", "P"))
console.log(charRange("Python", "0"))