import ProductCard from "./ProductCard";
import productChair from "@/assets/product-chair-1.jpg";
import productTable from "@/assets/product-table-1.jpg";
import productVase from "@/assets/product-vase-1.jpg";
import productLamp from "@/assets/product-lamp-1.jpg";
import productSofa from "@/assets/product-sofa-1.jpg";

const products = [
  { image: productChair, name: "Sculptural Wing Chair", designer: "Viso Project", price: "$4,800" },
  { image: productTable, name: "Arca Coffee Table", designer: "Studio Zeren", price: "$3,200" },
  { image: productVase, name: "Ondula Vessel", designer: "Natalia Criado", price: "$1,450" },
  { image: productLamp, name: "Teardrop Floor Lamp", designer: "Apparatus", price: "$2,900" },
];

const ProductGrid = () => {
  return (
    <div className="px-6 md:px-12 lg:px-24 pb-16 md:pb-24">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
        {products.map((product) => (
          <ProductCard key={product.name} {...product} />
        ))}
      </div>
    </div>
  );
};

export default ProductGrid;
