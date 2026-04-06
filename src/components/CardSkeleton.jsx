import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

function CardSkeleton() {
  return (
    <div className="border rounded-lg p-4 shadow-sm">
      <Skeleton height={180} className="mb-4" />
      <Skeleton height={20} width="70%" className="mb-2" />
      <Skeleton count={2} className="mb-4" />
      <Skeleton height={36} width={100} />
    </div>
  );
}

export default CardSkeleton;
