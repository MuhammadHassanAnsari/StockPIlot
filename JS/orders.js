let tableBody = document.getElementById("orders-table-body");


let dummyArray = [
    {
        productId: "P221",
        name: "Hassan Ansari",
        product: "Wire",
        quantity: 2,
        total: 1000,
        status: "Pending",
        action : "Edit Delete"
    },

    {
        productId: "P241",
        name: "Rafay Qazi",
        product: "Laptop",
        quantity: 1,
        total: 90000,
        status: "Pending",
        action : "Edit Delete"

    },


    {
        productId: "P271",
        name: "Ayan Ahmed",
        product: "Bag",
        quantity: 5,
        total: 3500,
        status: "Pending",
        action : "Edit Delete"

    }

]
localStorage.setItem("orderItem", JSON.stringify(dummyArray));


let b = localStorage.getItem("orderItem");
let a = JSON.parse(b);
// console.log(a);

a.forEach(items => {
    // console.log(items);

    let createTr = document.createElement("tr");
    let pcreateTd = document.createElement("td");
    let ncreateTd = document.createElement("td");
    let pocreateTd = document.createElement("td");
    let qcreateTd = document.createElement("td");
    let tcreateTd = document.createElement("td");
    let screateTd = document.createElement("td");
    let acreateTd = document.createElement("td");

    pcreateTd.textContent = items.productId;
    ncreateTd.textContent = items.name;
    pocreateTd.textContent = items.product;
    qcreateTd.textContent = items.quantity;
    tcreateTd.textContent = items.total;
    screateTd.textContent = items.status;
    acreateTd.textContent = items.action;

    createTr.append(pcreateTd, ncreateTd, pocreateTd, qcreateTd, tcreateTd, screateTd, acreateTd)
    tableBody.appendChild(createTr);
    console.log(tableBody);
    





});
