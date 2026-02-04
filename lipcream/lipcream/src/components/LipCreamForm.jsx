export default function LipCreamForm({ formData, setFormData, handleSubmit, onCancel }) {
  return (
    <div className="modal-overlay">
      <div className="modal">
        <h3>Tambah Lipcream</h3>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Nama Lipcream"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
          />
          <input
            type="text"
            placeholder="Shade"
            value={formData.shade}
            onChange={(e) => setFormData({ ...formData, shade: e.target.value })}
            required
          />
          <input
            type="number"
            placeholder="Harga"
            value={formData.price}
            onChange={(e) => setFormData({ ...formData, price: parseInt(e.target.value) })}
            required
          />
          <input
            type="color"
            value={formData.shadeColor}
            onChange={(e) => setFormData({ ...formData, shadeColor: e.target.value })}
          />
          <div className="modal-actions">
            <button type="button" className="btn-cancel" onClick={onCancel}>
              Batal
            </button>
            <button type="submit">Tambah</button>
          </div>
        </form>
      </div>
    </div>
  );
}
