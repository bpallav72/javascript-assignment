// Write a JavaScript program to rotate the string 'w3resource' in right direction
// by periodically removing one letter from the end of the string and attaching it to
// the front.


let str = 'w3resource'
let i = 0

let timer = setInterval(() => {
    str = str.charAt(str.length - 1) + str.substring(0, str.length - 1)
    console.log(str)
    i++;
    if (i === str.length) {
        clearInterval(timer)
    }
}, 500)


// for( let i =0; i<str.length; i++){
//     str = str.charAt(str.length - 1) + str.substring(0, str.length - 1)
//     console.log(str)
// }