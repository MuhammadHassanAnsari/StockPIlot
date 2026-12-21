let tableBody = document.getElementById("product-table-body");
let searchProduct = document.getElementById("search-product");
let pageInfo = document.getElementById("page-item");
let totalProduct = document.getElementById("total-products");
let inStockProduct = document.getElementById("in-stock");
let lowStock = document.getElementById('low-stock');
let outStock = document.getElementById("out-stock");
let nextBtn = document.getElementById("next-btn");
let prevBtn = document.getElementById("previous-btn");
let category = document.getElementById("category-filter");
let statusFilter = document.getElementById("status-filter");
let addProduct = document.querySelector(".save-product-btn");
let nameInput = document.getElementById("product-name");
let idInput = document.getElementById("product-id");
let priceInput = document.getElementById("product-price");
let quanInput = document.getElementById("product-quantity");
let suppInput = document.getElementById("product-supplier");
let categorysec = document.getElementById("product-category");
let form = document.getElementById("add-product-form");

fetch('../data.csv')
    .then(function (response) {
        if (response.ok == true) {
            return response.text();
        }
    })


    .then(function (data) {

        let modified_Array = data.trim().split("\n");
        // console.log(modified_Array);

        let main_modified_Array = modified_Array.map((modified_Array_2) => {
            let array = modified_Array_2.split(",");
            return array;
        })

        // console.log(main_modified_Array);

        let header = main_modified_Array.shift();
        let newheader = header;
        // console.log(newheader);

        let final_header = newheader.map((remove_space) => {
            return remove_space.trim();
        })
        // console.log(final_header);

        let convert_Object = main_modified_Array.map((main) => {
            return main.map((item, itemindex) => {
                let arr_of_obj = [final_header[itemindex], item];
                return arr_of_obj;

            })
        })

        // console.log(convert_Object);

        let final_Object_result = convert_Object.map((value) => {
            let object = Object.fromEntries(value);
            object.price = Number(object.price);
            object.quantity = Number(object.quantity);

            return object;

        })


        let length_of_product = final_Object_result.length;
        // console.log(length_of_product);
        totalProduct.textContent = length_of_product;
        pageInfo.textContent = length_of_product;


        let istockquantity = final_Object_result.filter(product => product.quantity < 5)
        let length_of_instock = istockquantity.length;
        inStockProduct.textContent = length_of_instock;

        let low_stock_Value = final_Object_result.filter((low) => {
            let b = low.quantity >= 1 && low.quantity <= 5;
            return b;
        })

        let lowStockCount = low_stock_Value.length;
        lowStock.textContent = lowStockCount;

        // console.log(lowStockCount);

        let out_of_Stock = final_Object_result.filter((out) => {
            let c = out.quantity === 0;
            return c;
        })

        let outOfStockCount = out_of_Stock.length;
        outStock.textContent = outOfStockCount;






        // console.log(final_Object_result);
        tableBody.innerHTML = "";

        let newpageContent = final_Object_result.slice(0, 4);

        function showProduct(product) {
            tableBody.innerHTML = "";

            product.map((product) => {


                let tr = document.createElement("tr");
                let td = document.createElement("td");
                let ntd = document.createElement("td");
                let ctd = document.createElement("td");
                let ptd = document.createElement("td");
                let qtd = document.createElement("td");
                let std = document.createElement("td");
                let stattd = document.createElement("td");


                tr.appendChild(td);
                tr.appendChild(ntd);
                tr.appendChild(ctd);
                tr.appendChild(ptd);
                tr.appendChild(qtd);
                tr.appendChild(std);
                tr.appendChild(stattd);



                td.textContent = product.product_id;
                ntd.textContent = product.name;
                ctd.textContent = product.category;
                ptd.textContent = product.price;
                qtd.textContent = product.quantity;
                std.textContent = product.supplier;



                tableBody.appendChild(tr);

                if (product.quantity === 0) {
                    stattd.innerText = "Out of Stock";
                    stattd.classList.add("status-out-stock");
                } else if (product.quantity <= 5) {
                    stattd.innerText = "Low Stock";
                    stattd.classList.add("status-low-stock");

                } else {
                    stattd.innerText = "In Stock";
                    stattd.classList.add("status-in-stock");

                }

            })
        }

        showProduct(newpageContent)


        searchProduct.addEventListener("input", () => {
            let result = searchProduct.value;
            let upper_Case = result.toLowerCase();
            // console.log(upper_Case);

            let searchResult = final_Object_result.filter((product) => {
                let a = product.name.toLowerCase();
                let i = a.includes(upper_Case);
                return i;
            })

            showProduct(searchResult);


            console.log(searchResult);
        });


        let currentPage = 1;
        let itemperPage = 4;
        let totalPages = Math.ceil(length_of_product / itemperPage);




        nextBtn.addEventListener("click", () => {
            if (currentPage < totalPages) {

                currentPage++;
                //  console.log(currentPage_inc);

                let startIndex = (currentPage - 1) * itemperPage;
                let endIndex = startIndex + itemperPage;
                let newpageContent = final_Object_result.slice(startIndex, endIndex);
                showProduct(newpageContent);
            }
        })


        //    console.log(newpageContent);

        prevBtn.addEventListener("click", () => {
            if (currentPage > 1) {
                currentPage--;
                //  console.log(currentPage_inc);

                let startIndex = (currentPage - 1) * itemperPage;
                let endIndex = startIndex + itemperPage;
                let newpageContent = final_Object_result.slice(startIndex, endIndex);
                showProduct(newpageContent);
            }
        })

        category.addEventListener("change", () => {
            let category_Value = category.value;
            let f;


            if (category_Value === "all") {
                f = final_Object_result;

            } else {
                f = final_Object_result.filter((product) => {
                    return product.category.toLowerCase() == category_Value.toLowerCase();
                })
            }


            currentPage = 1;
            showProduct(f);


        })


        statusFilter.addEventListener("change", () => {
            let status_value = statusFilter.value.trim();
            let d;

            if (status_value === "all") {
                d = final_Object_result;
            } else {
                d = final_Object_result.filter((stock) => {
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
            showProduct(d);
        })

        addProduct.addEventListener("click", (event) => {
            event.preventDefault();
            let product_id = idInput.value.toLowerCase();
            let name = nameInput.value.toLowerCase();
            let category = categorysec.value.toLowerCase();
            let price = priceInput.value.toLowerCase();
            let quantity = quanInput.value.toLowerCase();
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
            totalPages = Math.ceil(final_Object_result.length / itemperPage);
            currentPage = totalPages;


            localStorage.setItem("product", JSON.stringify(final_Object_result));

            let startIndex = (currentPage - 1) * itemperPage;
            let endIndex = startIndex + itemperPage;
            let newpageContent = final_Object_result.slice(startIndex, endIndex);

            showProduct(newpageContent);


            // showProduct(final_Object_result);
            form.reset();

            // console.log(c);
            // form_value = "";

        })


        let result = localStorage.getItem("product");
        let a = JSON.parse(result);

        if (a !== null) {
            final_Object_result = a;
        }

    })
