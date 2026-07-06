# Fintech Lab - Complete Project

This project contains three components:
1. **Spring Boot REST API Backend** (your existing `fintechlab4-main`)
2. **Angular Frontend** (new - `angular-frontend/`)
3. **Thymeleaf Frontend** (new - `thymeleaf-frontend/`)

---

## Project Structure
```
fintech-lab-complete/
├── angular-frontend/          # Angular 19 Frontend (Lab 8)
│   ├── package.json
│   ├── angular.json
│   ├── tsconfig.json
│   ├── tsconfig.app.json
│   ├── tsconfig.spec.json
│   └── src/
│       ├── index.html
│       ├── main.ts
│       ├── styles.css
│       └── app/
│           ├── app.component.ts
│           ├── app.component.html
│           ├── app.component.css
│           ├── models/
│           │   └── customer.model.ts
│           ├── services/
│           │   └── customer.service.ts
│           └── components/
│               ├── customer-detail/
│               ├── customer-name/
│               ├── customer-address/
│               ├── customer-contact/
│               ├── customer-identification/
│               ├── customer-classification/
│               └── customer-proof/
│
├── thymeleaf-frontend/        # Thymeleaf Frontend (Lab 7)
│   ├── pom.xml
│   └── src/main/
│       ├── java/com/example/thymeleaf/
│       │   ├── ThymeleafFrontendApplication.java
│       │   ├── controller/
│       │   │   ├── HomeController.java
│       │   │   ├── CustomerDetailController.java
│       │   │   └── CustomerClassificationController.java
│       │   └── model/
│       │       ├── CustomerDetail.java
│       │       └── CustomerClassification.java
│       └── resources/
│           ├── application.properties
│           └── templates/
│               ├── customer-detail.html
│               └── customer-classification.html
│
├── backend-cors-config/       # CORS config to add to your backend
│   └── WebConfig.java
│
└── README.md
```

---

## Prerequisites
- Java 17+
- Maven
- Node.js (v18+) and npm
- MySQL running on localhost:3306
- Your existing `fintechlab4-main` backend project

---

## Step 1: Configure Backend (CORS)

**IMPORTANT:** You must add CORS support to your backend so the Angular and Thymeleaf frontends can call the REST API.

Copy `backend-cors-config/WebConfig.java` to your backend at:
```
fintechlab4-main/src/main/java/com/example/lab4/config/WebConfig.java
```

Then restart your backend.

---

## Step 2: Run the Backend

```bash
cd fintechlab4-main
./mvnw spring-boot:run
```

Backend runs on: **http://localhost:8080**

---

## Step 3: Run the Angular Frontend (Lab 8)

```bash
cd angular-frontend
npm install
ng serve
```

Or use:
```bash
npm start
```

Angular app runs on: **http://localhost:4200**

### Angular Features:
- Tab-based navigation for all 7 entities
- Full CRUD (Create, Read, Update, Delete) for:
  - Customer Detail
  - Customer Name (composite key)
  - Customer Address (composite key)
  - Customer Contact Information (composite key)
  - Customer Identification (composite key)
  - Customer Classification
  - Customer Proof of ID (composite key)
- Uses HttpClient to call the REST API
- Standalone components with Angular 19

---

## Step 4: Run the Thymeleaf Frontend (Lab 7)

```bash
cd thymeleaf-frontend
./mvnw spring-boot:run
```

Or if you don't have the Maven wrapper:
```bash
mvn spring-boot:run
```

Thymeleaf app runs on: **http://localhost:8081**

### Thymeleaf Features:
- Server-side rendered pages using Thymeleaf templates
- CRUD for Customer Detail and Customer Classification
- Uses RestTemplate to call the backend REST API
- Navigation between Customer Detail and Classification pages

---

## API Endpoints (Backend)

| Entity                     | Base URL                         |
|----------------------------|----------------------------------|
| Customer Detail            | `/api/customer-detail`           |
| Customer Name              | `/api/customer-name`             |
| Customer Address           | `/api/customer-address`          |
| Customer Contact           | `/api/customer-contact`          |
| Customer Identification    | `/api/customer-identification`   |
| Customer Classification    | `/api/customer-classification`   |
| Customer Proof of ID       | `/api/customer-proof`            |

All endpoints support: `GET`, `POST`, `PUT`, `DELETE`

---

## Ports Summary

| Component          | Port  |
|--------------------|-------|
| Backend (REST API) | 8080  |
| Angular Frontend   | 4200  |
| Thymeleaf Frontend | 8081  |

---

## Notes
- Make sure MySQL is running and the database `fintech_lab4` exists before starting the backend
- The backend must be running before starting either frontend
- Angular and Thymeleaf frontends can run simultaneously since they use different ports
