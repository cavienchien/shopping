import { useState } from 'react';
import ProductCard from './components/ProductCard';
import './App.css';

const products = [
  {
    id: 'SP01',
    name: 'Laptop Dell XPS 13',
    price: 28990000,
    description: 'Màn hình 13.4 inch FHD+, RAM 16GB, SSD 512GB, mỏng nhẹ.',
    category: 'Laptop',
  },
  {
    id: 'SP02',
    name: 'Chuột không dây Logitech MX Master 3S',
    price: 2490000,
    description: 'Cảm biến 8000 DPI, nút bấm êm, con lăn điện từ mượt mà.',
    category: 'Phụ kiện',
  },
  {
    id: 'SP03',
    name: 'Bàn phím cơ Keychron K2 Pro',
    price: 2290000,
    description: 'Layout 75% gọn gàng, hỗ trợ Bluetooth và cáp USB-C.',
    category: 'Phụ kiện',
  },
  {
    id: 'SP04',
    name: 'Tai nghe Sony WH-1000XM5',
    price: 7990000,
    description: 'Chống ồn chủ động, âm thanh Hi-Res Audio, pin 30 giờ.',
    category: 'Âm thanh',
  },
];

function App() {
  const [totalPrice, setTotalPrice] = useState(0);
  const [selectedCount, setSelectedCount] = useState(0);

  const handleSelectProduct = (price) => {
    setTotalPrice((prev) => prev + price);
    setSelectedCount((prev) => prev + 1);
  };

  const handleReset = () => {
    setTotalPrice(0);
    setSelectedCount(0);
  };

  return (
    <main className="shopping-app">
      <h1>Danh sách Sản phẩm</h1>

      <div className="total-bar">
        <button type="button" className="total-btn">
          Tổng tiền ({selectedCount} SP): {totalPrice.toLocaleString('vi-VN')} ₫
        </button>

        {selectedCount > 0 && (
          <button type="button" className="reset-btn" onClick={handleReset}>
            Xóa chọn
          </button>
        )}
      </div>

      <section className="product-grid">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            name={product.name}
            price={product.price}
            description={product.description}
            category={product.category}
            onSelect={() => handleSelectProduct(product.price)}
          />
        ))}
      </section>
    </main>
  );
}

export default App;
