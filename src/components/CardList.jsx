import React, { useState, useEffect } from "react";
import Card from "./Card";
import Button from "./Button";
import Search from "./Search";

const CardList = ({ data }) => {
  const limit = 10;

  // Pagination
  const [offset, setOffset] = useState(0);

  // Filtered products (default = first 10)
  const [products, setProducts] = useState(data.slice(0, limit));

  // 🔍 Filter function — filters by tags
  const filterTags = (searchTerm) => {
    const filtered = data.filter((product) =>
      product.tags.some((tag) =>
        tag.toLowerCase().includes(searchTerm.toLowerCase())
      )
    );

    setOffset(0); // reset pagination
    setProducts(filtered.slice(0, limit)); // show first page of results
  };

  // 🔄 Single pagination handler
  const handlePageChange = (direction) => {
    if (direction === "next") {
      setOffset(offset + limit);
    } else if (direction === "prev") {
      setOffset(offset - limit);
    }
  };

  const isAtStart = offset === 0;
  const isAtEnd = offset + limit >= data.length;

  // Update products when offset changes
  useEffect(() => {
    setProducts(data.slice(offset, offset + limit));
  }, [offset, data]);

  return (
    <div className="cf pa2">

      {/* 🔍 Search Bar */}
      <div className="mt2 mb3">
        <Search handleSearch={filterTags} />
      </div>

      {/* Product Cards */}
      <div className="mt2 mb2">
        {products.map((product) => (
          <Card key={product.id} {...product} />
        ))}
      </div>

      {/* Pagination Buttons */}
      <div className="flex items-center justify-center pa4">
        <Button
          text="Previous"
          disabled={isAtStart}
          handleClick={() => handlePageChange("prev")}
        />
        <Button
          text="Next"
          disabled={isAtEnd}
          handleClick={() => handlePageChange("next")}
        />
      </div>
    </div>
  );
};

export default CardList;
