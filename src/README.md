# TMF699 Sales Management API

This project is a dummy implementation of the TM Forum **TMF699 Sales Management API**.

The API mainly focuses on the **SalesLead** resource and supports basic CRUD operations using Node.js, Express.js, MongoDB, and Mongoose.

---

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- Postman
- Nodemon

---

## Project Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Create `.env` file

Create a `.env` file in the project root and add:

```env
PORT=8081
MONGODB_URI=mongodb://localhost:27017/tmf699_sales_api
```

### 3. Run the project

```bash
npm run dev
```

Server will start on:

```text
http://localhost:8081
```

---

## Health Check

### Request

```http
GET /
```

### Response

```json
{
  "message": "TMF699 Sales Management API is running"
}
```

---

## Base API URL

```text
http://localhost:8081/tmf-api/sales/v4
```

---

## SalesLead Endpoints

### 1. Create Sales Lead

```http
POST /tmf-api/sales/v4/salesLead
```

#### Sample Request Body

```json
{
  "name": "Campaign 17 salesLead 7852",
  "description": "Customer interested in SLT broadband package",
  "priority": "medium",
  "rating": "hot",
  "status": "inProgress",
  "type": "advertisingLink",
  "estimatedRevenue": {
    "unit": "LKR",
    "value": 12000
  },
  "prospectContact": [
    {
      "preferred": true,
      "mediumType": "phone",
      "characteristic": {
        "phoneNumber": "+94771234567"
      }
    }
  ]
}
```

#### Success Response

```text
201 Created
```

---

### 2. Get All Sales Leads

```http
GET /tmf-api/sales/v4/salesLead
```

#### Success Response

```text
200 OK
```

---

### 3. Get Sales Lead By ID

```http
GET /tmf-api/sales/v4/salesLead/{id}
```

Example:

```http
GET /tmf-api/sales/v4/salesLead/2a2f5c55-cb2e-4902-8b49-01f2cdde78fc
```

#### Success Response

```text
200 OK
```

---

### 4. Update Sales Lead

```http
PATCH /tmf-api/sales/v4/salesLead/{id}
```

#### Sample Request Body

```json
{
  "status": "accepted",
  "rating": "warm",
  "priority": "high",
  "statusChangeReason": "Lead accepted by sales team"
}
```

#### Success Response

```text
200 OK
```

---

### 5. Delete Sales Lead

```http
DELETE /tmf-api/sales/v4/salesLead/{id}
```

#### Success Response

```text
204 No Content
```

---

## Query Parameter Support

### 1. Fields Selection

Return only selected fields.

```http
GET /tmf-api/sales/v4/salesLead?fields=id,name,status
```

Example response:

```json
[
  {
    "id": "2a2f5c55-cb2e-4902-8b49-01f2cdde78fc",
    "name": "Campaign 17 salesLead 7852",
    "status": "inProgress"
  }
]
```

---

### 2. Filtering

Filter by `status`.

```http
GET /tmf-api/sales/v4/salesLead?status=inProgress
```

Filter by `rating`.

```http
GET /tmf-api/sales/v4/salesLead?rating=hot
```

Filter by `priority`.

```http
GET /tmf-api/sales/v4/salesLead?priority=high
```

Use filtering and fields selection together.

```http
GET /tmf-api/sales/v4/salesLead?fields=id,name,status&status=inProgress
```

---

## Validation Rules

### Required Field

When creating a SalesLead, the following field is required:

```text
name
```

---

### Allowed Status Values

```text
acknowledged
cancelled
inProgress
pending
accepted
rejected
```

---

### Allowed Priority Values

```text
low
medium
high
```

---

### Allowed Rating Values

```text
hot
warm
cold
```

---

## Error Responses

### Missing Required Field

```json
{
  "error": "Bad Request",
  "message": "Validation failed",
  "details": [
    "name is required"
  ]
}
```

### Invalid Priority Example

```json
{
  "error": "Bad Request",
  "message": "Validation failed",
  "details": [
    "priority must be one of: low, medium, high"
  ]
}
```

### SalesLead Not Found

```json
{
  "error": "Not Found",
  "message": "SalesLead not found"
}
```

---

## Database Information

Database name:

```text
tmf699_sales_api
```

Collection name:

```text
salesleads
```

---

## Postman Testing

The following operations were tested using Postman:

- Health Check
- Create Sales Lead
- Get All Sales Leads
- Get Sales Lead By ID
- Update Sales Lead
- Delete Sales Lead
- Fields Selection
- Filtering
- Validation

---

## Project Structure

```text
tmf699-sales-management-api/
│
├── src/
│   ├── app.js
│   ├── db.js
│   ├── routes/
│   │   └── salesLeadRoutes.js
│   └── models/
│       └── SalesLead.js
│
├── .env
├── .gitignore
├── package.json
└── README.md
```

---

