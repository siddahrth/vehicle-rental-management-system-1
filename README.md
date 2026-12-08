# DriveEasy – Vehicle Rental Management System

Starter project for VS Code:
- Frontend: React + Vite + JavaScript
- Backend: Java 21 + Spring Boot + Maven
- Database: MySQL 8
- API base URL: http://localhost:8080/api

## Requirements
- Node.js 20+
- Java 21 JDK
- MySQL Server 8
- VS Code (recommended extensions: Extension Pack for Java, Spring Boot Extension Pack)

## 1. Create the MySQL database
Open MySQL Workbench or the MySQL command line and run:

```sql
CREATE DATABASE driveeasy_db;
```

## 2. Configure the backend
Open `backend/src/main/resources/application.properties`.
Update `spring.datasource.username` and `spring.datasource.password` to match your local MySQL account.

## 3. Run the backend
Open a terminal in the `backend` folder:

```bash
mvn spring-boot:run
```

The backend runs at `http://localhost:8080`.
Test: `http://localhost:8080/api/health`

## 4. Run the frontend
Open a second terminal in the `frontend` folder:

```bash
npm install
npm run dev
```

Open the Vite URL printed in the terminal (usually `http://localhost:5173`).

## Included starter functionality
- Responsive React homepage
- Vehicle listing and category filtering
- Demo booking form and rental estimate
- Spring Boot health endpoint
- Starter vehicle REST endpoint
- MySQL + Spring Data JPA configuration

## Important
This is a development starter, not a production-ready rental platform.
The  frontend stores bookings only in browser memory. Authentication, JWT, secure document storage,
booking approval, overlap prevention, inspections, returns and payment processing still need to be
implemented and tested in the backend before real use. Do not upload real identity documents or use
real customer passwords in this starter.


1. User, Customer and Role entities
2. Registration/login with BCrypt + Spring Security + JWT
3. Vehicle/category CRUD APIs
4. Transaction-safe booking availability and overlap checks
5. Document upload with validation and secure storage
6. Admin approval and rental-manager pickup/return workflows
7. Payments, late fees, inspections and audit history
