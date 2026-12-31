let tableBody = document.getElementById("orders-table-body");
let cancelOrderbtn = document.getElementById("cancel-edit-btn")
let saveOrderbtn = document.getElementById("save-order-btn")
let orderForm = document.getElementById("order-form");

let dummyArray = [
    {
        productId: "P221",
        name: "Hassan Ansari",
        product: "Wire",
        quantity: 2,
        total: 1000,
        status: "Pending",
    },

    {
        productId: "P241",
        name: "Rafay Qazi",
        product: "Laptop",
        quantity: 1,
        total: 90000,
        status: "Pending",

    },


    {
        productId: "P271",
        name: "Ayan Ahmed",
        product: "Bag",
        quantity: 5,
        total: 3500,
        status: "Pending",

    }

]
if (localStorage.getItem("orderItem") === null) {
    localStorage.setItem("orderItem", JSON.stringify(dummyArray));
}
// localStorage.setItem("orderItem", JSON.stringify(dummyArray));


let b = localStorage.getItem("orderItem");
let a = JSON.parse(b);
// console.log(a);

function renderOrder(a) {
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
        let editBtn = document.createElement("button");
        editBtn.classList.add("edit-btn");
        editBtn.textContent = "Edit";

        let deleteBtn = document.createElement("button");
        deleteBtn.classList.add("delete-btn");
        deleteBtn.textContent = "Delete";

        pcreateTd.textContent = items.productId;
        ncreateTd.textContent = items.name;
        pocreateTd.textContent = items.product;
        qcreateTd.textContent = items.quantity;
        tcreateTd.textContent = items.total;
        screateTd.textContent = items.status;

        acreateTd.append(deleteBtn, editBtn)

        createTr.append(pcreateTd, ncreateTd, pocreateTd, qcreateTd, tcreateTd, screateTd, acreateTd)
        tableBody.appendChild(createTr);
        console.log(tableBody);
    });
}

renderOrder(a);


orderForm.addEventListener("submit", (event) => {
    event.preventDefault();
    let names = document.getElementById("customer-name").value;
    let product = document.getElementById("order-product").value;
    let quantity = document.getElementById("order-quantity").value;
    let status = document.getElementById("order-status").value;

    let form_value = {
        productId: "P402",
        name: names,
        product: product,
        quantity: Number(quantity),
        status: status,
        total: 0
    }

    a.push(form_value);

    localStorage.setItem("orderItem", JSON.stringify(a))
    renderOrder(a);
    tableBody.innerHTML= "";
})


tableBody.addEventListener("click", (e) => {
    let click = e.target.closest(".delete-btn");
    let edit = e.target.closest(".edit-btn");

    if (click && click.classList.contains("delete-btn")) {

        let clickRow = click.closest("tr");
        let productID = clickRow.querySelector("td").textContent;
        // console.log(productID);


        let finalArray = a.filter(items => items.productId != productID)
        // console.log(finalArray);
        // finalArray = data;

        tableBody.innerHTML = "";
        renderOrder(finalArray);
        localStorage.setItem("orderItem", JSON.stringify(finalArray));
        a = finalArray;

    }

    if (edit && edit.classList.contains("edit-btn")) {

        cancelOrderbtn.style.display = "block";
        saveOrderbtn.textContent = "Update Order";

        let editRow = edit.closest("tr");
        let editID = editRow.querySelector("td").textContent;
        // console.log(editID);

        let b = a.find(item => item.productId == editID)
        document.getElementById("customer-name").value = b.name;
        document.getElementById("order-product").value = b.product;
        document.getElementById("order-quantity").value = b.quantity;
        document.getElementById("order-status").value = b.status;




    }
})

cancelOrderbtn.addEventListener("click", () => {
    saveOrderbtn.textContent = "Add Order";

    document.getElementById("customer-name").value = "";
    document.getElementById("order-product").value = "";
    document.getElementById("order-quantity").value = "";
    document.getElementById("order-status").value = "";
})


