import { useEffect } from "react";
import "./App.css";
import Header from "./components/Header";
import ProductCard from "./components/ProductCard";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts, nextPage, prevPage } from "./features/productSlice";
import PaginationComponent from "./components/Pagination";
import CardSkeleton from "./components/CardSkeleton";

function App() {
  const { productsData, pagination, searchText, isLoading } = useSelector(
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
  }, [pagination.currentPage, searchText]);
  return (
    <>
      <div className="p-6">
        <Header />
        <PaginationComponent
          pagination={pagination}
          prevPageHandler={prevPageHandler}
          nextPageHandler={nextPageHandler}
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {isLoading ? (
            Array(8)
              .fill(0)
              .map((_, i) => <CardSkeleton key={i} />)
          ) : productsData.length > 0 ? (
            productsData?.map(
              ({ id, name, price, thumbnailImageUrl, msrp }) => (
                <ProductCard
                  key={id}
                  name={name}
                  price={price}
                  image={thumbnailImageUrl}
                  msrp={msrp || ""}
                />
              ),
            )
          ) : (
            <div className="flex items-center justify-center w-[260px] h-[150px] rounded-2xl">
              <h2 className="text-center">No Records Found!</h2>
            </div>
          )}
        </div>
        <PaginationComponent
          pagination={pagination}
          prevPageHandler={prevPageHandler}
          nextPageHandler={nextPageHandler}
        />
      </div>
    </>
  );
}

export default App;
