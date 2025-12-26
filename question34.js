// Write a JavaScript program to find the larger number from the two given positive integers, 
// the two numbers are in the range 40..60 inclusive.

function largerRange(a,b){
    if((a>=40 && a<=60) && (b>=40 && b<=60)){
        if(a>b){
            return `${a} is larger`
        }
        else if(b>a)
            return `${b} is larger`
        else
            return "Both are Equal"
    }
    else{
        return "Both Numbers are not in the range 40 to 60"
    }
}
console.log(largerRange(30,50))
console.log(largerRange(48,55))
console.log(largerRange(78,75))
console.log(largerRange(48,65))
console.log(largerRange(60,40))
console.log(largerRange(50,50))