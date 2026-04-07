import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  filterProducts,
  pageReset,
  searchProducts,
  sortingProducts,
  subFilterProducts,
} from "../features/productSlice";
import { LOGO_URL } from "../utils/API_URL";

const Header = () => {
  const { sortingList, filterList, subFilterList } = useSelector(
    (state) => state.products,
  );
  //   console.log("filterList", filterList);
  const [searchText, setSearchText] = useState("");
  const [selectedItem, setSelectedItem] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("");
  const [selectedSubFilter, setSelectedSubFilter] = useState("");

  const dispatch = useDispatch();

  const changeSearchText = (e) => {
    setSearchText(e.target.value);
  };

  const handleSubmitText = () => {
    dispatch(searchProducts(searchText.toLowerCase()));
    dispatch(pageReset(1));
  };
  const clearText = () => {
    dispatch(searchProducts(""));
    setSearchText("");
    dispatch(pageReset(1));
  };
  const handleChangeDropDown = (event) => {
    dispatch(pageReset(1));
    if (event.target.value == "") {
      dispatch(sortingProducts({}));
      setSelectedItem("");
    } else {
      const sortArr = event.target.value.split(",");
      dispatch(sortingProducts({ direction: sortArr[0], field: sortArr[1] }));
      setSelectedItem(event.target.value);
    }
  };
  const clearSorting = () => {
    dispatch(sortingProducts({}));
    dispatch(pageReset(1));
    setSelectedItem("");
  };

  const handleChangeFilter = (e) => {
    if (e.target.value == "") {
      setSelectedFilter("");
      dispatch(subFilterProducts({}));
      setSelectedSubFilter("");
    } else {
      const selectedFilterItem = e.target.value;
      const selectedItem = filterList.find(
        (item) => item.field === selectedFilterItem,
      );
      // console.log("find", selectedItem.values);
      setSelectedFilter(selectedFilterItem);
      dispatch(subFilterProducts(selectedItem.values));
      setSelectedSubFilter("");
    }
  };

  const handleChangeSubFilter = (e) => {
    dispatch(pageReset(1));
    if (e.target.value == "") {
      dispatch(filterProducts({}));
      setSelectedSubFilter("");
    } else {
      const subFilterValue = e.target.value;
      setSelectedSubFilter(e.target.value);
      dispatch(
        filterProducts({ field_name: selectedFilter, value: subFilterValue }),
      );
    }
  };
  const clearAllFilter = () => {
    dispatch(pageReset(1));
    dispatch(subFilterProducts([]));
    dispatch(filterProducts({}));
    setSelectedFilter("");
    setSelectedSubFilter("");
  };
  return (
    <div className="header">
      <div className="logo">
        <img src={LOGO_URL} />
      </div>
      <nav>
        <input
          className="search-text"
          type="text"
          value={searchText}
          onChange={(e) => changeSearchText(e)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              handleSubmitText();
            }
          }}
          placeholder="Search Products"
        />
        {searchText.length > 0 && (
          <span className="clear-text" onClick={clearText}>
            x
          </span>
        )}
        <button className="app-button" onClick={handleSubmitText}>
          Search
        </button>
        SortBy :{" "}
        <select
          className="sort-option"
          value={selectedItem}
          onChange={handleChangeDropDown}
        >
          <option value="">All</option>
          {sortingList?.map((item, index) => (
            <option key={index} value={`${item.direction},${item.field}`}>
              {item.label.toUpperCase()}
            </option>
          ))}
        </select>
        <button className="app-button" onClick={clearSorting}>
          Clear Sorting
        </button>
        Filter :{" "}
        <select
          className="sort-option"
          value={selectedFilter}
          onChange={handleChangeFilter}
        >
          <option value="">All</option>
          {filterList?.map((item, index) => (
            <option key={index} value={`${item.field}`}>
              {item.label.toUpperCase()}
            </option>
          ))}
        </select>
        {/* <button className="app-button" onClick={clearSorting}>
          Clear
        </button> */}
        {subFilterList?.length > 0 && (
          <>
            {" "}
            Sub Filter :{" "}
            <select
              className="sort-option"
              value={selectedSubFilter}
              onChange={handleChangeSubFilter}
            >
              <option value="">All</option>
              {subFilterList?.map((item, index) => (
                <option key={index} value={`${item.value}`}>
                  {item.label.toUpperCase()}
                </option>
              ))}
            </select>
            <button className="app-button" onClick={clearAllFilter}>
              Clear Filters
            </button>{" "}
          </>
        )}
      </nav>
    </div>
  );
};

export default Header;
