# ENGINE — E-Commerce Website

## Overview

ENGINE is a client-side e-commerce website developed as part of **Web Technologies Lab Assignment 3** at COMSATS University Islamabad, Lahore Campus.

The project is based on the same reference website used in Assignment 2. It extends the website with JavaScript functionality, dynamic product loading, shopping cart management, and checkout form validation.

## Features

### 1. Dynamic Product Loading

- Product information is stored in `products.json`.
- Products are loaded using the JavaScript Fetch API.
- Product cards are dynamically generated on the homepage.

### 2. Shopping Cart

- Add products to the cart from the homepage and product details page.
- Display the cart item count in the navigation bar.
- Increase or decrease product quantities.
- Remove products from the cart.
- Calculate the total price automatically.
- Store cart data in browser `localStorage` so it remains available when navigating between pages.

### 3. Product Details

- Display individual product information dynamically.
- Load the selected product using its ID from the URL.
- Allow users to select quantities and add products to the cart.

### 4. Checkout Form

- Collect customer name, email, phone number, and address.
- Validate form inputs using JavaScript and regular expressions.
- Display validation errors for invalid inputs.
- Clear the cart after successful checkout.

### 5. Website Navigation and Layout

- Responsive navigation using Bootstrap.
- Consistent navigation and footer across pages.
- Separate navbar appearance for the homepage and inner pages.

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Bootstrap 5
- JSON
- Fetch API
- Browser localStorage

## Project Structure

```text
ENGINE-Ecommerce/
│
├── index.html
├── product.html
├── cart.html
│
├── style.css
│
├── script.js
├── product.js
├── cart.js
├── checkout.js
│
├── products.json
│
└── README.md
```

## How to Run

1. Download or clone the project repository.
2. Open the project folder in Visual Studio Code.
3. Run the website using the **Live Server** extension.
4. Open `index.html` in the browser through the local server.
5. Browse products, add items to the cart, and test the checkout functionality.

**Note:** Run the project through a local development server so that the Fetch API can load `products.json` correctly.

## Reference Website

The project uses the same ENGINE website as the reference for Assignment 2.

## Academic Information

- **University:** COMSATS University Islamabad, Lahore Campus
- **Course:** Web Technologies
- **Assignment:** Lab Assignment 3
- **Project:** ENGINE E-Commerce Website
