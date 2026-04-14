import React from "react";
import "./Home.css";

// ✅ correct paths (small 'components')
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import BodyContainer from "../../components/BodyContainer/BodyContainer";
import ProductCard from "../../components/ProductCard/ProductCard";
import PageTitle from "../../components/PageTitle/PageTitle";

// ✅ config
import { PRODUCTS } from "../../config";

function Home() {
  return (
    <div>
      <Navbar active="home" />

      <PageTitle
        title="Welcome to Our Coffee House"
        subtitle="Enjoy the best coffee in town!"
      />

      <BodyContainer>
        <div className="products-container">
          {PRODUCTS.map((product) => (
            <ProductCard product={product} key={product.id} />
          ))}
        </div>
      </BodyContainer>

      <Footer />
    </div>
  );
}

export default Home;