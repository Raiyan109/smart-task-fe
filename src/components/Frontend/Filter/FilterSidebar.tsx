"use client";
import { useState } from "react";
import { Range } from "react-range";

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

interface SelectedFilters {
  filters: string[];
  min_price: number;
  max_price: number;
  brands: string[];
}

interface CategoryFilterProps {
  selectedFilters: SelectedFilters;
  setSelectedFilters: React.Dispatch<React.SetStateAction<SelectedFilters>>;
  input_min_price: number;
  input_max_price: number;
  sideFilterData: SideFilterData;
}

const FilterSidebar: React.FC<CategoryFilterProps> = ({
  selectedFilters,
  setSelectedFilters,
  input_min_price,
  input_max_price,
  sideFilterData,
}) => {
  const STEP = 2;
  const [values, setValues] = useState([
    selectedFilters.min_price,
    selectedFilters.max_price,
  ]);

  const handlePriceChange = (newRange: number[]) => {
    setValues(newRange);
    setSelectedFilters((prev) => ({
      ...prev,
      min_price: newRange[0],
      max_price: newRange[1],
    }));
  };

  const handleFilterChange = (filter_id: string) => {
    setSelectedFilters((prev) => ({
      ...prev,
      filters: prev.filters.includes(filter_id)
        ? prev.filters.filter((i) => i !== filter_id)
        : [...prev.filters, filter_id],
    }));
  };

  const handleBrandChange = (brand_id: string) => {
    setSelectedFilters((prev) => ({
      ...prev,
      brands: prev.brands.includes(brand_id)
        ? prev.brands.filter((i) => i !== brand_id)
        : [...prev.brands, brand_id],
    }));
  };

  return (
    <div className="px-2 sm:px-0">
      {/* Price Section */}
      <div className="mb-6">
        <p className="uppercase sm:inline-block border-b-2 border-[#a98153] relative z-10 bg-white text-[#6a6a6a] hidden text-xl">
          Filter By
        </p>
      </div>
      <div>
        <div className="w-full">
          <div className="relative font-bold">
            <span className="border-b-2 border-gray-300 absolute left-0 bottom-0 w-full z-0"></span>
            <p className="uppercase inline-block border-b-2 border-[#a98153] relative z-10 bg-white text-[#6a6a6a]">
              Price
            </p>
          </div>
          <div className="relative px-6 mt-5">
            {input_max_price >= 10 && (
              <Range
                step={STEP}
                min={input_min_price}
                max={input_max_price}
                values={values}
                onChange={handlePriceChange}
                renderTrack={({ props, children }) => (
                  <div
                    {...props}
                    className="w-full h-2 rounded-full relative bg-[#f5ac5d]"
                  >
                    {children}
                  </div>
                )}
                renderThumb={({ props }) => (
                  <div
                    {...props}
                    className="w-4 h-4 md:w-6 md:h-6 rounded-full shadow-md border-2 border-[#a98153] bg-[#46351f]"
                  />
                )}
              />
            )}
          </div>
          <div className="flex justify-center items-center py-4 mt-4 px-1">
            <input
              type="number"
              value={values[0]}
              readOnly
              disabled
              className="border border-black py-1 rounded-md text-center w-20 text-[#3A3A3A]"
            />
            <hr className="border-t-2 border-primary w-8 mx-2" />
            <input
              type="number"
              value={values[1]}
              readOnly
              disabled
              className="border border-black py-1 rounded-md text-center w-20 text-[#3A3A3A]"
            />
          </div>
        </div>
      </div>

      {/* Brand Selection */}
      <div className="mt-5">
        <div className="w-full mt-2">
          <div className="relative font-bold">
            <span className="border-b-2 border-gray-300 absolute left-0 bottom-0 w-full z-0"></span>
            <p className="uppercase inline-block border-b-2 border-[#a98153] relative z-10 bg-white text-[#6a6a6a]">
              Brands
            </p>
          </div>
          {sideFilterData.brands.map((brand) => (
            <label
              key={brand._id}
              className="flex items-center gap-2 py-2 cursor-pointer hover:bg-gray-100"
            >
              <input
                type="checkbox"
                checked={selectedFilters.brands.includes(brand._id)}
                onChange={() => handleBrandChange(brand._id)}
                className="form-checkbox h-4 w-4 text-orange-500"
              />
              <span className="text-[#3A3A3A] text-sm whitespace-nowrap overflow-hidden text-ellipsis flex items-center justify-center">
                {brand.brand_name}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Attribute Filters */}
      <div className="mt-5">
        {sideFilterData.attributes.map((attribute) => (
          <div key={attribute._id} className="w-full mt-2">
            <div className="relative font-bold">
              <span className="border-b-2 border-gray-300 absolute left-0 bottom-0 w-full z-0"></span>
              <p className="uppercase inline-block border-b-2 border-[#a98153] relative z-10 bg-white text-[#6a6a6a]">
                {attribute.attribute_name}
              </p>
            </div>
            <div>
              {attribute.attribute_values.map((attr) => (
                <label
                  key={attr._id}
                  className="flex items-center gap-2 py-2 cursor-pointer hover:bg-gray-100"
                >
                  <input
                    type="checkbox"
                    checked={selectedFilters.filters.includes(attr._id)}
                    onChange={() => handleFilterChange(attr._id)}
                    className="form-checkbox h-4 w-4 text-orange-500"
                  />
                  {attr.attribute_value_code && (
                    <span
                      className="w-5 h-5 inline-block rounded-full border border-gray-300 mr-1"
                      style={{ backgroundColor: attr.attribute_value_code }}
                    />
                  )}
                  <span className="text-[#3A3A3A] text-sm">
                    {attr.attribute_value_name}
                  </span>
                </label>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FilterSidebar;
