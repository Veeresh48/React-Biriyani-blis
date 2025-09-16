import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addToCart } from "./store";
import Pagination from "./Pagination";

function Icecreams() {
  const icecreamItems = useSelector((state) => state.products.icecreamItems);
  const dispatch = useDispatch();

   // ✅ Pagination states
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 6;
    const totalPages = Math.ceil(icecreamItems.length / itemsPerPage);
  
    // ✅ Slice items for current pagem
    const startIndex = (currentPage - 1) * itemsPerPage;
    const currentItems = icecreamItems.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div className="container mt-4">
      <h1 className="text-center mb-4">Icecreams Menu</h1>
      <div className="row">
        {currentItems.map((item) => (
          <div className="col-md-4 mb-4" key={item.id}>
            <div className="card h-100 shadow-sm">
              <img
                src={item.image}
                className="card-img-top"
                alt={item.name}
                style={{ height: "200px", objectFit: "cover" }}
              />
              <div className="card-body d-flex flex-column">
                <h5 className="card-title">{item.name}</h5>
                <p className="card-text text-muted" style={{ fontSize: "0.9rem" }}>
                  {item.description}
                </p>
                <p className="card-text fw-bold mt-auto">₹{item.price}</p>
                <button
                  className="btn btn-success w-100"
                  onClick={() => dispatch(addToCart({ ...item, category: "icecream" }))}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* ✅ Reusable Pagination */}
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />
    </div>
  );
}

export default Icecreams;
