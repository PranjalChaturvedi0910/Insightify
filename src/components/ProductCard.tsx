import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Sparkles } from "lucide-react";

interface ProductCardProps {
  title: string;
  price: string;
  image: string;
  category: string;
  aiDescription?: string;
}

const ProductCard = ({ title, price, image, category, aiDescription }: ProductCardProps) => {
  return (
    <Card className="group overflow-hidden shadow-elevated hover:shadow-glow transition-all duration-300 hover:-translate-y-1 border-primary/10">
      <div className="aspect-square overflow-hidden bg-muted">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          onError={(e) => {
            e.currentTarget.src = "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&auto=format&fit=crop";
          }}
        />
      </div>
      <CardContent className="p-5">
        <div className="mb-2">
          <Badge variant="secondary" className="text-xs font-medium">
            {category}
          </Badge>
        </div>
        <h3 className="font-semibold text-lg mb-2 line-clamp-2 text-card-foreground">
          {title}
        </h3>
        {aiDescription && (
          <div className="mb-3 p-3 rounded-lg bg-primary/5 border border-primary/10">
            <div className="flex items-start gap-2">
              <Sparkles className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
              <p className="text-sm text-muted-foreground italic line-clamp-2">
                {aiDescription}
              </p>
            </div>
          </div>
        )}
        <div className="flex items-center justify-between mt-4">
          <span className="text-2xl font-bold gradient-primary bg-clip-text text-transparent">
            {price}
          </span>
        </div>
      </CardContent>
    </Card>
  );
};

export default ProductCard;
