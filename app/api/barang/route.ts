// CRUD tb_barang
// CREATE = POST
// READ = GET
// UPDATE = PUT / PATCH
// DELETE = DELETE

// buat fungsi (traditional function)
// async function GET() {

// }

import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

// buat fungsi (arrow function) read (get) data
export const GET = async () => {
  // ambil data tb_barang
  const barang = await prisma.tb_barang.findMany();
  // jika barang tidak ditemukan
  if (barang.length === 0) {
    // x = 10.0
    // x == 10 ? T
    // x === 10 ? F >> identik
    return NextResponse.json(
      {
        success: false,
        message: "Data Barang Tidak Ditemukan !",
        data: null,
        meta: {
          code: 404,
          total: barang.length,
        },
      },
      { status: 404 },
    );
  }

  // jika barang ditemukan

  // tampilkan hasil respon
  return NextResponse.json({
    success: true,
    message: "Data Barang Berhasil Diambil",
    data: barang,
    meta: {
      code: 200,
      total: barang.length,
    },
  });
};

// buat fungsi untuk simpan data barang (post)
export const POST = async (request: NextRequest) => {
  // inisialisasi data (request)
  const body = await request.json();

  // cek kode barang ada atau tidak
  const check = await prisma.tb_barang.findUnique({
    where: {
      kode: body.kode,
    },
  });
  // jika kode barang sudah ada
  if (check) {
    // tampilkan hasil respon
    return NextResponse.json(
      {
        success: false,
        message: "Data Barang Gagal Disimpan ! (Kode Barang Sudah Ada !)",
        meta: {
          code: 409,
        },
      },
      { status: 409 },
    );
  }

  // jika kode barang belum ada
  // simpan data
  const save = await prisma.tb_barang.create({
    data: {
      kode: body.kode,
      nama: body.nama,
      harga: body.harga,
      stok: body.stok,
      keterangan: body.keterangan,
    },
  });

  // tampilkan hasil respon
  return NextResponse.json(
    {
      success: true,
      message: "Data Barang Berhasil Disimpan",
      data: save,
      meta: {
        code: 201,
      },
    },
    { status: 201 },
  );
};
