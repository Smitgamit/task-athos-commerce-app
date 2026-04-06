import { useDispatch } from "react-redux";
import { searchProducts } from "../features/productSlice";
import { useState } from "react";

export default function Header() {
  const [searchText, setSearchText] = useState("");
  const dispatch = useDispatch();

  const changeSearchText = (e) => {
    setSearchText(e.target.value);
  };

  const handleSubmitText = () => {
    dispatch(searchProducts(searchText));
    // dispatch(nextPage(2)); --- I need do like or i don`t know
  };
  const clearText = () => {
    dispatch(searchProducts(""));
    setSearchText("");
  };
  /* Since I didn’t clearly understand the line below, I added page number 2 to the search request. */ /*
You'll be able to change the page by making another request to our Search API with the "page" parameter set to the page you'd like to request.
I've included a sample search request below that does a search for jeans and gets the 2nd page of results.
http://api.searchspring.net/api/search/search.json?siteId=scmq7n&q=jeans&resultsFormat=native&page=2
*/

  return (
    <div className="relative w-full">
      <div className="bg-[#e4caa5] h-[80px] flex items-center justify-between px-4 md:px-10">
        <div className="md:hidden text-2xl cursor-pointer">☰</div>
        <div className="hidden md:block w-[140px]" />
        <div className="hidden md:flex items-center gap-4 lg:gap-6">
          <div className="bg-[#f3f3f3] px-4 lg:px-6 py-2 rounded-full text-sm lg:text-base">
            Home Challenge - Athos Commerce
          </div>
        </div>

        <div className="flex items-center gap-2 md:gap-4">
          <div
            className="flex items-center bg-[#f3f3f3] px-3 md:px-5 py-2 rounded-full 
                          w-[120px] sm:w-[160px] md:w-[220px] transition-all"
          >
            <input
              onChange={(e) => changeSearchText(e)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleSubmitText();
                }
              }}
              value={searchText}
              placeholder="Search products"
              className="bg-transparent outline-none text-sm w-full"
            />
            <span
              onClick={handleSubmitText}
              className="text-sm md:text-base ml-1 cursor-pointer"
            >
              🔍
            </span>
            {searchText.length > 0 && (
              <span
                onClick={clearText}
                className="text-sm md:text-base ml-1 cursor-pointer"
              >
                x
              </span>
            )}
          </div>

          <div className="text-xl md:text-2xl cursor-pointer">🛒</div>
        </div>
      </div>

      <div className="absolute top-[-1px] left-4 md:left-6">
        <div className="w-[80px] h-[80px] rounded-full bg-white shadow-lg flex items-center justify-center">
          <img
            src="https://static.vecteezy.com/system/resources/thumbnails/023/654/784/small/golden-logo-template-free-png.png"
            alt="logo"
            className="rounded-full object-cover"
          />
        </div>
      </div>
    </div>
  );
}
