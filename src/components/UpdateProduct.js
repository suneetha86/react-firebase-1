// UpdateProduct.jsx
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { db } from '../firebaseConfig';
import { doc, getDoc, updateDoc } from 'firebase/firestore';

const UpdateProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [qty, setQty] = useState('');
  const [price, setPrice] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      console.log('Fetching product with id:', id);

      if (!id) {
        console.error('No id in route params');
        setLoading(false);
        return;
      }

      try {
        const productRef = doc(db, 'products', id); // uses Firestore doc id
        const productSnap = await getDoc(productRef);

        if (productSnap.exists()) {
          const data = productSnap.data();
          console.log('Fetched product data:', data);
          setName(data.name || '');
          setQty(data.qty?.toString() || '');
          setPrice(data.price?.toString() || '');
        } else {
          console.error('No such product!');
        }
      } catch (error) {
        console.error('Error fetching product:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!id) return;

    try {
      const productRef = doc(db, 'products', id);
      await updateDoc(productRef, {
        name,
        qty: Number(qty),
        price: Number(price),
      });
      navigate(-1); // go back to previous page
      // or: navigate('/products');
    } catch (error) {
      console.error('Error updating product:', error);
    }
  };

  if (loading) {
    return <div className="container">Loading...</div>;
  }

  return (
    <div className='container'>
      <div className='card'>
        <div className='card-header'>
          <h1>Update Product</h1>
        </div>
        <div className='card-body'>
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label htmlFor="id" className="form-label">Product Id</label>
              <input
                type="text"
                className="form-control"
                id="id"
                value={id}
                readOnly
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
                type="number"
                className="form-control"
                id="qty"
                value={qty}
                onChange={(e) => setQty(e.target.value)}
              />
            </div>
            <div className="mb-3">
              <label htmlFor="price" className="form-label">Product Price</label>
              <input
                type="number"
                className="form-control"
                id="price"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
              />
            </div>
            <button className="btn btn-primary" type="submit">
              Update
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default UpdateProduct;
