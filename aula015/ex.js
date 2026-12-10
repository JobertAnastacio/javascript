let num = [4,6,7]
num[3] = 5
num.sort()

// for(let c = 0;c < num.length;c++){
//     console.log(num[c])
// }

// maneira simplificada
for(let pos in num){
    console.log(num[pos])
}