// Test file to verify API logic

// Helper functions (copied from server.js for testing)
const isNumeric = (str) => {
  return !isNaN(str) && !isNaN(parseFloat(str));
};

const isAlphabetic = (str) => {
  return /^[a-zA-Z]+$/.test(str);
};

const isSpecialCharacter = (str) => {
  return str.length === 1 && !isAlphabetic(str) && !isNumeric(str);
};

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

// Test helper functions
function testHelperFunctions() {
  console.log('Testing Helper Functions...\n');
  
  // Test isNumeric
  console.log('isNumeric tests:');
  console.log('"1" ->', isNumeric("1")); // true
  console.log('"334" ->', isNumeric("334")); // true
  console.log('"a" ->', isNumeric("a")); // false
  console.log('"$" ->', isNumeric("$")); // false
  
  // Test isAlphabetic
  console.log('\nisAlphabetic tests:');
  console.log('"a" ->', isAlphabetic("a")); // true
  console.log('"R" ->', isAlphabetic("R")); // true
  console.log('"ABCD" ->', isAlphabetic("ABCD")); // true
  console.log('"1" ->', isAlphabetic("1")); // false
  console.log('"$" ->', isAlphabetic("$")); // false
  
  // Test isSpecialCharacter
  console.log('\nisSpecialCharacter tests:');
  console.log('"$" ->', isSpecialCharacter("$")); // true
  console.log('"&" ->', isSpecialCharacter("&")); // true
  console.log('"a" ->', isSpecialCharacter("a")); // false
  console.log('"1" ->', isSpecialCharacter("1")); // false
  console.log('"ab" ->', isSpecialCharacter("ab")); // false (length > 1)
  
  // Test createAlternatingCapsString
  console.log('\ncreateAlternatingCapsString tests:');
  console.log('["A", "R"] ->', createAlternatingCapsString(["A", "R"])); // "Ra"
  console.log('["A", "Y", "B"] ->', createAlternatingCapsString(["A", "Y", "B"])); // "ByA"
  console.log('["A", "ABCD", "DOE"] ->', createAlternatingCapsString(["A", "ABCD", "DOE"])); // "EoDdCbAa"
  console.log('[] ->', createAlternatingCapsString([])); // ""
}

// Test example scenarios
function testExampleScenarios() {
  console.log('\n\nTesting Example Scenarios...\n');
  
  // Example A: ["a", "1", "334", "4", "R", "$"]
  console.log('Example A: ["a", "1", "334", "4", "R", "$"]');
  const exampleA = ["a", "1", "334", "4", "R", "$"];
  
  const numbersA = [];
  const alphabetsA = [];
  const specialCharsA = [];
  let sumA = 0;
  
  exampleA.forEach(item => {
    if (isNumeric(item)) {
      numbersA.push(item);
      sumA += parseInt(item);
    } else if (isAlphabetic(item)) {
      alphabetsA.push(item.toUpperCase());
    } else if (isSpecialCharacter(item)) {
      specialCharsA.push(item);
    }
  });
  
  const oddNumbersA = numbersA.filter(num => parseInt(num) % 2 !== 0);
  const evenNumbersA = numbersA.filter(num => parseInt(num) % 2 === 0);
  
  console.log('Expected Response:');
  console.log({
    is_success: true,
    user_id: "john_doe_17091999",
    email: "john@xyz.com",
    roll_number: "ABCD123",
    odd_numbers: oddNumbersA,
    even_numbers: evenNumbersA,
    alphabets: alphabetsA,
    special_characters: specialCharsA,
    sum: sumA.toString(),
    concat_string: createAlternatingCapsString(alphabetsA)
  });
  
  // Example B: ["2", "a", "y", "4", "&", "-", "*", "5", "92", "b"]
  console.log('\nExample B: ["2", "a", "y", "4", "&", "-", "*", "5", "92", "b"]');
  const exampleB = ["2", "a", "y", "4", "&", "-", "*", "5", "92", "b"];
  
  const numbersB = [];
  const alphabetsB = [];
  const specialCharsB = [];
  let sumB = 0;
  
  exampleB.forEach(item => {
    if (isNumeric(item)) {
      numbersB.push(item);
      sumB += parseInt(item);
    } else if (isAlphabetic(item)) {
      alphabetsB.push(item.toUpperCase());
    } else if (isSpecialCharacter(item)) {
      specialCharsB.push(item);
    }
  });
  
  const oddNumbersB = numbersB.filter(num => parseInt(num) % 2 !== 0);
  const evenNumbersB = numbersB.filter(num => parseInt(num) % 2 === 0);
  
  console.log('Expected Response:');
  console.log({
    is_success: true,
    user_id: "john_doe_17091999",
    email: "john@xyz.com",
    roll_number: "ABCD123",
    odd_numbers: oddNumbersB,
    even_numbers: evenNumbersB,
    alphabets: alphabetsB,
    special_characters: specialCharsB,
    sum: sumB.toString(),
    concat_string: createAlternatingCapsString(alphabetsB)
  });
  
  // Example C: ["A", "ABCD", "DOE"]
  console.log('\nExample C: ["A", "ABCD", "DOE"]');
  const exampleC = ["A", "ABCD", "DOE"];
  
  const numbersC = [];
  const alphabetsC = [];
  const specialCharsC = [];
  let sumC = 0;
  
  exampleC.forEach(item => {
    if (isNumeric(item)) {
      numbersC.push(item);
      sumC += parseInt(item);
    } else if (isAlphabetic(item)) {
      alphabetsC.push(item.toUpperCase());
    } else if (isSpecialCharacter(item)) {
      specialCharsC.push(item);
    }
  });
  
  const oddNumbersC = numbersC.filter(num => parseInt(num) % 2 !== 0);
  const evenNumbersC = numbersC.filter(num => parseInt(num) % 2 === 0);
  
  console.log('Expected Response:');
  console.log({
    is_success: true,
    user_id: "john_doe_17091999",
    email: "john@xyz.com",
    roll_number: "ABCD123",
    odd_numbers: oddNumbersC,
    even_numbers: evenNumbersC,
    alphabets: alphabetsC,
    special_characters: specialCharsC,
    sum: sumC.toString(),
    concat_string: createAlternatingCapsString(alphabetsC)
  });
}

// Run tests
if (require.main === module) {
  testHelperFunctions();
  testExampleScenarios();
} 