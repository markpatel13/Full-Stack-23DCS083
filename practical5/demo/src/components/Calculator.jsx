// import React, { useState } from 'react';
// import './container.css';

// const Calculator = () => {
//   const [expression, setExpression] = useState('');
//   const [result, setResult] = useState('');

//   const handleClick = (value) => {
//     if (value === '=') {
//       try {
//         setResult(eval(expression).toString());
//       } catch {
//         setResult('Error');
//       }
//     } else if (value === 'DEL') {
//       setExpression(expression.slice(0, -1));
//     } else {
//       setExpression(expression + value);
//     }
//   };

//   const buttons = [
//     '/', '*', '+', '-', 'DEL',
//     '1', '2', '3',
//     '4', '5', '6',
//     '7', '8', '9',
//     '0', '.', '='
//   ];

//   return (
//     <div className="calculator">
//       <div className="display">
//         <small>({result || '0'})</small>
//         <div>{expression || '0'}</div>
//       </div>
//       <div className="buttons">
//         {buttons.map((btn, i) => (
//           <button key={i} onClick={() => handleClick(btn)}>
//             {btn}
//           </button>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Calculator;

