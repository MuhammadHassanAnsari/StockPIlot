let totalItem = document.getElementById("inventory-total");
let instockItem = document.getElementById("inventory-in-stock");
let lowstockItem = document.getElementById("inventory-low-stock");
let outstockItem = document.getElementById("inventory-out-stock");
let instockDistribution = document.getElementById("distribution-in");
let lowstockDistribution = document.getElementById("distribution-low");
let outstockDistribution = document.getElementById("distribution-out");
let greenprogFill = document.querySelector(".progress-fill");
let yellowprogFill = document.querySelector(".yellow-fill");
let redprogFill = document.querySelector(".red-fill");
let tableBody = document.getElementById("inventory-table-body");
let searchBar = document.getElementById("inventory-search");
let nextBtn = document.getElementById("inventory-next");
let prevBtn = document.getElementById("inventory-previous");
let category = document.getElementById("inventory-category");
let statusSection = document.getElementById("inventory-status");
let showPage = document.getElementById("inventory-page-item");
let addStockBtn = document.querySelector(".inventory-action-btn");
let nameInput = document.getElementById("product-name");
let idInput = document.getElementById("product-id");
let priceInput = document.getElementById("product-price");
let quanInput = document.getElementById("product-quantity");
let suppInput = document.getElementById("product-supplier");
let categorysec = document.getElementById("product-category");
let inventoryForm = document.getElementById("inventory-product-form");
let addStockLink = document.querySelector(".inventory-action-btn");
let movementList = document.querySelector(".movement-list");
let lowStockAlert = document.getElementById("low-stock-alerts");



