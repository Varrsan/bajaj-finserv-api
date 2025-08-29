# Bajaj Finserv REST API

A REST API built for the Bajaj Finserv Full Stack Challenge that processes arrays and returns categorized data.

## Features

- **POST /bfhl** - Main endpoint that processes input arrays
- **Data Categorization** - Separates numbers, alphabets, and special characters
- **Mathematical Operations** - Calculates sum and identifies odd/even numbers
- **String Manipulation** - Creates alternating caps concatenation strings
- **Error Handling** - Comprehensive error handling with proper HTTP status codes

## API Endpoints

### POST /bfhl

**Request Body:**
```json
{
  "data": ["a", "1", "334", "4", "R", "$"]
}
```

**Response:**
```json
{
  "is_success": true,
  "user_id": "john_doe_17091999",
  "email": "john@xyz.com",
  "roll_number": "ABCD123",
  "odd_numbers": ["1"],
  "even_numbers": ["334", "4"],
  "alphabets": ["A", "R"],
  "special_characters": ["$"],
  "sum": "339",
  "concat_string": "Ra"
}
```

### GET /health

Health check endpoint to verify API status.

### GET /

Root endpoint with API information.

## Response Field Details

1. **is_success**: Boolean indicating operation success
2. **user_id**: Static user identifier
3. **email**: Static email address
4. **roll_number**: Static college roll number
5. **odd_numbers**: Array of odd numbers from input (as strings)
6. **even_numbers**: Array of even numbers from input (as strings)
7. **alphabets**: Array of alphabetic characters (converted to uppercase)
8. **special_characters**: Array of special characters
9. **sum**: Sum of all numbers (returned as string)
10. **concat_string**: Alternating caps concatenation in reverse order

## Logic Rules

- **Numbers**: Identified by checking if string can be parsed as number
- **Alphabets**: Strings containing only letters (converted to uppercase)
- **Special Characters**: Single characters that are neither letters nor numbers
- **Odd/Even**: Determined by integer division remainder
- **Sum**: Calculated from all numeric values
- **Concatenation**: All alphabets flattened, reversed, then alternating caps applied

## Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone <your-repo-url>
   cd bajaj-finserv
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the server:**
   ```bash
   # Development mode
   npm run dev
   
   # Production mode
   npm start
   ```

4. **Environment Variables:**
   - `PORT`: Server port (default: 3000)

## Testing

### Example Requests

**Example A:**
```bash
curl -X POST http://localhost:3000/bfhl \
  -H "Content-Type: application/json" \
  -d '{"data": ["a", "1", "334", "4", "R", "$"]}'
```

**Example B:**
```bash
curl -X POST http://localhost:3000/bfhl \
  -H "Content-Type: application/json" \
  -d '{"data": ["2", "a", "y", "4", "&", "-", "*", "5", "92", "b"]}'
```

**Example C:**
```bash
curl -X POST http://localhost:3000/bfhl \
  -H "Content-Type: application/json" \
  -d '{"data": ["A", "ABCD", "DOE"]}'
```

## Deployment

### Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Deploy: `vercel`

### Railway
1. Connect GitHub repository
2. Auto-deploy on push

### Render
1. Connect GitHub repository
2. Set build command: `npm install`
3. Set start command: `npm start`

## Technologies Used

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **CORS** - Cross-origin resource sharing
- **Helmet** - Security middleware

## Project Structure

```
bajaj-finserv/
├── server.js          # Main server file
├── package.json       # Dependencies and scripts
├── README.md          # Documentation
└── .gitignore         # Git ignore file
```

## API Specifications

- **Method**: POST
- **Route**: /bfhl
- **Status Code**: 200 (success), 400 (bad request), 500 (server error)
- **Content-Type**: application/json
- **Response Format**: JSON

## Error Handling

- **400 Bad Request**: Invalid input format
- **500 Internal Server Error**: Server-side processing errors
- All errors return `is_success: false` with error details

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

MIT License - see LICENSE file for details 