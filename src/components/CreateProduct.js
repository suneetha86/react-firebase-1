import React, { useState } from "react";
import { db } from "../firebaseConfig"; // ✅ Correct import for Firestore
import { collection, addDoc } from "firebase/firestore"; // ✅ Modular functions

const CreateProduct = () => {
  const [id, setId] = useState("");
  const [name, setName] = useState("");
  const [qty, setQty] = useState("");
  const [price, setPrice] = useState("");

  const saveProduct = async (e) => {
    e.preventDefault();
    //alert("Calling save...");

    try {
      const newProduct = { id, name, qty, price };
     // console.log(newProduct);

      await addDoc(collection(db, "products"), newProduct); // ✅ Correct usage

      setId("");
      setName("");
      setQty("");
      setPrice("");
      alert("Product saved successfully!");
    } catch (error) {
      console.error("Error adding product: ", error);
    }
  };

  return (
    <div className="container">
      <div className="card mt-4">
        <div className="card-header">
          <h1>Create Product</h1>
        </div>
        <div className="card-body">
          <form>
            <div className="mb-3">
              <label htmlFor="id" className="form-label">Product Id</label>
              <input
                type="text"
                className="form-control"
                id="id"
                value={id}
                onChange={(e) => setId(e.target.value)}
              />
            </div>
            <div className="mb-3">
              <label htmlFor="name" className="form-label">Product Name</label>
              <input
                type="text"
                className="form-control"
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div className="mb-3">
              <label htmlFor="qty" className="form-label">Product Quantity</label>
              <input
                type="text"
                className="form-control"
                id="qty"
                value={qty}
                onChange={(e) => setQty(e.target.value)}
              />
            </div>
            <div className="mb-3">
              <label htmlFor="price" className="form-label">Product Price</label>
              <input
                type="text"
                className="form-control"
                id="price"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
              />
            </div>
            <button className="btn btn-primary" onClick={saveProduct}>
              Save
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreateProduct;