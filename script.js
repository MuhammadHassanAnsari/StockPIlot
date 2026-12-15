let totalProduct = document.querySelector(".totalProduct");
let stockValue = document.querySelector(".stockValue");
let lowStock = document.querySelector(".lowStock");
let outStock = document.querySelector(".outStock");
let stock = document.querySelector(".low-stock");
let ostock = document.querySelector(".outstock");
let istock = document.querySelector(".in-stock");




fetch('data.csv')
    .then(function (response) {
        if (response.ok == true) {
            return response.text();
        }
    })


    .then(function (data) {
        // console.log(data);

        let modified_Array = data.trim().split("\n");
        // console.log(modified_Array);

        let main_modified_Array = modified_Array.map((modified_Array_2) => {
            let array = modified_Array_2.split(',');
            return array;

        });

        // console.log(main_modified_Array);


        let header = main_modified_Array.shift();
        // console.log(header);

        let return_pair_obj = main_modified_Array.map((main) => {
            return main.map((items, items_index) => {

                let array_of_Obj = [header[items_index], items];

                return array_of_Obj;

            })

        })

        // console.log(return_pair_obj);

        let final_result = return_pair_obj.map((value) => {
            let object = Object.fromEntries(value);
            let convert_to_Number = Number(object.price);
            let convert_to_quantity = Number(object.quantity);

            object.price = Number(object.price);
            object.quantity = Number(object.quantity);


            // console.log(object);
            return object;

        })

        console.log(final_result);

        let totalCount = final_result.reduce((total, product) => {
            let stock_Value = product.price * product.quantity;
            let final = stock_Value += total;
            return final;

        }, 0);

        console.log(totalCount);




        function calculateStockValuee() {
            let low_stock_Value = final_result.filter((low) => {
                let a = low.quantity >= 1 && low.quantity <= 5;
                return a;
            })

            // console.log(low_stock_Value.length);

            let out_of_Stock = final_result.filter((quantity) => {
                let zero_Stock = quantity.quantity == 0;
                return zero_Stock;
            })

            // console.log(out_of_Stock.length);

            let totalProduct = final_result.length;


            let lowStockCount = low_stock_Value.length;
            let outOfStockCount = out_of_Stock.length;

            let in_Stock_new = final_result.filter((product) => {
                return product.quantity > 5;
            })

            let iStockCount = in_Stock_new.length;

            // console.log(in_Stock_new.length);

            return {
                totalProduct,
                lowStockCount,
                outOfStockCount,
                iStockCount
            };

        }

        let stock_stats = calculateStockValuee();
        console.log(stock_stats);

        const ctx = document.getElementById('myChart');

        new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['In Stock', 'Low Stock', 'Out of Stock'],
                datasets: [{
                    label: '# of Votes',
                    data: [stock_stats.iStockCount, stock_stats.lowStockCount, stock_stats.outOfStockCount],
                    borderWidth: 1,
                    backgroundColor: ['#22C55E', '#EAB308', '#EF4444'] 
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                }
            }

        });



        totalProduct.textContent = stock_stats.totalProduct;
        stockValue.textContent = "Rs " + totalCount.toLocaleString("en-PK");
        lowStock.textContent = stock_stats.lowStockCount;
        outStock.textContent = stock_stats.outOfStockCount;

        stock.textContent = stock_stats.lowStockCount;
        ostock.textContent = stock_stats.outOfStockCount;
        istock.textContent = stock_stats.iStockCount;





    })


