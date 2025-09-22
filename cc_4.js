let products = [
  {
    name: "Shaken Espresso",
    category: "Beverage",
    price: 5.0,
    inventory: 100,
  },
  {
    name: "Pumpkin Spiced Latte",
    category: "Beverage",
    price: 6.0,
    inventory: 50,
  },
  {
    name: "Almond Croissant",
    category: "Bakery",
    price: 4.0,
    inventory: 15,
  },
  {
    name: "Blueberry Muffin",
    category: "Bakery",
    price: 4.0,
    inventory: 15,
  },
  {
    name: "Coffee Beans",
    category: "Merchandise",
    price: 10.0,
    inventory: 20,
  },
];

for (let product of products) {
  let discount = 0;

  switch (product.category) {
    case "Beverage":
      discount = 0.2;
      break;
    case "Bakery":
      discount = 0.15;
      break;
    case "Merchandise":
      discount = 0.1;
      break;

    default:
      discount = 0;
  }

  let promoPrice = product.price - product.price * discount;
  product.promoPrice = promoPrice;
};

console.log(products);

let customerType = "regular";
let extraDiscount = 0;

if (customerType === "student") {
  extraDiscount = 0.05;
} else if (customerType === "senior") {
  extraDiscount = 0.07;
} else {
  extraDiscount = 0;
};

console.log(extraDiscount);

for (let i = 1; i <= 3; i++) {
  let subtotal = 0;

  for (let product of products) {
    if (product.inventory > 0) {
      subtotal += product.promoPrice;
      product.inventory--;
    }
  }

  let finalTotal = subtotal * (1 - extraDiscount);

  console.log(`Customer ${i}: $${finalTotal.toFixed(2)}`);
};

let firstProduct = products[0];

for (let key in firstProduct) {
  console.log(key + ": " + firstProduct[key]);
};

let secondProduct = products[1];

for (let [key, value] of Object.entries(secondProduct)) {
  console.log(`${key}: ${value}`);
};
