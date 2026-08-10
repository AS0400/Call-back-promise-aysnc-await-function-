function delayedGreeting(name){
    return new Promise((resolve)=>{
        setTimeout(()=>{
            resolve(" Hi " + name)
        },1000);
    });
}
async function greet() {
    let msg = await delayedGreeting("Ali");
    console.log(msg);
}
greet();