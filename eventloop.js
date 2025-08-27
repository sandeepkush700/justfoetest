console.log("strat of script ");
setTimeout(() => {
    console.log("this is from task queue ")
}, 0);

Promise.resolve().then(()=>{
    console.log("this is from microtask queue")
});
Promise.resolve().then(()=>{
    console.log("this is from microtask queue1")
});
Promise.resolve().then(()=>{
    console.log("this is from microtask queue2")
});

console.log("end of script");

// strat of script 
// end of script
// this is from microtask queue
// this is from task queue