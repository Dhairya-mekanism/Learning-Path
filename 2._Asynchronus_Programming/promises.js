const p1 = new Promise((resolve, reject) => {
    setTimeout(()=> resolve("P1 success"), 3000);
});
const p2 = new Promise((resolve, reject) => {
    setTimeout(()=> reject("P2 Fail"), 5000);
});
const p3 = new Promise((resolve, reject) => {
    setTimeout(()=> resolve("P3 success"), 2000);
});

// Promise.all([p1,p2,p3])
//     .then(res => {
//         console.log(res);
//     })
//     .catch((err) => {
//         console.log(err);
//     })

// Promise.allSettled([p1,p2,p3])
//     .then(res => {
//         console.log(res);
//     })
//     .catch((err) => {
//         console.log(err);
//     })

// Promise.race([p1,p2,p3])
//     .then(res => {
//         console.log(res);
//     })
//     .catch((err) => {
//         console.log(err);
//     })

Promise.any([p1,p2,p3])
    .then(res => {
        console.log(res);
    })
    .catch((err) => {
        console.log(err);
    })