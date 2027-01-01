export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
}

const products: Product[] = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 1999,
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400",
  },
  {
    id: 2,
    name: "Smart Watch",
    price: 2499,
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400",
  },
  {
    id: 3,
    name: "Wireless Mouse",
    price: 599,
    image:
      "https://images.unsplash.com/photo-1527814050087-3793815479db?w=400",
  },
  {
    id: 4,
    name: "Keyboard",
    price: 1299,
    image:
      "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400",
  },
  {
    id: 5,
    name: "Laptop Stand",
    price: 899,
    image:
      "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400",
  },
];

export default products;