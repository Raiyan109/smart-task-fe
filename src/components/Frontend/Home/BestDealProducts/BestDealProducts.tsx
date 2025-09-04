import ProductsWrapper from "@/components/Reusable/ProductWrapper/ProductsWrapper";
import { products } from "@/data/ProductData";

const BestDealProducts = () => {
  return (
    <section>
      <ProductsWrapper name="Best Deal Product" href="/" product={products} />
    </section>
  );
};

export default BestDealProducts;
