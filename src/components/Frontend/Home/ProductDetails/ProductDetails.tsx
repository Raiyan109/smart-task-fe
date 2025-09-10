"use client";
import { Product } from "@/types/productTypes";
import Link from "next/link";
import { FaHome } from "react-icons/fa";
import ProductDetailsData from "./ProductDetailsData";

interface ProductDetailsProps {
  product: Product;
  slug: string;
}
const ProductDetails = ({ product, slug }: ProductDetailsProps) => {
  return (
    <section>
      <h2 className="flex items-center space-x-2 my-3 ">
        <Link href="/">
          <FaHome />
        </Link>
        <Link href="/categories/category-name"> / Categoreis</Link>{" "}
        <Link href="/brands/brands-name">/ Brands</Link>
        <span>/ Product Name</span>
      </h2>
      {/* product deatils section */}
      <section>
        <ProductDetailsData product={product} />
      </section>
    </section>
  );
};

export default ProductDetails;
