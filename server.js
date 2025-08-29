const express = require('express');
const cors = require('cors');
const helmet = require('helmet');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());

// Helper function to check if a string is numeric
const isNumeric = (str) => {
  return !isNaN(str) && !isNaN(parseFloat(str));
};

// Helper function to check if a string contains only alphabets
const isAlphabetic = (str) => {
  return /^[a-zA-Z]+$/.test(str);
};

// Helper function to check if a string is a special character
const isSpecialCharacter = (str) => {
  return str.length === 1 && !isAlphabetic(str) && !isNumeric(str);
};

// Helper function to create alternating caps string in reverse order
const createAlternatingCapsString = (alphabets) => {
  if (alphabets.length === 0) return "";
  
  // Flatten all alphabets into individual characters
  const allChars = alphabets.join('').split('');
  
  // Reverse the order
  const reversedChars = allChars.reverse();
  
  // Apply alternating caps (first uppercase, second lowercase, etc.)
  const alternatingCaps = reversedChars.map((char, index) => {
    return index % 2 === 0 ? char.toUpperCase() : char.toLowerCase();
  });
  
  return alternatingCaps.join('');
};

// Main API endpoint
app.post('/bfhl', (req, res) => {
  try {
    const { data } = req.body;
    
    // Validate input
    if (!data || !Array.isArray(data)) {
      return res.status(400).json({
        is_success: false,
        error: "Input must be an array"
      });
    }

    // Process the data array
    const numbers = [];
    const alphabets = [];
    const specialChars = [];
    let sum = 0;

    data.forEach(item => {
      if (typeof item === 'string') {
        if (isNumeric(item)) {
          numbers.push(item);
          sum += parseInt(item);
        } else if (isAlphabetic(item)) {
          alphabets.push(item.toUpperCase());
        } else if (isSpecialCharacter(item)) {
          specialChars.push(item);
        }
      }
    });

    // Separate odd and even numbers
    const oddNumbers = numbers.filter(num => parseInt(num) % 2 !== 0);
    const evenNumbers = numbers.filter(num => parseInt(num) % 2 === 0);

    // Create response object
    const response = {
      is_success: true,
      user_id: "john_doe_17091999",
      email: "john@xyz.com",
      roll_number: "ABCD123",
      odd_numbers: oddNumbers,
      even_numbers: evenNumbers,
      alphabets: alphabets,
      special_characters: specialChars,
      sum: sum.toString(), // Return sum as string as per requirements
      concat_string: createAlternatingCapsString(alphabets)
    };

    res.status(200).json(response);

  } catch (error) {
    console.error('Error processing request:', error);
    res.status(500).json({
      is_success: false,
      error: "Internal server error"
    });
  }
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', message: 'API is running' });
});

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'Bajaj Finserv REST API',
    endpoint: 'POST /bfhl',
    description: 'Process arrays and return categorized data'
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`API endpoint: https://bajaj-finserv-nxn8ny8h2-varrsans-projects.vercel.app/bfhl`);
});

module.exports = app; 