"use client";

import Container from "@/components/Reusable/Container/Container";
import Link from "next/link";
import { useState } from "react";
import { IoMdClose } from "react-icons/io";
import FilterContent from "./FilterContent";
import FilterSidebar from "./FilterSidebar";

interface AttributeValue {
  _id: string;
  attribute_value_name: string;
  attribute_value_code?: string;
}

interface Attribute {
  _id: string;
  attribute_name: string;
  attribute_values: AttributeValue[];
}

interface Brand {
  _id: string;
  brand_name: string;
}

interface SideFilterData {
  maxPriceRange: number;
  brands: Brand[];
  attributes: Attribute[];
}

interface Product {
  _id: string;
  product_slug: string;
  product_price: number;
  is_variation?: boolean;
  variations?: { variation_price: number }[];
}

interface SettingsData {
  [key: string]: any;
}

interface CategoryViewProps {
  sideFilterData: SideFilterData;
  slug: string[];
}

const demoProducts: Product[] = [
  {
    _id: "1",
    product_slug: "product-1",
    product_price: 120,
  },
  {
    _id: "2",
    product_slug: "product-2",
    product_price: 250,
    is_variation: true,
    variations: [{ variation_price: 200 }, { variation_price: 300 }],
  },
];

const demoSideFilterData: SideFilterData = {
  maxPriceRange: 5000,
  brands: [
    { _id: "b1", brand_name: "Brand A" },
    { _id: "b2", brand_name: "Brand B" },
  ],
  attributes: [
    {
      _id: "a1",
      attribute_name: "Color",
      attribute_values: [
        {
          _id: "c1",
          attribute_value_name: "Red",
          attribute_value_code: "#FF0000",
        },
        {
          _id: "c2",
          attribute_value_name: "Blue",
          attribute_value_code: "#0000FF",
        },
      ],
    },
  ],
};

const FilterPage: React.FC<CategoryViewProps> = ({
  sideFilterData = demoSideFilterData,
  slug = ["category", "subcategory"],
}) => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(30);
  const [sortBy, setSortBy] = useState("");

  const [selectedFilters, setSelectedFilters] = useState({
    filters: [] as string[],
    min_price: 1,
    max_price: sideFilterData?.maxPriceRange ?? 5000,
    brands: [] as string[],
  });

  const toggleDrawer = () => setIsDrawerOpen(!isDrawerOpen);

  const sortedData = () => {
    const getEffectivePrice = (product: Product) => {
      if (product?.is_variation && product?.variations?.length) {
        return Math.max(...product.variations.map((v) => v.variation_price));
      }
      return product.product_price;
    };

    if (sortBy === "asc") {
      return [...demoProducts].sort(
        (a, b) => getEffectivePrice(a) - getEffectivePrice(b)
      );
    } else if (sortBy === "desc") {
      return [...demoProducts].sort(
        (a, b) => getEffectivePrice(b) - getEffectivePrice(a)
      );
    } else {
      return demoProducts;
    }
  };

  const startIndex = (page - 1) * limit + 1;
  const endIndex = startIndex + Number(limit) - 1;

  return (
    <div>
      <Container>
        {/* Path */}
        <div className="flex items-center py-2">
          <p className="flex items-center text-[15px] text-wrap sm:text-base text-black sm:mx-2 capitalize">
            <Link href={"/"} className="text-black font-semibold">
              Home
            </Link>
            <span className="text-xl mx-1"> / </span>
            <span className="text-gray-500 font-semibold"> SHOP</span>
          </p>
        </div>

        {/* Filter & Sort */}
        <div className="container mx-auto flex justify-between my-2 sm:px-5">
          <div className="flex justify-between items-center">
            <button
              onClick={toggleDrawer}
              className="flex items-center gap-2 border border-black px-2 sm:px-4 py-0.5 rounded-md cursor-pointer font-medium text-black lg:hidden"
            >
              Filter
            </button>
          </div>
          <div className="flex items-center gap-x-1 ml-1">
            <span className="text-xs">Sort By : </span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="text-sm rounded-md border border-gray-200 px-1 py-1 focus:border-none w-[150px] md:w-[190px] focus:ring-1 focus:ring-blue-400"
            >
              <option value="">Default</option>
              <option value="asc">Low to High</option>
              <option value="desc">High to Low</option>
            </select>
          </div>
        </div>

        <div className="container mx-auto">
          <div className="lg:flex gap-5 my-5 sm:px-4">
            <div className="w-1/4 hidden lg:block">
              <FilterSidebar
                sideFilterData={sideFilterData}
                selectedFilters={selectedFilters}
                setSelectedFilters={setSelectedFilters}
                input_min_price={1}
                input_max_price={sideFilterData?.maxPriceRange ?? 5000}
              />
            </div>
            <div className="w-full px-1">
              <FilterContent
                sortedData={sortedData}
                isLoading={false}
                data={{ data: demoProducts, totalData: demoProducts.length }}
                limit={limit}
                page={page}
                setPage={setPage}
                setLimit={setLimit}
                startIndex={startIndex}
                endIndex={endIndex}
                settingLoading={false}
                settingsData={{ data: [{}] }}
              />
            </div>
          </div>
        </div>

        {/* Filter drawer */}
        <div
          className={`lg:hidden fixed inset-y-0 left-0 z-40 bg-white border-r-2 border-gray-300 w-[270px] min-h-screen overflow-y-auto transition-transform duration-500 transform ${
            isDrawerOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <button
            className="absolute right-2 top-2 items-end"
            onClick={toggleDrawer}
          >
            <IoMdClose className="p-1 text-2xl bg-gray-100 shadow-md rounded-full" />
          </button>
          <div className="block lg:hidden px-2 mt-10">
            <FilterSidebar
              sideFilterData={sideFilterData}
              selectedFilters={selectedFilters}
              setSelectedFilters={setSelectedFilters}
              input_min_price={1}
              input_max_price={sideFilterData?.maxPriceRange ?? 5000}
            />
          </div>
        </div>
      </Container>
    </div>
  );
};

export default FilterPage;
