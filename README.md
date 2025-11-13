# Web3-Online-Store-Frontend-
└── 📁src
        └── 📁components
            ├── Loader.jsx
            ├── Navbar.jsx
            ├── ProductCart.jsx
        └── 📁context
            ├── CartContext.jsx
        └── 📁pages
            ├── Cart.jsx
            ├── Checkout.jsx
            ├── Home.jsx
            ├── ProductDetails.jsx
        ├── App.jsx
        ├── index.css
        ├── main.jsx
    ├── .env
    ├── .gitignore
    ├── eslint.config.js
    ├── index.html
    ├── package.json
    ├── postcss.config.js
    ├── README.md
    ├── tailwind.config.js
    └── vite.config.js


The app is just like mini amazon we have made with fake product api keeping together nby displaying the items on the homepage(Home.jsx) which gets its product details from ProductDetails.jsx

There are two options for you add to cart and buy now 
1. Add to cart will add item to cart 
2. buy now will take you to checkout page 

It have a very clean UI simple to understand and even grandma can buy products :)

SHOUTOUT TO: 

React (JavaScript)
Vite
Tailwind CSS
React Router
Axios
Lucide Icons
FakeStore API

Home.jsx
1. Fetches products from FakeStoreAPI
2. Search by title or category
3. Displays products in grid layout
4. Shows rating, price, and product card
5. Each product links to a detailed page

ProductDetails.jsx
1 Displays full product information
2 Shows rating, count, category, and description
3 Large product image
4 Buttons for:
    ->Add to Cart
    ->Buy Now → Checkout

Cart.jsx
1. Shows all the item in the cart
2. Can remove and update the items
3. Proceed to checkout / buy more

Checkout.jsx
1. Fill ur details
2. Gimme all ur money(hopefully marks :))
3. Click the button and ur order is placed Hypothetically