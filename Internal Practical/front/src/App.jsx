import React from "react";
import Navbar from "./components/Navbar";
import Banner from "./components/Banner";
import Row from "./components/Row";


function App() {
  return (
    <div className="bg-black min-h-screen w-full pb-8">
      <Navbar />
      <div className="pt-20">
        <Banner />
        <Row title="Popular Movies" type="movie" />
        <Row title="Popular TV Shows" type="tv" />
      </div>
    </div>
  );
}

export default App;