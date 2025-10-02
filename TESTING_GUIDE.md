# Customer Management System - Testing Guide

## Prerequisites
- Make sure MongoDB is running and connected
- Set up the `MONGODB_URI` environment variable in your `.env.local` file
- Install all dependencies with `npm install` or `pnpm install`

## Manual Testing Steps

### 1. Test Customer Model
The Customer model includes the following fields:
- **name**: String (required)
- **dateOfBirth**: Date (required)
- **memberNumber**: Number (required, unique)
- **interests**: String (required, enum values)

### 2. Test API Endpoints

#### Create a Customer (POST /api/customer)
```bash
curl -X POST -H "Content-Type: application/json" \
  -d '{"name":"John Doe","dateOfBirth":"1990-01-15","memberNumber":12345,"interests":"football"}' \
  http://localhost:3000/api/customer
```

#### Get All Customers (GET /api/customer)
```bash
curl -X GET http://localhost:3000/api/customer
```

#### Search Customers (GET /api/customer?s=john)
```bash
curl -X GET "http://localhost:3000/api/customer?s=john"
```

#### Get Customer by ID (GET /api/customer/[id])
```bash
curl -X GET http://localhost:3000/api/customer/[CUSTOMER_ID]
```

#### Update Customer (PUT /api/customer/[id])
```bash
curl -X PUT -H "Content-Type: application/json" \
  -d '{"name":"John Smith","dateOfBirth":"1990-01-15","memberNumber":12345,"interests":"gaming"}' \
  http://localhost:3000/api/customer/[CUSTOMER_ID]
```

#### Delete Customer (DELETE /api/customer/[id])
```bash
curl -X DELETE http://localhost:3000/api/customer/[CUSTOMER_ID]
```

### 3. Test UI Functionality

1. **Navigate to Customer Management**
   - Go to `http://localhost:3000/v2/customer`
   - Check if the navigation bar includes "Customers" link

2. **List All Customers (Task 3.1)**
   - Verify customers are displayed in a data grid
   - Check pagination functionality
   - Test search functionality

3. **Add New Customer (Task 3.3)**
   - Click the "+" button to open the form
   - Fill out all required fields:
     - Name
     - Date of Birth
     - Member Number (must be unique)
     - Interests (dropdown selection)
   - Submit the form
   - Verify the customer appears in the list

4. **Update Existing Customer (Task 3.4)**
   - Click the edit icon on any customer row
   - Modify customer information
   - Save changes
   - Verify changes are reflected in the list

5. **Delete Customer (Task 3.2)**
   - Click the delete icon on any customer row
   - Confirm deletion in the dialog
   - Verify customer is removed from the list

6. **Customer Detail Page (Task 4)**
   - Click the view icon on any customer row
   - Verify all customer details are displayed:
     - Name with avatar
     - Member number
     - Date of birth with calculated age
     - Interests
     - Member since date
     - Last updated date
   - Test edit functionality from detail page
   - Test delete functionality from detail page
   - Test navigation back to customer list

### 4. Error Handling Tests

1. **Duplicate Member Number**
   - Try to create a customer with an existing member number
   - Verify error message is displayed

2. **Invalid Data**
   - Try to submit form with missing required fields
   - Verify validation messages

3. **Customer Not Found**
   - Try to access a non-existent customer detail page
   - Verify appropriate error handling

### 5. Responsive Design Tests

1. Test the UI on different screen sizes
2. Verify mobile navigation menu includes Customer link
3. Check that forms are responsive and usable on mobile devices

## Expected Results

- All API endpoints should return appropriate HTTP status codes
- Customer data should be properly validated
- UI should be responsive and user-friendly
- All CRUD operations should work seamlessly
- Navigation should work correctly between pages
- Error messages should be clear and helpful

## Sample Data for Testing

```json
[
  {
    "name": "Alice Johnson",
    "dateOfBirth": "1985-03-22",
    "memberNumber": 10001,
    "interests": "movies"
  },
  {
    "name": "Bob Wilson",
    "dateOfBirth": "1992-07-15",
    "memberNumber": 10002,
    "interests": "football"
  },
  {
    "name": "Carol Smith",
    "dateOfBirth": "1988-11-30",
    "memberNumber": 10003,
    "interests": "gaming"
  },
  {
    "name": "David Brown",
    "dateOfBirth": "1995-05-10",
    "memberNumber": 10004,
    "interests": "gym"
  },
  {
    "name": "Emma Davis",
    "dateOfBirth": "1990-09-18",
    "memberNumber": 10005,
    "interests": "music"
  }
]
```