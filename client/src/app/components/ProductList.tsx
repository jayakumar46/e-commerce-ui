import { ProductsType } from "@/types";
import Categories from "./Categories";
import ProductCard from "./ProductCard";
import Link from "next/link";
import Filter from "./Filter";

//Temporary
const products: ProductsType = [
  {
    id: 1,
    name: "Product Name 1",
    shortDescription:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quibusdam velit odio culpa numquam ut! Necessitatibus dolorem similique asperiores adipisci exercitationem?",
    description:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quibusdam velit odio culpa numquam ut!",
    price: 299.36,
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["gray", "purple", "green"],
    images: {
      gray: "/products/1g.png",
      purple: "/products/1p.png",
      green: "/products/1gr.png",
    },
  },
  {
    id: 2,
    name: "Product Name 2",
    shortDescription:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quibusdam velit odio culpa numquam ut! Necessitatibus dolorem similique asperiores adipisci exercitationem?",
    description:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quibusdam velit odio culpa numquam ut!",
    price: 399.12,
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["gray", "green"],
    images: {
      gray: "/products/2g.png",
      green: "/products/2gr.png",
    },
  },
  {
    id: 3,
    name: "Product Name 3",
    shortDescription:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quibusdam velit odio culpa numquam ut! Necessitatibus dolorem similique asperiores adipisci exercitationem?",
    description:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quibusdam velit odio culpa numquam ut!",
    price: 359.11,
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["blue", "black", "green"],
    images: {
      blue: "/products/3b.png",
      black: "/products/3bl.png",
      green: "/products/3gr.png",
    },
  },
  {
    id: 4,
    name: "Product Name 4",
    shortDescription:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quibusdam velit odio culpa numquam ut! Necessitatibus dolorem similique asperiores adipisci exercitationem?",
    description:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quibusdam velit odio culpa numquam ut!",
    price: 299.0,
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["pink", "white"],
    images: {
      pink: "/products/4p.png",
      white: "/products/4w.png",
    },
  },
  {
    id: 5,
    name: "Product Name 5",
    shortDescription:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quibusdam velit odio culpa numquam ut! Necessitatibus dolorem similique asperiores adipisci exercitationem?",
    description:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quibusdam velit odio culpa numquam ut!",
    price: 499.57,
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["black", "orange", "red"],
    images: {
      black: "/products/5bl.png",
      orange: "/products/5o.png",
      red: "/products/5r.png",
    },
  },
  {
    id: 6,
    name: "Product Name 6",
    shortDescription:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quibusdam velit odio culpa numquam ut! Necessitatibus dolorem similique asperiores adipisci exercitationem?",
    description:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quibusdam velit odio culpa numquam ut!",
    price: 599.55,
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["gray", "white"],
    images: {
      gray: "/products/6g.png",
      white: "/products/6w.png",
    },
  },
  {
    id: 7,
    name: "Product Name 7",
    shortDescription:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quibusdam velit odio culpa numquam ut! Necessitatibus dolorem similique asperiores adipisci exercitationem?",
    description:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quibusdam velit odio culpa numquam ut!",
    price: 299.0,
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["gray", "pink"],
    images: {
      gray: "/products/7g.png",
      pink: "/products/7p.png",
    },
  },
  {
    id: 8,
    name: "Product Name 8",
    shortDescription:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quibusdam velit odio culpa numquam ut! Necessitatibus dolorem similique asperiores adipisci exercitationem?",
    description:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quibusdam velit odio culpa numquam ut!",
    price: 299.0,
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["blue", "green"],
    images: {
      blue: "/products/8b.png",
      green: "/products/8gr.png",
    },
  },
];
const ProductList = ({ category,params }: { category: string,params:"homepage" | "products" }) => {
  
  return (
    <div className="w-full">
      <Categories />
      {params==="products"&&<Filter/>}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-12">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      <Link href={category ? `/products/?category=${category}` : "/products"} className="flex justify-end mt-4 underline text-sm text-gray-500">
        View all Products
      </Link>
    </div>
  );
};

export default ProductList;
