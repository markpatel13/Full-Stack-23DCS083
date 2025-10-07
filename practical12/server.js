const express = require('express');
const bodyParser = require('body-parser');
const app = express();
const PORT = 6000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));

// Serve HTML form
app.get('/', (req, res) => {
  res.send(`
    <h1>Kids Calculator 🧮</h1>
    <form method="POST" action="/calculate">
      <label>Number 1:</label>
      <input type="text" name="num1" required><br><br>
      <label>Number 2:</label>
      <input type="text" name="num2" required><br><br>
      <label>Operation:</label>
      <select name="operation">
        <option value="add">Add (+)</option>
        <option value="subtract">Subtract (-)</option>
        <option value="multiply">Multiply (×)</option>
        <option value="divide">Divide (÷)</option>
      </select><br><br>
      <button type="submit">Calculate</button>
    </form>
  `);
});

// Handle form submission
app.post('/calculate', (req, res) => {
  const { num1, num2, operation } = req.body;
  
  // Validate numbers
  const number1 = parseFloat(num1);
  const number2 = parseFloat(num2);

  if (isNaN(number1) || isNaN(number2)) {
    return res.send(`
      <h1>Kids Calculator 🧮</h1>
      <p style="color:red;">Error: Please enter valid numbers!</p>
      <a href="/">Go Back</a>
    `);
  }

  let result;
  switch (operation) {
    case 'add':
      result = number1 + number2;
      break;
    case 'subtract':
      result = number1 - number2;
      break;
    case 'multiply':
      result = number1 * number2;
      break;
    case 'divide':
      if (number2 === 0) {
        return res.send(`
          <h1>Kids Calculator 🧮</h1>
          <p style="color:red;">Error: Cannot divide by zero!</p>
          <a href="/">Go Back</a>
        `);
      }
      result = number1 / number2;
      break;
    default:
      return res.send(`
        <h1>Kids Calculator 🧮</h1>
        <p style="color:red;">Invalid operation!</p>
        <a href="/">Go Back</a>
      `);
  }

  res.send(`
    <h1>Kids Calculator 🧮</h1>
    <p><strong>Result:</strong> ${result}</p>
    <a href="/">Try Again</a>
  `);
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
