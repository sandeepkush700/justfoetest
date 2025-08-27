const p1 = {
    fname: "piyush",
    lname: "garg",
    grtfuname() {
        return `${this.fname}`
    }
}

let p2 = {
    fname: "object 2",
    __proto__: p1
}
console.log(p2)