function ProductCard(props) {
  return (
    <article className="card">
      <h2>{props.name}</h2>

      <p>
        <strong>Đơn giá:</strong> {props.price.toLocaleString('vi-VN')} ₫
      </p>

      <p>
        <strong>Mô tả:</strong> {props.description}
      </p>

      <p>
        <strong>Loại sản phẩm:</strong> {props.category}
      </p>

      <button
        type="button"
        className="card-select-btn"
        onClick={props.onSelect}
      >
        Chọn sản phẩm
      </button>
    </article>
  );
}

export default ProductCard;
