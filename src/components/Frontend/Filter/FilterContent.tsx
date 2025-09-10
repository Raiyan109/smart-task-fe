"use client";
import Link from "next/link";
import { useState } from "react";
interface Product {
  _id: string;
  product_slug: string;
  product_price: number;
  is_variation?: boolean;
  variations?: { variation_price: number }[];
}

interface CategoryProductProps {
  sortedData: () => Product[];
  isLoading: boolean;
  data: { data: Product[]; totalData: number };
  limit: number;
  page: number;
  setLimit: (limit: number) => void;
  setPage: (page: number) => void;
  startIndex: number;
  endIndex: number;
  settingLoading: boolean;
  settingsData: any;
}

const FilterContent: React.FC<CategoryProductProps> = ({
  sortedData,
  isLoading,
  data,
  limit,
  page,
  setLimit,
  setPage,
  startIndex,
  endIndex,
  settingLoading,
  settingsData,
}) => {
  const [openQuickViewModal, setOpenQuickViewModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const handleQuickViewModal = (product: Product, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setSelectedProduct(product);
    setOpenQuickViewModal(true);
  };

  return (
    <>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5 py-2.5">
        {sortedData()?.map((product) => (
          <Link
            className="shadow-md transition-shadow rounded"
            key={product._id}
            href={`/product/${product.product_slug}`}
          >
            <li>1</li>
          </Link>
        ))}
      </div>
    </>
  );
};

export default FilterContent;
