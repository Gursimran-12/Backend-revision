# E-Commerce Product Management API

## About the Project

The E-Commerce Product Management API is a backend application built using Node.js, Express.js, and MongoDB. It helps manage products in an e-commerce system.

Users can view products, while authorized administrators can add, update, and delete products.

The project follows a structured backend architecture using routes, controllers, services, models, middleware, and validators. It also uses Zod for request validation.

## Technologies Used

- Node.js – JavaScript runtime environment.
- Express.js – Backend framework used to create APIs.
- MongoDB – Database used to store information.
- Mongoose – Helps interact with MongoDB.
- Zod – Used for request validation.
- bcryptjs – Used to hash passwords.
- JSON Web Token (JWT) – Used for user authentication.

## Features

### 1. Product Management

- Add new products.
- Get all products.
- Get product details using product ID.
- Update existing products.
- Delete products.
- Search and filter products.
- Sort and paginate product results.

### 2. User Authentication

- Register a new user.
- Login with email and password.
- Passwords are stored in hashed form.
- JWT tokens are generated after successful login.
- Protected routes require a valid token.

### 3. Authorization

The project has two user roles:

- **Admin:** Can add, view, update, and delete products.
- **User:** Can view all products and individual product details.

Only administrators can perform product creation, updating, and deletion.

### 4. Validation and Error Handling

- Zod is used to validate incoming requests.
- Custom error handling is implemented.
- Appropriate HTTP status codes are returned.
- Middleware handles invalid requests and errors.

## Project Structure

```text
product-api/
│
├── config/
├── controllers/
├── middleware/
├── models/
├── routes/
├── services/
├── validators/
├── utils/
├── scripts/
│
├── app.js
├── server.js
├── package.json
├── package-lock.json
└── .env
```

## Installation and Setup

### Step 1: Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### Step 2: Open the Project Folder

```bash
cd product-api
```

### Step 3: Install Dependencies

```bash
npm install
```

### Step 4: Configure Environment Variables

Create a `.env` file in the root directory and add the required configuration:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_strong_random_secret
```

Replace the example values with your actual configuration.

### Step 5: Start the Server

```bash
npm start
```

The server will start on the configured port.

## API Endpoints

### Authentication APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login an existing user |

### Product APIs

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/api/products` | Create a product | Admin |
| GET | `/api/products` | Get all products | Public |
| GET | `/api/products/:productId` | Get product by ID | Public |
| PUT | `/api/products/:productId` | Update a product | Admin |
| DELETE | `/api/products/:productId` | Delete a product | Admin |

**Note:** Protected product routes require a valid JWT token. Admin-only routes also require the user's admin role.

## Authentication Process

1. A new user registers using their name, email, and password.
2. The password is hashed before being stored in MongoDB.
3. The user logs in using their email and password.
4. After successful login, the server generates a JWT token.
5. The user sends this token when accessing protected routes.
6. The server verifies the token and checks the user's role before allowing access.

## Testing

The APIs can be tested using Postman.

You can test:

- User registration and login.
- Product creation.
- Fetching all products.
- Fetching a single product.
- Updating product details.
- Deleting products.
- Authentication with valid and invalid tokens.
- Authorization for normal users and administrators.

## Security Notes

- Never upload your `.env` file to GitHub.
- Never store plain-text passwords in the database.
- Do not share your JWT secret.
- Normal users cannot assign themselves the admin role.
- Create the first admin account through a trusted setup process.

## Learning Outcomes

Through this project, I practised:

- Building REST APIs using Express.js.
- Connecting MongoDB with Node.js using Mongoose.
- Understanding MVC and layered architecture.
- Performing CRUD operations.
- Validating requests using Zod.
- Implementing authentication using JWT.
- Hashing passwords using bcryptjs.
- Implementing role-based authorization.
- Working with middleware and error handling.
- Testing APIs using Postman.

## Conclusion

This project helped me understand how backend applications are structured and how different components work together. It also provided practical experience in developing REST APIs, managing database operations, validating requests, and implementing authentication and authorization in an e-commerce application.