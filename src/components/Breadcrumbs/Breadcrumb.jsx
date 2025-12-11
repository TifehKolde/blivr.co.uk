import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function Breadcrumb({ items, textColor = "text-gray-500", hoverColor = "hover:text-gray-300" }) {
  return (
    <nav className={`flex flex-wrap items-center text-sm mb-6 gap-1 sm:gap-2`}>
      {items.map((item, index) => (
        <span key={index} className="flex items-center gap-1">
          {item.path ? (
           <Link
           to={item.path}
           className={`${item.color || textColor} ${hoverColor} whitespace-nowrap`}
         >
           {item.label}
         </Link>
         
          ) : (
            <span className={`${item.color || "text-gray-500"}`}>{item.label}
            </span>
          )}
          {index < items.length - 1 && <ChevronRight className={`w-4 h-4 ${textColor}`} />}
        </span>
      ))}
    </nav>
  );
}
