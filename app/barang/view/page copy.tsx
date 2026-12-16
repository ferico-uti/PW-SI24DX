"use client";

import axios from "axios";
import { useEffect, useState } from "react";

interface Barang {
  id: number;
  kode: string;
  nama: string;
  harga: number;
  stok: number;
}

export default function ViewPage() {
  // buat state untuk menyimpan data barang
  const [barang, setBarang] = useState<Barang[]>([]);

  useEffect(() => {
    const getBarang = async () => {
      try {
        // tampilkan API (GET) Barang
        const response = await axios.get("http://localhost:3000/api/barang");
        // simpan data ke state barang
        setBarang(response.data.data);
      } catch (error) {
        console.error("Gagal mengambil data barang:", error);
      }
    };

    // panggil fungsi getBarang di dalam useEffect
    getBarang();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Halaman Tampil Barang</h1>

      {/* Looping menggunakan .map() dengan pembungkus div */}
      {barang.map((item, index) => (
        <div 
          key={item.id || index} 
          style={{ 
            border: "1px solid #ccc", 
            padding: "10px", 
            margin: "10px 0", 
            borderRadius: "5px" 
          }}
        >
          <h3>{item.nama}</h3>
          <p>Harga: Rp {item.harga}</p>
          <p>Stok: {item.stok}</p>
        </div>
      ))}
    </div>
  );
}