"use client";

import axios from "axios";
import { useCallback, useEffect, useState } from "react";

export default function ViewPage() {
  // buat useState untuk menyimpan data API Barang (GET)
  // formula :
  // barang    >> output
  // setBarang >> input
  const [barang, setBarang] = useState([]);

  // buat arrow function untuk tampil data barang
  const getBarang = useCallback(async () => {
    const response = await axios.get("http://localhost:3000/api/barang");

    return(response.data.data);
  }, []);

  // buat useEffect
  useEffect(() => {
    getBarang().then((data) => {
      setBarang(data);
    });
  }, [getBarang]);

  return (
    <>
      <div>Halaman Tampil Barang</div>

      {/* tampilkan data barang dari state setBarang */}
      {barang.map((item) => (
        <div key={item.id}>
          <p>{item.kode}</p>
          <p>{item.nama}</p>
        </div>
      ))}
    </>
  );
}
