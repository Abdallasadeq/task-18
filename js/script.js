var products = ["item 1", "item 2", "item 3"];
var prices = [100, 200, 300];

// read 
function read(){
    console.clear();
    products.forEach(function(product, index){
        console.log ((index + 1) + " => " + "Product Name: " + product + " Product Price: " + prices[index])
    }); 
}

// add
function add(){
    var productName = prompt("Enter Product Name:");
    var productPrice = +prompt("Enter Product Price:");
    products.push(productName);
    prices.push(productPrice);
    read();
}

// delete 
function deleteProduct(){
    var productNumber = prompt("Enter Product Number To Delete:");
    if (productNumber >= 1 && productNumber <= products.length) {
        products.splice(productNumber - 1, 1);
        prices.splice(productNumber - 1, 1);

        read();
    } else {
        console.log("Invalid Product Number");
    }
}

// update 
function updateProduct() {
    var productNumber = prompt("Enter Product Number To Update:");
    if (productNumber >= 1 && productNumber <= products.length) {
        var choice = prompt("Choose What do you want to update?\n\n1- Product Name\n2- Product Price\n3- Both");

        if (choice == 1) {
            var newProductName = prompt("Enter New Product Name:");
            products.splice(productNumber - 1, 1, newProductName);
        }

        else if (choice == 2) {
            var newProductPrice = +prompt("Enter New Product Price:");
            prices.splice(productNumber - 1, 1, newProductPrice);
        }

        else if (choice == 3) {
            var newProductName = prompt("Enter New Product Name:");
            var newProductPrice = +prompt("Enter New Product Price:");

            products.splice(productNumber - 1, 1, newProductName);
            prices.splice(productNumber - 1, 1, newProductPrice);
        }

        else {
            console.log("Invalid Choice");
        }

        read();
        }
    else {
        console.log("Invalid Product Number");
    }

}

