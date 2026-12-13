# ENGINE E-commerce Website — Assignment 4

This project extends the ENGINE men's clothing e-commerce website developed in **Assignment 2** with a Node.js/Express backend, MongoDB database, REST APIs, user authentication, and order placement.

## Requirements

- Node.js (LTS recommended)
- MongoDB running locally
- npm

## Setup

1. Open a terminal in the `server` folder.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create `.env` and set your MongoDB connection string and a long, private `JWT_SECRET`.
4. Start MongoDB.
5. Import the initial product data:
   ```bash
   npm run seed
   ```
6. Start the application:
   ```bash
   npm start
   ```
7. Open `http://localhost:5000`.

For development, use `npm run dev`.

## Environment variables

- `MONGO_URI`: MongoDB connection URI.
- `PORT`: server port (default `5000`).
- `JWT_SECRET`: private secret used to sign authentication tokens.

## REST API endpoints

| Method | Endpoint             | Purpose                                                   |
| ------ | -------------------- | --------------------------------------------------------- |
| GET    | `/api/products`      | Retrieve all products                                     |
| GET    | `/api/products/:id`  | Retrieve one product by numeric ID                        |
| POST   | `/api/auth/register` | Register a customer                                       |
| POST   | `/api/auth/login`    | Login and receive a JWT                                   |
| POST   | `/api/orders`        | Place an order (requires `Authorization: Bearer <token>`) |

The order endpoint verifies the user's JWT and calculates prices using product records stored in MongoDB.

## Project structure

- `server.js`: Express application entry point.
- `config/`: MongoDB connection.
- `controllers/`: API request handling.
- `models/`: Mongoose schemas.
- `routes/`: page and API routes.
- `middleware/`: request logging and JWT authentication.
- `views/`: EJS storefront pages.
- `public/`: CSS, JavaScript, and product images.
- `data/products.json`: initial product data.
- `seed.js`: imports products into MongoDB.
