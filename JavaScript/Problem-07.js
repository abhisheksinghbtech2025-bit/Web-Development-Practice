/*Create a JavaScript program that simulates a simple online shopping cart.

The program should allow a customer to add products, view their cart, search for products, and calculate the final bill.

Requirements:
1. Take the number of products the customer wants to purchase.
2. Accept product names from the user.
3. Accept the price of each product.
4. Store product names and prices in separate arrays.
5. Display all products with their prices.
6. Calculate the total bill.
7. Find the most expensive product.
8. Search for a particular product by name.
9. Apply a 10% discount if the total bill exceeds ₹5,000.
10. Display the final payable amount.*/


let n = Number(prompt("How many products do you want to buy?"));

let products = [];
let prices = [];

// Taking product details
for (let i = 0; i < n; i++) {

    let name = prompt(`Enter product ${i + 1} name:`);
    let price = Number(prompt(`Enter price of ${name}:`));

    products.push(name.trim());
    prices.push(price);
}

// Display shopping cart
console.log("----- YOUR SHOPPING CART -----");

let total = 0;

for (let i = 0; i < products.length; i++) {

    console.log(products[i] + " : ₹" + prices[i]);

    total = total + prices[i];
}

console.log("Total Bill: ₹" + total);

// Find most expensive product
let maxPrice = prices[0];
let expensiveProduct = products[0];

for (let i = 1; i < prices.length; i++) {

    if (prices[i] > maxPrice) {

        maxPrice = prices[i];
        expensiveProduct = products[i];
    }
}

console.log("Most Expensive Product:", expensiveProduct);
console.log("Price: ₹" + maxPrice);

// Search for a product
let search = prompt("Enter product name to search:");

let found = false;

for (let i = 0; i < products.length; i++) {

    if (products[i].toLowerCase() === search.trim().toLowerCase()) {

        console.log("Product Found:", products[i]);
        console.log("Price: ₹" + prices[i]);

        found = true;
        break;
    }
}

if (!found) {
    console.log("Product not available in cart.");
}

// Apply discount
let discount = 0;

if (total > 5000) {

    discount = total * 0.10;
}

let finalAmount = total - discount;

console.log("Discount: ₹" + discount);
console.log("Final Payable Amount: ₹" + finalAmount);
