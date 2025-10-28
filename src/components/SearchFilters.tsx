import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { Search, SlidersHorizontal } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useState } from "react";

interface SearchFiltersProps {
  onSearch?: (filters: {
    keyword: string;
    propertyType: string;
    location: string;
    beds: number;
    baths: number;
    priceRange: number[];
    amenities: string[];
  }) => void;
}

const SearchFilters = ({ onSearch }: SearchFiltersProps) => {
  const [keyword, setKeyword] = useState("");
  const [propertyType, setPropertyType] = useState("");
  const [location, setLocation] = useState("");
  const [beds, setBeds] = useState(0);
  const [baths, setBaths] = useState(0);
  const [priceRange, setPriceRange] = useState([200, 2500000]);
  const [amenities, setAmenities] = useState<string[]>([]);

  const handleSearch = () => {
    if (onSearch) {
      onSearch({
        keyword,
        propertyType,
        location,
        beds,
        baths,
        priceRange,
        amenities,
      });
    }
  };

  return (
    <div className="bg-card p-6 rounded-lg shadow-lg">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 items-end">
        <div className="lg:col-span-2">
          <Input
            placeholder="Enter keyword, city, or neighborhood..."
            className="h-12 bg-background"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
          />
        </div>

        <Select value={propertyType} onValueChange={setPropertyType}>
          <SelectTrigger className="h-12 bg-background">
            <SelectValue placeholder="Property Type" />
          </SelectTrigger>
          <SelectContent className="bg-popover">
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="apartment">Apartment</SelectItem>
            <SelectItem value="condo">Condo</SelectItem>
            <SelectItem value="house">Single Family Home</SelectItem>
            <SelectItem value="villa">Villa</SelectItem>
            <SelectItem value="studio">Studio</SelectItem>
          </SelectContent>
        </Select>

        <Select value={location} onValueChange={setLocation}>
          <SelectTrigger className="h-12 bg-background">
            <SelectValue placeholder="Location" />
          </SelectTrigger>
          <SelectContent className="bg-popover">
            <SelectItem value="all">All Locations</SelectItem>
            <SelectItem value="newyork">New York</SelectItem>
            <SelectItem value="losangeles">Los Angeles</SelectItem>
            <SelectItem value="chicago">Chicago</SelectItem>
            <SelectItem value="miami">Miami</SelectItem>
          </SelectContent>
        </Select>

        <div className="flex gap-2">
          <Button variant="accent" size="lg" className="h-12 flex-1" onClick={handleSearch}>
            <Search className="mr-2 h-5 w-5" />
            Search
          </Button>

          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="h-12 w-12">
                <SlidersHorizontal className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent className="bg-card overflow-y-auto">
              <SheetHeader>
                <SheetTitle>Advanced Filters</SheetTitle>
              </SheetHeader>
              
              <div className="mt-6 space-y-6">
                {/* Bedrooms */}
                <div>
                  <label className="text-sm font-medium mb-3 block">Bedrooms</label>
                  <div className="grid grid-cols-4 gap-2">
                    {[1, 2, 3, 4].map((num) => (
                      <Button
                        key={num}
                        variant={beds === num ? "default" : "outline"}
                        className="h-10"
                        onClick={() => setBeds(beds === num ? 0 : num)}
                      >
                        {num}+
                      </Button>
                    ))}
                  </div>
                </div>

                {/* Bathrooms */}
                <div>
                  <label className="text-sm font-medium mb-3 block">Bathrooms</label>
                  <div className="grid grid-cols-4 gap-2">
                    {[1, 2, 3, 4].map((num) => (
                      <Button
                        key={num}
                        variant={baths === num ? "default" : "outline"}
                        className="h-10"
                        onClick={() => setBaths(baths === num ? 0 : num)}
                      >
                        {num}+
                      </Button>
                    ))}
                  </div>
                </div>

                {/* Price Range */}
                <div>
                  <label className="text-sm font-medium mb-3 block">
                    Price Range: ${priceRange[0].toLocaleString()} - ${priceRange[1].toLocaleString()}
                  </label>
                  <Slider
                    value={priceRange}
                    onValueChange={setPriceRange}
                    min={200}
                    max={2500000}
                    step={1000}
                    className="mt-2"
                  />
                </div>

                {/* Amenities */}
                <div>
                  <label className="text-sm font-medium mb-3 block">Amenities</label>
                  <div className="space-y-3">
                    {[
                      "Air Conditioning",
                      "Swimming Pool",
                      "Gym",
                      "Parking",
                      "WiFi",
                      "Balcony",
                    ].map((amenity) => (
                      <div key={amenity} className="flex items-center gap-2">
                        <Checkbox
                          id={amenity}
                          checked={amenities.includes(amenity)}
                          onCheckedChange={(checked) => {
                            if (checked) {
                              setAmenities([...amenities, amenity]);
                            } else {
                              setAmenities(amenities.filter((a) => a !== amenity));
                            }
                          }}
                        />
                        <label htmlFor={amenity} className="text-sm cursor-pointer">
                          {amenity}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>

                <Button variant="accent" className="w-full" onClick={handleSearch}>
                  Apply Filters
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </div>
  );
};

export default SearchFilters;
