import React, { useEffect, useState } from "react";
import { productApiUrl } from "../services/product";

const FetchData = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const x = async () => {
      const res = await fetch(productApiUrl);

      try {
        if (!res.ok) {
          throw new Error(res.status);
        }
      } catch (error) {}
      const data = await res.json();
      setProducts(data);
      setLoading(false);
    };
    x();
  }, []);

  if (loading) {
    return <p>...loading</p>;
  }
  return (
    <div>
      {products.slice(0, 5).map((el) => (
        <p key={el.id}>{el.title}</p>
      ))}
    </div>
  );
};

export default FetchData;
