Category endpoints

Base URL: http://localhost:1234/api/categories

Endpoints:

- POST /api/categories
  - Body (JSON): { "name": "Housekeeping", "description": "Cleaning services" }
  - Response: 201 created with the created category

- GET /api/categories
  - Returns list of categories

- GET /api/categories/:id
  - Returns single category by id

- PUT /api/categories/:id
  - Body (JSON): { "name": "Updated name", "description": "..." }
  - Returns updated category

- DELETE /api/categories/:id
  - Deletes the category

How to test locally (quick steps):

1. Make sure MongoDB is running locally (the project uses MONGO_URI in .env). Example with Docker:

   docker run -d -p 27017:27017 --name mongodb mongo:6

2. Start the server from project root:

   cd backend; npm install; npm start

3. Import the provided Postman collection `postman_category_collection.json` (same folder) or use the example requests above.
