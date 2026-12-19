# DailyMart POS

DailyMart POS is a simple, responsive Point of Sale system developed for supermarket management. The application allows users to manage customers, products, shopping carts and orders through a user-friendly interface.

## Live Demo

https://kulanishobashi.github.io/dailymart-pos/

## Features

### Customer Management
- Add new customers
- View customer details
- Search customers by ID
- Update customer information
- Delete customers

### Product Management
- Retrieve products from the DummyJSON API
- Add new products
- Search products by ID
- Update product details
- Delete products
- Manage stock quantities

### Point of Sale
- Select customers and products
- Add multiple products to the shopping cart
- Remove products from the cart
- Calculate subtotals, tax and final bill
- Validate available stock
- Place orders and update product stock

### Order Management
- View order history
- Search orders by ID
- Update the customer associated with an order
- Delete orders

## Technologies Used

- HTML5
- CSS3
- JavaScript (ES6)
- JSON
- Fetch API
- Local Storage
- Font Awesome
- Git and GitHub
- GitHub Pages

## API Integration

The application uses the DummyJSON API to retrieve grocery product information, including product IDs, names, prices, images and stock quantities.

API endpoint:

https://dummyjson.com/products/category/groceries

No API key is required.

## Project Structure

```text
dailymart-pos/
├── index.html
├── customer.html
├── product.html
├── placeOrder.html
├── orders.html
├── css/
│   └── style.css
├── js/
│   ├── customer.js
│   ├── product.js
│   ├── placeOrder.js
│   └── orders.js
└── README.md
```

## Getting Started

1. Clone the repository.

```bash
git clone https://github.com/KulaniShobashi/dailymart-pos.git
```

2. Open the project folder in Visual Studio Code.
3. Open `index.html` using Live Server.
4. Start using the application.

## Data Storage

The application uses browser Local Storage to store customer, product and order information. Data remains available after refreshing the page but is specific to the browser and website origin.

Product changes are stored locally and do not modify the original DummyJSON API data.

## Responsive Design

The application supports desktop, tablet and mobile screen sizes using CSS Flexbox, CSS Grid and media queries.

## Limitations

- The application does not use a backend or external database.
- Data is not shared between different browsers or devices.
- A fixed 10% tax rate is used for demonstration purposes.
- Internet access is required to retrieve initial API products and external icons.

## Deployment

The application is hosted using GitHub Pages.

## Author

**Kulani Tennakoon**

Developed as an academic coursework project.

## GitHub Repository

https://github.com/KulaniShobashi/dailymart-pos
