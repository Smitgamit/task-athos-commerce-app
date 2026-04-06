export default function ProductCard({ name, price, image, msrp }) {
  return (
    <div className="w-[260px] rounded-2xl bg-white/80 backdrop-blur-md shadow-lg p-4 flex flex-col justify-between">
      <div className="bg-white rounded-xl p-4 flex justify-center items-center h-[200px]">
        <img src={image} alt="product" className="h-full object-contain" />
      </div>
      <h3 className="mt-4 text-gray-700 text-sm font-medium">{name}</h3>
      <div className="mt-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-black-400">${price}</span>
          {msrp > price && (
            <span className="text-red-400 line-through">${msrp}</span>
          )}
        </div>
        <button className="w-10 h-10 rounded-full bg-green-500 text-white text-xl flex items-center justify-center shadow-md hover:bg-green-600">
          +
        </button>
      </div>
    </div>
  );
}
