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

        // console.log(final_Object_result);

        let lengthofProduct = final_Object_result.length;
        // console.log(lengthofProduct);

        totalItem.textContent = lengthofProduct;

        let inStockItem = final_Object_result.filter(product => product.quantity < 5);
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


        let yellowFillBar = (totaloutStock / lengthofProduct) * 100;
        yellowprogFill.style.width = `${yellowFillBar}%`;

        let redFillBar = (totallowStock / lengthofProduct) * 100;
        redprogFill.style.width = `${redFillBar}%`;





    })