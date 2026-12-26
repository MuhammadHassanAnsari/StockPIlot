let dummyArray = [
    {
        productId: "P221",
        name: "Hassan Ansari",
        product: "Wire",
        quantity: 2,
        total: 1000,
        status: "Pending"
    },

    {
        productId: "P241",
        name: "Rafay Qazi",
        product: "Laptop",
        quantity: 1,
        total: 90000,
        status: "Ordered"
    },


    {
        productId: "P271",
        name: "Ayan Ahmed",
        product: "Bag",
        quantity: 5,
        total: 3500,
        status: "Cancelled"
    }

]
localStorage.setItem("orderItem", JSON.stringify(dummyArray));


let b = localStorage.getItem("orderItem");
let a = JSON.parse(b);
console.log(a);
