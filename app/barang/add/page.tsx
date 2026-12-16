"use client";
import axios from "axios";
import { useEffect, useState } from "react";

export default function AddPage() {
  // buat state untuk input harga dan stok
  const [harga, setHarga] = useState("");
  const [stok, setStok] = useState("");
  const [kode, setKode] = useState("");
  const [nama, setNama] = useState("");
  const [keterangan, setKeterangan] = useState("");
  // buat state untuk toast (notifikasi)
  const [showToast, setShowToast] = useState(false);
  // buat state untuk hasil response API
  const [response, setResponse] = useState("");
  const [success, setSuccess] = useState(false);

  // atur waktu delay toast dengan "useEffect"
  useEffect(() => {
    // jika showToast = false
    if (!showToast) return;

    // jika showToast = true
    const timer = setTimeout(() => {
      // hilangkan toast setelah 3 detik
      // 1000 = 1 detik
      setShowToast(false) 
    }, 3000); 

    // bersihkan timer
    return () => clearTimeout(timer);
  }, [showToast]);

  // buat fungsi untuk isi harga dan stok hanya angka
  const handleInputHarga = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    // regex untuk hanya angka
    const regex = /^[0-9]*$/;
    if (regex.test(value)) {
      setHarga(value);
    }
  };

  const handleInputStok = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    // regex untuk hanya angka
    const regex = /^[0-9]*$/;
    if (regex.test(value)) {
      setStok(value);
    }
  };

  // buat fungsi untuk simpan data
  const handleSave = () => {
    // alert(kode);
    axios
      .post("http://localhost:3000/api/barang", {
        kode: kode,
        nama: nama,
        harga: Number(harga),
        stok: Number(stok),
        keterangan: keterangan,
      })
      .then((response) => {
        // alert(response.data.message);
        // ambil key "message"
        setResponse(response.data.message);
        // ambil key "success"
        setSuccess(response.data.success);
      })
      .catch((error) => {
        // alert(error.response.data.message);
        // ambil key "message"
        setResponse(error.response.data.message);
        // ambil key "success"
        setSuccess(error.response.data.success);
      })
      .finally(() => {
        // ubah isi setShowToast = true
        setShowToast(true);
      });
  };

  return (
    <>
      <div className="text-xl font-bold">Tambah Data Barang</div>
      {/* area form tambah data */}
      <div className="grid sm:grid-cols-2 grid-cols-1 gap-4">
        <div className="grid grid-rows-2 gap-0">
          <div>Kode Barang</div>
          <div>
            <input
              type="text"
              placeholder="Isi Kode Barang"
              maxLength={10}
              value={kode}
              onChange={(e) => setKode(e.target.value)}
              className="input w-full focus:outline-none focus:border-sky-600 focus:ring-1 focus:ring-sky-700 transition-all duration-200"
            />
          </div>
        </div>

        <div className="grid grid-rows-2 gap-0">
          <div>Nama Barang</div>
          <div>
            <input
              type="text"
              placeholder="Isi Nama Barang"
              maxLength={100}
              value={nama}
              onChange={(e) => setNama(e.target.value)}
              className="input w-full focus:outline-none focus:border-sky-600 focus:ring-1 focus:ring-sky-700 transition-all duration-200"
            />
          </div>
        </div>

        <div className="grid grid-rows-2 gap-0">
          <div>Harga Barang</div>
          <div>
            <input
              type="text"
              placeholder="Isi Harga Barang"
              maxLength={10}
              value={harga}
              onChange={handleInputHarga}
              className="input w-full focus:outline-none focus:border-sky-600 focus:ring-1 focus:ring-sky-700 transition-all duration-200"
            />
          </div>
        </div>

        <div className="grid grid-rows-2 gap-0">
          <div>Stok Barang</div>
          <div>
            <input
              type="text"
              placeholder="Isi Stok Barang"
              maxLength={10}
              value={stok}
              onChange={handleInputStok}
              className="input w-full focus:outline-none focus:border-sky-600 focus:ring-1 focus:ring-sky-700 transition-all duration-200"
            />
          </div>
        </div>

        <div className="grid grid-rows-2 gap-0">
          <div>Keterangan Barang</div>
          <div>
            <input
              type="text"
              placeholder="Isi Keterangan Barang"
              maxLength={100}
              value={keterangan}
              onChange={(e) => setKeterangan(e.target.value)}
              className="input w-full focus:outline-none focus:border-sky-600 focus:ring-1 focus:ring-sky-700 transition-all duration-200"
            />
          </div>
        </div>
      </div>

      {/* area tombol */}
      <div className="my-5 flex sm:flex-row flex-col sm:gap-5 gap-3">
        <button
          className="btn btn-active btn-info sm:w-40 w-full"
          onClick={handleSave}
        >
          Simpan
        </button>
        <button className="btn btn-outline sm:w-40 w-full">Batal</button>
      </div>

      {/* area toast */}
      {
        // jika showToast bernilai true
        showToast ? (
          <div className="toast toast-top toast-end">
            <div
              className={`alert ${success ? "alert-success" : "alert-error"}`}
            >
              <span>{response}</span>
            </div>
          </div>
        ) : (
          ""
        )
      }
    </>
  );
}
