import { Label } from "./ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Slider } from "./ui/slider";

interface SearchFiltersProps {
  filters: {
    minPrice: number;
    maxPrice: number;
    bedrooms: number;
    bathrooms: number;
    propertyType: string;
    sortBy: string;
  };
  onFiltersChange: (filters: any) => void;
}

export function SearchFilters({ filters, onFiltersChange }: SearchFiltersProps) {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 mb-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Price Range */}
        <div>
          <Label className="mb-3 block">
            Price Range: ${(filters.minPrice / 1000).toFixed(0)}K - $
            {(filters.maxPrice / 1000).toFixed(0)}K
          </Label>
          <Slider
            min={0}
            max={2000000}
            step={50000}
            value={[filters.minPrice, filters.maxPrice]}
            onValueChange={(value) =>
              onFiltersChange({
                ...filters,
                minPrice: value[0],
                maxPrice: value[1],
              })
            }
            className="mt-2"
          />
        </div>

        {/* Bedrooms */}
        <div>
          <Label className="mb-3 block">Bedrooms</Label>
          <Select
            value={filters.bedrooms.toString()}
            onValueChange={(value) =>
              onFiltersChange({ ...filters, bedrooms: parseInt(value) })
            }
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="0">Any</SelectItem>
              <SelectItem value="1">1+</SelectItem>
              <SelectItem value="2">2+</SelectItem>
              <SelectItem value="3">3+</SelectItem>
              <SelectItem value="4">4+</SelectItem>
              <SelectItem value="5">5+</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Bathrooms */}
        <div>
          <Label className="mb-3 block">Bathrooms</Label>
          <Select
            value={filters.bathrooms.toString()}
            onValueChange={(value) =>
              onFiltersChange({ ...filters, bathrooms: parseInt(value) })
            }
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="0">Any</SelectItem>
              <SelectItem value="1">1+</SelectItem>
              <SelectItem value="2">2+</SelectItem>
              <SelectItem value="3">3+</SelectItem>
              <SelectItem value="4">4+</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Property Type */}
        <div>
          <Label className="mb-3 block">Property Type</Label>
          <Select
            value={filters.propertyType}
            onValueChange={(value) =>
              onFiltersChange({ ...filters, propertyType: value })
            }
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="Single Family">Single Family</SelectItem>
              <SelectItem value="Condo">Condo</SelectItem>
              <SelectItem value="Townhouse">Townhouse</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Sort */}
      <div className="mt-6 pt-6 border-t border-gray-200">
        <div className="flex items-center gap-4">
          <Label>Sort By:</Label>
          <Select
            value={filters.sortBy}
            onValueChange={(value) =>
              onFiltersChange({ ...filters, sortBy: value })
            }
          >
            <SelectTrigger className="w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="newest">Newest First</SelectItem>
              <SelectItem value="price-low">Price: Low to High</SelectItem>
              <SelectItem value="price-high">Price: High to Low</SelectItem>
              <SelectItem value="sqft">Square Footage</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
}
