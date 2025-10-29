
# 🛍️ Express Products API

A simple Express.js REST API for managing products with CRUD functionality and middleware integration.

---

## 🚀 How to Run the Server

### 1. Install Dependencies
```bash
npm install
````

### 2. Run the Server

```bash
node server.js
```

Server will start on:

```
http://localhost:3000
```

---

## 🧩 API Endpoints

| Method | Endpoint            | Description                |
| ------ | ------------------- | -------------------------- |
| GET    | `/api/products`     | Get all products           |
| GET    | `/api/products/:id` | Get a single product by ID |
| POST   | `/api/products`     | Create a new product       |
| PUT    | `/api/products/:id` | Update a product           |
| DELETE | `/api/products/:id` | Delete a product           |

---

## 🧠 Example Requests

### ➕ Create Product

**POST** `/api/products`

**Body (JSON):**

```json
{
  "name": "Laptop",
  "description": "A high-performance laptop",
  "price": 1200,
  "category": "Electronics",
  "inStock": true
}
```

**Response (201 Created):**

```json
{
  "id": "df57b9c1-1ab3-464c-afe7-84708046e5bc",
  "name": "Laptop",
  "description": "A high-performance laptop",
  "price": 1200,
  "category": "Electronics",
  "inStock": true
}
```

---

## 🧰 Middleware Used

| Middleware           | Purpose                              |
| -------------------- | ------------------------------------ |
| `logger.js`          | Logs all incoming HTTP requests      |
| `auth.js`            | Authenticates requests using API key |
| `validateProduct.js` | Validates required product fields    |

---

## 🔐 Authentication

Some routes can be protected using an API key.

Add the following header:

```
x-api-key: 12345
```

---

## ⚙️ Environment Variables

See the `.env.example` file for required variables.

---

## 👨‍💻 Author

Developed by **Benard Machuka**

````
