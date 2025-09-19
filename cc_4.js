let products = [
    {
        name: "Shaken Espresso",
        category: "beverage",
        price: 5.00,
        inventory: 50
    },
    {
        name: "Pumpkin Spiced Latte",
        category: "beverage",
        price: 6.00,
        inventory: 50
    },
    {
        name: "Almond Croissant",
        category: "bakery",
        price: 4.00,
        inventory: 15
    },
    {
        name: "Blueberry Muffin",
        category: "bakery",
        price: 4.00,
        inventory: 15
    },
    {
        name:"Coffee Beans",
        category: "merchandise",
        price: 10.00,
        inventory: 20
    }
];




for (let product of products) {
    switch (product.category) {
        case "beverage":
            product.price 
            
            break;
    
        default:
            break;
    }
}
    
for (let product of products) {
    let discount = 0;

    switch (product.category) {
        case "beverage":
            discount = 0.20
            break;
        case "bakery":
            discount = 0.15
            break;
        case "merchandise":
            discount = .10
            break;
    
        default:
            discount=0
    }

product.price = product.price.toFixed(2);
let promoPrice = product.price - (product.price * discount);

product.promoPrice = promoPrice.toFixed(2)
};

console.log(products);

