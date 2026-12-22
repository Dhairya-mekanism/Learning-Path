const cart = ["shoes", "pants", "kurta"];

const promise = createOrder(cart);
// console.log(promise)
promise.then(function(orderID){
    console.log(orderID)
    // proceedToPayment(orderId);
})
.catch(function(err){
    console.log(err.message)
})

function createOrder(cart) {
    const pr = new Promise(function(resolve,reject){
        //createOrder
        //validateCart
        //orderId
        if(!validateCart(cart)){
            const err = new Error("Cart is not valid.")
            reject(err)
        }
        // logic for createOrder
        const orderId = "12345";
        if(orderId){
            setTimeout(function(){
                resolve(orderId);
            },5000)
            
        }
    });
    return pr;
}

function validateCart(cart){
    return false;
}
