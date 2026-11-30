# Listify Backend (Spring Boot + MySQL)

This is a starter REST API for the Listify marketplace. It includes seller registration/login with JWT, product listings, ownership checks, and an admin product-list endpoint.

## Requirements

- IntelliJ IDEA
- JDK 21 or newer (JDK 25 is fine for this project)
- MySQL Server
- Maven (IntelliJ can use the Maven wrapper/imported Maven)

## 1. Create the MySQL database

Run this in MySQL Workbench or the MySQL command line:

```sql
CREATE DATABASE listify_db;
```

The application uses these default local settings:
- Host: `localhost:3306`
- Database: `listify_db`
- Username: `root`
- Password: empty

If your MySQL password is not empty, set the `DB_PASSWORD` environment variable or update `spring.datasource.password` in `src/main/resources/application.properties`.

## 2. Configure a JWT secret

The project expects a Base64-encoded secret of at least 32 bytes. For local development, generate one with PowerShell:

```powershell
$bytes = New-Object byte[] 32
[System.Security.Cryptography.RandomNumberGenerator]::Fill($bytes)
$secret = [Convert]::ToBase64String($bytes)
$env:JWT_SECRET = $secret
```

Keep that same terminal open when you run the backend. Do not publish this secret or use a hard-coded development secret in production.

## 3. Open and run in IntelliJ

1. Extract the ZIP.
2. IntelliJ IDEA → Open → select the `listify-backend` folder (the folder containing `pom.xml`).
3. Wait for Maven dependencies to download.
4. Make sure Project SDK is JDK 21 or newer.
5. Start MySQL.
6. Set `DB_PASSWORD` if needed.
7. Run `ListifyApplication.java`, or use the IntelliJ terminal:

```powershell
mvn spring-boot:run
```

Backend base URL: `http://localhost:8080`

## 4. API endpoints

### Authentication (public)

`POST /api/auth/register`

```json
{
  "fullName": "Test Seller",
  "email": "seller@example.com",
  "password": "password123"
}
```

`POST /api/auth/login`

```json
{
  "email": "seller@example.com",
  "password": "password123"
}
```

Both return a JWT token plus the user's basic details. Registration creates a `SELLER` account. Never send a password back to the frontend or store a raw password.

### Products

| Method | Endpoint | Access |
|---|---|---|
| GET | `/api/products` | Public |
| GET | `/api/products?search=phone` | Public |
| GET | `/api/products?category=Electronics` | Public |
| GET | `/api/products/{id}` | Public |
| POST | `/api/products` | Seller/Admin |
| GET | `/api/products/my-listings` | Seller/Admin |
| PUT | `/api/products/{id}` | Owner/Admin |
| DELETE | `/api/products/{id}` | Owner/Admin |

For protected endpoints, send this header:

```text
Authorization: Bearer YOUR_JWT_TOKEN
```

Example product JSON:

```json
{
  "title": "iPhone 13 Pro",
  "description": "Good condition, all functions working.",
  "price": 45000,
  "category": "Electronics",
  "imageUrl": "https://example.com/iphone.jpg",
  "location": "Bengaluru",
  "phone": "9876543210",
  "stock": 1
}
```

### Admin

`GET /api/admin/products` — requires an ADMIN account.

To promote a test account to admin, first register it through the API, then run this SQL manually:

```sql
UPDATE users SET role = 'ADMIN' WHERE email = 'admin@example.com';
```

Log in again to receive a token containing the updated role.

## 5. Connect the React frontend

CORS is configured for `http://localhost:5173`. Your React app should call the backend at `http://localhost:8080`.

For protected requests, attach the token:

```js
const token = localStorage.getItem("token");

fetch("http://localhost:8080/api/products/my-listings", {
  headers: {
    Authorization: `Bearer ${token}`
  }
});
```

The exact localStorage key can be adjusted to match your frontend's authentication code.

## Important scope notes

- This starter does not process real payments. Listing-fee/payment gateway integration must be added separately after choosing a provider.
- Product `imageUrl` is a URL field; actual image upload/storage is not included yet.
- The starter does not include phone OTP, email verification, password reset, refresh tokens, or production deployment hardening.
- `ddl-auto=update` is convenient for local development. Use database migrations and a production database configuration before deployment.
- Do not expose admin registration publicly. Admin role assignment is intentionally a manual database action in this starter.
