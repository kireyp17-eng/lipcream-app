import { useState } from "react";
import "./App.css";
import LipCreamCard from "./components/LipCreamCard";
import LipCreamForm from "./components/LipCreamForm";

export default function App() {
  const [showForm, setShowForm] = useState(false);
  const [lipcreams, setLipcreams] = useState([
    { name: "HANASUI", shade: "03", price: 120000, shadeColor: "#f28b9c" },
    { name: "IMPLORA", shade: "08", price: 110000, shadeColor: "#ff4d6d" },
    { name: "WARDAH", shade: "Cherry", price: 115000, shadeColor: "#ff6b81" },
    { name: "Make Over", shade: "Rose", price: 120000, shadeColor: "#ff85a2" },
    { name: "VIVA", shade: "red", price: 100.000, shadeColor: "#ff85a2" },
  ]);

  const [formData, setFormData] = useState({
    name: "",
    shade: "",
    price: "",
    shadeColor: "#ff6b81",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setLipcreams([...lipcreams, formData]);
    setFormData({ name: "", shade: "", price: "", shadeColor: "#ff6b81" });
    setShowForm(false);
  };

  const handleDelete = (index) => {
    const updated = lipcreams.filter((_, i) => i !== index);
    setLipcreams(updated);
  };

  return (
    <>
      <header className="header-container">
        <h1>Daftar Lipcream</h1>
        <button className="btn-add" onClick={() => setShowForm(true)}>
          Tambah Lipcream
        </button>
      </header>

      {showForm && (
        <LipCreamForm
          formData={formData}
          setFormData={setFormData}
          handleSubmit={handleSubmit}
          onCancel={() => setShowForm(false)}
        />
      )}

      <div className="card-grid">
        {lipcreams.map((item, idx) => (
          <LipCreamCard
            key={idx}
            data={item}
            onDelete={() => handleDelete(idx)}
          />
        ))}
      </div>
    </>
  );
}
