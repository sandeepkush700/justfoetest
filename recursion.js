//find factorial

// function fact(n) {
//     if (n === 0) {
//         return "ooo"
//     } else {
//         console.log(n)
//         console.log("n=>",n,fact(n-1),n)
//         // return n * fact(n - 1)

//     }
// }
// let n = 5
// console.log(fact(n))

function fact(n) {
   

    if(n==0)
    {
        return 1
    }
    console.log(fact(n-1))
}
let n = 5
console.log(fact(n))