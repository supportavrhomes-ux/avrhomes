import {
  Building2,
  Bus,
  GraduationCap,
  Hospital,
  Landmark,
  ShoppingBag,
  ShoppingCart,
  TrainFront,
  Utensils,
} from 'lucide-react';
import { EXPLORER_CATEGORIES } from '../../data/projects/locations';
import type { LocationCategoryId } from '../../types/locationExplorer';

function ExplorerCategoryIcon({
  id,
  className = 'h-4 w-4 stroke-[1.5]',
}: {
  id: LocationCategoryId;
  className?: string;
}) {
  switch (id) {
    case 'schools':
      return <GraduationCap className={className} />;
    case 'hospitals':
      return <Hospital className={className} />;
    case 'shopping_malls':
      return <ShoppingBag className={className} />;
    case 'supermarkets':
      return <ShoppingCart className={className} />;
    case 'metro_stations':
      return <TrainFront className={className} />;
    case 'bus_terminals':
      return <Bus className={className} />;
    case 'it_parks':
      return <Building2 className={className} />;
    case 'restaurants':
      return <Utensils className={className} />;
    case 'banks':
      return <Landmark className={className} />;
  }
}

interface CategorySelectorProps {
  activeCategory: LocationCategoryId;
  onSelectCategory: (categoryId: LocationCategoryId) => void;
  disabled?: boolean;
}

export function CategorySelector({
  activeCategory,
  onSelectCategory,
  disabled = false,
}: CategorySelectorProps) {
  return (
    <div className="w-full overflow-x-auto pb-1">
      <div
        role="tablist"
        aria-label="Explore nearby amenity categories"
        className="flex lg:grid lg:grid-cols-9 min-w-max lg:min-w-0 border-t border-l border-[#D8C8B3]"
      >
        {EXPLORER_CATEGORIES.map((category) => {
          const isSelected = category.id === activeCategory;
          return (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              disabled={disabled}
              onClick={() => onSelectCategory(category.id)}
              className={`group flex flex-col items-center justify-center gap-2 px-4 py-3.5 text-center border-r border-b border-[#D8C8B3] transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#A65F45] disabled:opacity-60 disabled:cursor-not-allowed ${
                isSelected
                  ? 'bg-[#292B27] text-[#FFFFFF]'
                  : 'bg-[#FFFFFF] text-[#292B27] hover:bg-[#FAF8F4]'
              }`}
            >
              <ExplorerCategoryIcon
                id={category.id}
                className={`h-4 w-4 stroke-[1.5] transition-colors ${
                  isSelected ? 'text-[#D8C8B3]' : 'text-[#A65F45]'
                }`}
              />
              <span className="text-[11px] font-medium uppercase tracking-[0.11em] leading-tight whitespace-nowrap">
                {category.shortLabel}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
