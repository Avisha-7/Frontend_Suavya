interface ProductCardProps {
  image: string;
  name: string;
  designer: string;
  price: string;
}

const ProductCard = ({ image, name, designer, price }: ProductCardProps) => {
  return (
    <a href="#" className="group block">
      <div className="aspect-square overflow-hidden bg-secondary mb-4">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
          width={800}
          height={800}
        />
      </div>
      <div className="text-center">
        <p className="font-body text-xs tracking-luxury uppercase text-muted-foreground mb-1">
          {designer}
        </p>
        <h3 className="font-display text-lg md:text-xl text-foreground mb-1">
          {name}
        </h3>
        <p className="font-body text-sm text-foreground">
          {price}
        </p>
      </div>
    </a>
  );
};

export default ProductCard;