fetch('../data.csv')
    .then(function (response) {
        if (response.ok === true) {
            return response.text();

        }
    })

    .then(function (data) {
        // console.log(data);

        let cleanArray = data.trim().split("\n");
        // console.log(cleanArray);

        let arrayModification = cleanArray.map((array) => {
            let splitArr = array.split(",");
            return splitArr;
        }
        )
        // console.log(arrayModification);

        let header = arrayModification.shift();
        let newheader = header;

        // console.log(newheader);

        let headerSpaceremove = newheader.map((removeSpace) => {
            return removeSpace.trim();
        })

        // console.log(headerSpaceremove);


        let object_Array = arrayModification.map((obj) => {
            return obj.map((item, itemIndex) => {
                let arrObj = [headerSpaceremove[itemIndex], item];
                return arrObj
            })
        })

        // console.log(object_Array);

        let final_Object_result = object_Array.map((value) => {
            let object = Object.fromEntries(value);
            object.price = Number(object.price);
            object.quantity = Number(object.quantity);

            return object;

        })

        let resultStorage = localStorage.getItem("product");
        let convert = JSON.parse(resultStorage);

        if (convert != null) {
            final_Object_result = convert;
        }

        // console.log(final_Object_result);

        let lengthofProduct = final_Object_result.length;
        // console.log(lengthofProduct);

        totalItem.textContent = lengthofProduct;

        let inStockItem = final_Object_result.filter(product => product.quantity > 5);
        let totalinStock = inStockItem.length;

        instockItem.textContent = totalinStock;

        let lowstockItemCount = final_Object_result.filter(low => low.quantity <= 5 && low.quantity >= 1);
        let totallowStock = lowstockItemCount.length;
        lowstockItem.textContent = totallowStock;

        let outstockCount = final_Object_result.filter(out => out.quantity === 0);
        let totaloutStock = outstockCount.length;
        outstockItem.textContent = totaloutStock;

        instockDistribution.textContent = totalinStock;
        lowstockDistribution.textContent = totallowStock;
        outstockDistribution.textContent = totaloutStock;

        let greenFillBar = (totalinStock / lengthofProduct) * 100;
        greenprogFill.style.width = `${greenFillBar}%`;


        let yellowFillBar = (totallowStock / lengthofProduct) * 100;
        yellowprogFill.style.width = `${yellowFillBar}%`;

        let redFillBar = (totaloutStock / lengthofProduct) * 100;
        redprogFill.style.width = `${redFillBar}%`;


        let slice_result = final_Object_result.slice(0, 4);

        let filteredProduct;

        function showProduct(product) {
            tableBody.innerHTML = "";
            product.map((productlist) => {
                let tr = document.createElement("tr");
                let td = document.createElement("td");
                let ntd = document.createElement("td");
                let ctd = document.createElement("td");
                let ptd = document.createElement("td");
                let qtd = document.createElement("td");
                let std = document.createElement("td");
                let statd = document.createElement("td");
                let actiontd = document.createElement("td");
                actiontd.classList.add("action");

                tr.appendChild(td);
                tr.appendChild(ntd);
                tr.appendChild(ctd);
                tr.appendChild(ptd);
                tr.appendChild(qtd);
                tr.appendChild(std);
                tr.appendChild(statd);
                tr.appendChild(actiontd);




                editBtn = document.createElement("button")
                editBtn.innerHTML = `<i class="fa-solid fa-pen-to-square"></i>`;
                editBtn.style.border = "0";
                editBtn.style.backgroundColor = "white";
                actiontd.appendChild(editBtn);

                deleteBtn = document.createElement("button")
                deleteBtn.innerHTML = '<i class="fa-solid fa-trash" style="color: rgb(255, 0, 0);"></i>';
                deleteBtn.style.backgroundColor = "white";
                deleteBtn.style.border = "0";
                deleteBtn.classList.add("delete-btn");
                actiontd.appendChild(deleteBtn);

                td.textContent = productlist.product_id;
                ntd.textContent = productlist.name;
                ctd.textContent = productlist.category;
                ptd.textContent = productlist.price;
                std.textContent = productlist.supplier;
                qtd.textContent = productlist.quantity;
                // actiontd.textContent = 

                tableBody.appendChild(tr);



                if (productlist.quantity === 0) {
                    statd.innerText = "Out of Stock";
                    statd.classList.add("outstock-status")
                } else if (productlist.quantity <= 5) {
                    statd.innerText = "Low Stock";
                    statd.classList.add("lowstock-status")

                } else {
                    statd.innerText = "In Stock"
                    statd.classList.add("instock-status")

                }


            })
        }

        showProduct(slice_result);


        tableBody.addEventListener("click", (e) => {

            let clickBtn = e.target.closest(".delete-btn");
            if (clickBtn && clickBtn.classList.contains("delete-btn")) {
                let clickRow = clickBtn.closest("tr");
                let productID = clickRow.querySelector("td").textContent;
                // console.log(productID);

                let a = final_Object_result.filter(product => product.product_id !== productID)
                final_Object_result = a;

                localStorage.setItem("product", JSON.stringify(final_Object_result));

                lengthofProduct = final_Object_result.length;

                calculatePage = Math.ceil(lengthofProduct / itemperPage);
                if (currentPage > calculatePage) {
                    currentPage = calculatePage;
                }

                if (currentPage < 1) {
                    currentPage = 1;
                }

                showPage.textContent = lengthofProduct;

                let startIndex = (currentPage - 1) * itemperPage;
                let endIndex = startIndex + itemperPage;
                let newpageContent = final_Object_result.slice(startIndex, endIndex);
                showProduct(newpageContent)
            }

        })

        searchBar.addEventListener("input", () => {
            let inputValue = searchBar.value;
            let upper_Case = inputValue.toLowerCase();
            // console.log(lower_Case);

            let filteredProduct = final_Object_result.filter((product) => {
                let lower_Case = product.name.toLowerCase();
                let i = lower_Case.includes(upper_Case);
                return i;
            })

            showProduct(filteredProduct.slice(0, 4));

            console.log(filteredProduct);


        })

        let currentPage = 1;
        let itemperPage = 4;

        let calculatePage = Math.ceil(lengthofProduct / itemperPage);

        nextBtn.addEventListener("click", () => {
            if (currentPage < calculatePage) {
                currentPage++;

                let startIndex = (currentPage - 1) * itemperPage;
                let endIndex = startIndex + itemperPage;
                let newpageContent = final_Object_result.slice(startIndex, endIndex);
                showProduct(newpageContent)
            }
        })

        prevBtn.addEventListener("click", () => {
            if (currentPage > 1) {
                currentPage--;


                let startIndex = (currentPage - 1) * itemperPage;
                let endIndex = startIndex + itemperPage;
                let newpageContent = final_Object_result.slice(startIndex, endIndex);
                showProduct(newpageContent)


            }
        })

        category.addEventListener("change", () => {
            let category_Value = category.value;
            let c;

            if (category_Value === "all") {
                c = final_Object_result;
            } else {
                c = final_Object_result.filter((product) => {
                    return product.category.toLowerCase() == category_Value;
                })
            }

            currentPage = 1;
            showProduct(c);

        })

        statusSection.addEventListener("change", () => {
            let status_value = statusSection.value.trim();
            let s;

            if (status_value === "all") {
                s = final_Object_result;
            } else {
                s = final_Object_result.filter((stock) => {
                    if (status_value === "In Stock") {
                        return stock.quantity > 5;
                    } else if (status_value === "Low Stock") {
                        return stock.quantity >= 1 && stock.quantity <= 5;
                    } else if (status_value === "Out of Stock") {
                        return stock.quantity === 0;
                    }
                })
            }

            currentPage = 1;
            showProduct(s);

        })

        showPage.textContent = lengthofProduct;


        inventoryForm.addEventListener("submit", (event) => {
            event.preventDefault();
            let product_id = idInput.value.toLowerCase();
            let name = nameInput.value.toLowerCase();
            let category = categorysec.value.toLowerCase();
            let price = priceInput.value;
            let quantity = quanInput.value;
            let supplier = suppInput.value.toLowerCase();

            console.log(product_id, name, category, price, quantity, supplier);
            let form_value = {

                product_id: idInput.value,
                name: nameInput.value,
                category: categorysec.value,
                price: Number(priceInput.value),
                quantity: Number(quanInput.value),
                supplier: suppInput.value

            }

            final_Object_result.push(form_value);
            calculatePage = Math.ceil(final_Object_result.length / itemperPage);
            currentPage = calculatePage;


            localStorage.setItem("product", JSON.stringify(final_Object_result));

            let startIndex = (currentPage - 1) * itemperPage;
            let endIndex = startIndex + itemperPage;
            let newpageContent = final_Object_result.slice(startIndex, endIndex);

            showProduct(newpageContent);

            inventoryForm.reset();
        })



    })