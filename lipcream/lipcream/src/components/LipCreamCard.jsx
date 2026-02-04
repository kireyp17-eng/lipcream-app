export default function LipCreamCard({ data, onDelete }) {
  return (
    <div className="card">
      <div className="shade-circle" style={{ backgroundColor: data.shadeColor }}></div>
      <h2>{data.name}</h2>
      <p>Shade: {data.shade}</p>
      <p>Harga: Rp {data.price.toLocaleString()}</p>
      <span className="badge">Lipcream</span>

      <div className="card-actions">
        <button>Edit</button>
        <button onClick={onDelete}>Hapus</button>
      </div>
    </div>
  );
}
