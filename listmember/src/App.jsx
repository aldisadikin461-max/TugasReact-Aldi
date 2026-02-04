import { useState } from "react";
import "./App.css";

function Header() {
  return (
    <div className="title">
      <h1>ALDI MEMBERSHIP</h1>
      <p>Exclusive Brand Partnership & Distribution</p>
    </div>
  );
}

function MemberCard(props) {
  return (
    <div className={`card ${props.paket.toLowerCase()}`}>
      <div className="card-badge">{props.paket}</div>
      <h2>{props.brand}</h2>
      <div className="card-info">
        <p>
          <strong>ID Member</strong> 
          <span>{props.idMember}</span>
        </p>
        <p>
          <strong>Tipe Paket</strong> 
          <span>{props.paket}</span>
        </p>
      </div>
    </div>
  );
}

export default function App() {
  const [showForm, setShowForm] = useState(false);
  const [input, setInput] = useState({ brand: "", idMember: "", paket: "" });

  // Mengubah data menjadi State agar bisa ditambah (Simpan Data)
  const [members, setMembers] = useState([
    { brand: "Apple", idMember: "MBR-001", paket: "Platinum" },
    { brand: "Samsung", idMember: "MBR-002", paket: "Gold" },
    { brand: "Xiaomi", idMember: "MBR-003", paket: "Silver" },
  ]);

  // Fungsi Simpan
  const handleSave = () => {
    if (input.brand && input.idMember && input.paket) {
      setMembers([...members, input]); // Tambah data baru ke daftar
      setShowForm(false); // Tutup modal
      setInput({ brand: "", idMember: "", paket: "" }); // Reset input
    } else {
      alert("Mohon lengkapi semua data!");
    }
  };

  return (
    <div className="app-container">
      <Header />

      <div className="action-bar">
        <button className="btn btn-add" onClick={() => setShowForm(true)}>
          + Registrasi Brand
        </button>
      </div>

      <div className="card-container">
        {members.map((nilai, idx) => (
          <MemberCard
            key={idx}
            brand={nilai.brand}
            idMember={nilai.idMember}
            paket={nilai.paket}
          />
        ))}
      </div>

      {showForm && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h3>Registrasi Brand</h3>
              <p>Daftarkan brand mitra ke dalam sistem</p>
            </div>
            <form>
              <div className="input-group">
                <label>Nama Brand</label>
                <input
                  type="text"
                  placeholder="Contoh: Apple atau Samsung"
                  onChange={(x) => setInput({ ...input, brand: x.target.value })}
                />
              </div>

              <div className="input-group">
                <label>ID Membership</label>
                <input
                  type="text"
                  placeholder="Contoh: MBR-XXX"
                  onChange={(x) => setInput({ ...input, idMember: x.target.value })}
                />
              </div>

              <div className="input-group">
                <label>Pilih Paket</label>
                <select onChange={(x) => setInput({ ...input, paket: x.target.value })}>
                  <option value="">-- Pilih Tipe Paket --</option>
                  <option value="Silver">Silver</option>
                  <option value="Gold">Gold</option>
                  <option value="Platinum">Platinum</option>
                </select>
              </div>
            </form>

            <div className="modal-actions">
              <button className="btn btn-cancel" onClick={() => setShowForm(false)}>
                Batal
              </button>
              <button type="button" className="btn btn-save" onClick={handleSave}>
                Simpan Brand
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}