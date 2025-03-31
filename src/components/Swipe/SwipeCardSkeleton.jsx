import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faImage } from "@fortawesome/free-solid-svg-icons";

/**
 * SwipeCardSkeleton component
 * @returns {JSX.Element} SwipeCardSkeleton
 */
export default function SwipeCardSkeleton() {
  return (
    <div className="relative flex flex-col my-6 bg-white dark:bg-gray-800 shadow-sm border border-slate-200 dark:border-gray-700 rounded-lg w-96 h-144">
      <div className="p-4">
        <div className="h-6 bg-gray-300 dark:bg-gray-700 rounded w-1/2 mb-2 mt-1 animate-pulse"></div>
        {/* Title */}
        <div className="flex justify-between mb-2 mt-1">
          {/* Datas */}
          <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-1/4 animate-pulse"></div>
          <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-2/5 animate-pulse"></div>
        </div>
        <div className="flex justify-between mb-2 mt-1">
          <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-1/4 animate-pulse"></div>
          <div className="h-10 bg-gray-300 dark:bg-gray-700 rounded w-3/5 mb-2 animate-pulse"></div>
        </div>
      </div>
      <div className="relative h-56 m-2.5 overflow-hidden text-white rounded-md animate-pulse flex items-center justify-center bg-gray-300 dark:bg-gray-700">
        {/* Placeholder for image or map */}
        <FontAwesomeIcon icon={faImage} size="3x" className="text-gray-500" />
      </div>
      <div className="p-4">
        <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-full mb-2 mt-1 animate-pulse"></div>
        <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-full mb-2 mt-1 animate-pulse"></div>
        <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-5/6 mb-1 animate-pulse"></div>
      </div>
      <div className="px-4 pb-4 pt-0 mt-2 flex justify-around">
        <div className="rounded-full bg-gray-300 dark:bg-gray-700 w-16 h-16 animate-pulse"></div>
        <div className="rounded-full bg-gray-300 dark:bg-gray-700 w-16 h-16 animate-pulse"></div>
      </div>
    </div>
  );
}
