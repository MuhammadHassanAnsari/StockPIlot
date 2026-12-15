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
        // console.log(header);

        let convert_Object = main_modified_Array.map((main) =>{
            return main.map((item, itemindex) =>{
                let arr_of_obj = {[header[itemindex], item]};
                return arr_of_obj;
                
            })
        })
        
        console.log(convert_Object);
        
        






    })
