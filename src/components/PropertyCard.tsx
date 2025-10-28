import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Bed, Bath, Maximize, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface PropertyCardProps {
  id: number;
  images: string[];
  title: string;
  description: string;
  price: string;
  beds: number;
  baths: number;
  sqft: number;
  status: "rent" | "sale" | "featured";
  className?: string;
}

const PropertyCard = ({
  id,
  images,
  title,
  description,
  price,
  beds,
  baths,
  sqft,
  status,
  className,
}: PropertyCardProps) => {
  const navigate = useNavigate();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const getBadgeVariant = () => {
    switch (status) {
      case "featured":
        return "bg-featured text-featured-foreground";
      case "rent":
        return "bg-rent text-rent-foreground";
      case "sale":
        return "bg-sale text-sale-foreground";
      default:
        return "bg-featured text-featured-foreground";
    }
  };

  const getStatusText = () => {
    switch (status) {
      case "featured":
        return "FEATURED";
      case "rent":
        return "FOR RENT";
      case "sale":
        return "FOR SALE";
      default:
        return "FEATURED";
    }
  };

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const goToImage = (index: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex(index);
  };

  return (
    <div
      className={cn(
        "group bg-card rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer",
        className
      )}
      onClick={() => navigate(`/property/${id}`)}
    >
      {/* Image Carousel */}
      <div className="relative overflow-hidden h-64">
        {/* Main Image */}
        <div className="relative w-full h-full">
          {images.map((image, index) => (
            <img
              key={index}
              src={image}
              alt={`${title} - View ${index + 1}`}
              className={cn(
                "absolute inset-0 w-full h-full object-cover transition-opacity duration-500",
                index === currentImageIndex ? "opacity-100" : "opacity-0"
              )}
            />
          ))}
        </div>

        {/* Navigation Buttons */}
        {images.length > 1 && (
          <>
            <Button
              variant="secondary"
              size="icon"
              className="absolute left-2 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity h-8 w-8 bg-card/90 hover:bg-card"
              onClick={prevImage}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="secondary"
              size="icon"
              className="absolute right-2 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity h-8 w-8 bg-card/90 hover:bg-card"
              onClick={nextImage}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </>
        )}

        {/* Status Badge */}
        <Badge className={cn("absolute top-4 left-4 font-semibold", getBadgeVariant())}>
          {getStatusText()}
        </Badge>

        {/* Image Indicators */}
        {images.length > 1 && (
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5">
            {images.map((_, index) => (
              <button
                key={index}
                onClick={(e) => goToImage(index, e)}
                className={cn(
                  "h-1.5 rounded-full transition-all",
                  index === currentImageIndex
                    ? "w-6 bg-primary-foreground"
                    : "w-1.5 bg-primary-foreground/50 hover:bg-primary-foreground/75"
                )}
                aria-label={`View image ${index + 1}`}
              />
            ))}
          </div>
        )}

        {/* Image Counter */}
        {images.length > 1 && (
          <div className="absolute top-4 right-4 bg-card/90 text-card-foreground px-2 py-1 rounded text-xs font-medium">
            {currentImageIndex + 1} / {images.length}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
            {title}
          </h3>
          <span className="text-2xl font-bold text-primary">{price}</span>
        </div>

        <p className="text-muted-foreground mb-4 line-clamp-2">{description}</p>

        {/* Property Features */}
        <div className="flex items-center gap-4 text-sm text-muted-foreground border-t pt-4">
          <div className="flex items-center gap-1">
            <Bed className="h-4 w-4" />
            <span>{beds} Beds</span>
          </div>
          <span>-</span>
          <div className="flex items-center gap-1">
            <Bath className="h-4 w-4" />
            <span>{baths} Baths</span>
          </div>
          <span>-</span>
          <div className="flex items-center gap-1">
            <Maximize className="h-4 w-4" />
            <span>{sqft} Sq Ft</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;
