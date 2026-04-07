import { useEffect } from "react";
import "./App.css";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts, nextPage, prevPage } from "./features/productSlice";
import Header from "./components/Header";
import PaginationComponent from "./components/Pagination";
import ProductCard from "./components/ProductCard";

function App() {
  const { productsData, pagination, searchText, sort, filter } = useSelector(
    (state) => state.products,
  );
  const dispatch = useDispatch();

  const nextPageHandler = () => {
    dispatch(nextPage());
  };
  const prevPageHandler = () => {
    dispatch(prevPage());
  };

  useEffect(() => {
    dispatch(fetchProducts());
  }, [pagination.currentPage, searchText, sort, filter.value]);

  return (
    <>
      <div className="container"></div>
      <Header />
      <PaginationComponent
        pagination={pagination}
        prevPageHandler={prevPageHandler}
        nextPageHandler={nextPageHandler}
      />

      <div className="products-container">
        {productsData.length > 0 ? (
          productsData?.map(({ id, title, price, thumbnailImageUrl, msrp }) => (
            <ProductCard
              key={id}
              name={title}
              price={price}
              image={thumbnailImageUrl}
              msrp={msrp || ""}
            />
          ))
        ) : (
          <div>
            <h2>No Records Found!</h2>
          </div>
        )}
      </div>
      <PaginationComponent
        pagination={pagination}
        prevPageHandler={prevPageHandler}
        nextPageHandler={nextPageHandler}
      />
    </>
  );
}

export default App;
