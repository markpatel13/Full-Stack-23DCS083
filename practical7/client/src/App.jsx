/* 1st sidebar css */
// import React from 'react';
// import Sidebar from './Sidebar';

// import './App.css';

// function App() {
//   return (
//     <div className="App" id="outer-container">
//       <Sidebar pageWrapId={'page-wrap'} outerContainerId={'outer-container'} />
//       <div id="page-wrap">
//         <h1>Welcome to my Website</h1>
//         <h2>This is the main content of the web Page</h2>
//       </div>
//     </div>
//   );
// }

// export default App;

import Sidebar from './Sidebar';
function App(){
  return(
    <div>
      <Sidebar />
    </div>
  );
}

export default App;