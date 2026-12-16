"use client";

import axios from "axios";
import Link from "next/link";
import { useEffect, useState } from "react";

// buat interface untuk field dan tipe data
interface Barang {
  id: number;
  kode: string;
  nama: string;
  harga: number;
  stok: number;
}

export default function ViewPage() {
  // buat useState untuk menyimpan data API Barang (GET)
  // formula :
  // barang    >> output
  // setBarang >> input
  const [barang, setBarang] = useState<Barang[]>([]);

  // buat useEffect
  useEffect(() => {
    // buat arrow function untuk tampil data barang
    const getBarang = async () => {
      // tampilkan API (GET) Barang
      const response = await axios.get("http://localhost:3000/api/barang");
      // tampilkan output dalam console
      // console.log(response.data);
      // simpan ke dalam state setBarang
      setBarang(response.data.data);
    };

    // panggil fungsi getBarang
    getBarang();
  }, []);

  // buat fungsi untuk format rupiah
  const formatRupiah = (angka: number) => {
    return new Intl.NumberFormat("id-ID", {
      // style: "currency",
      // currency: "IDR",
    }).format(angka);
  };

  return (
    <>
      <div className="text-xl font-bold">Tampil Barang</div>

      {/* buat tombol untuk tambah data */}
      <div className="my-5 lg:text-right md:text-left text-center">
        {/* <a href="./add" className="btn btn-active btn-success text-white">Tambah Data</a> */}
        <Link href="./add" className="btn btn-active btn-success text-white sm:w-auto w-full">Tambah Data</Link>
      </div>

      <div className="overflow-x-auto">
        <table className="table">
          {/* head */}
          <thead>
            <tr className="text-slate-700 text-center">
              <th>Kode</th>
              <th>Nama</th>
              <th>Harga (Rp)</th>
              <th>Stok</th>
            </tr>
          </thead>
          <tbody>
            {/* tampilkan data barang dari state setBarang */}
            {barang.map((item) => (
              <tr key={item.id} className="hover:bg-amber-100">
                <td className="text-center w-[5%]">{item.kode}</td>
                <td className="w-[70%]">{item.nama}</td>
                <td className="text-right w-[15%]">
                  {formatRupiah(item.harga)}
                </td>
                <td className="text-center w-[10%]">{item.stok}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
