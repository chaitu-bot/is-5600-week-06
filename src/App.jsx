import Header from "./components/Header";
import CardList from "./components/CardList";
import SingleView from "./components/SingleView";

import productData from "./data/full-products";
import { Route, Routes } from "react-router-dom";

function App() {
  return (
    <div className="App">
      {/* Header always visible */}
      <Header />

      {/* Routes for SPA navigation */}
      <Routes>
        {/* Home page → show CardList */}
        <Route path="/" element={<CardList data={productData} />} />

        {/* Single product view */}
        <Route path="/product/:id" element={<SingleView data={productData} />} />
      </Routes>
    </div>
  );
}

export default App;
