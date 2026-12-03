// Daun yang haus pun bisa terdengar seperti pemeran utama.
// Berkas ini menyimpan keluhannya, lalu memeriksa bentuknya.
// Pemeriksaan gagal berarti proses berhenti dengan kode bukan nol.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const keluhanDiPot =
  "You haven't watered me in days, darling — I'm not wilting, I'm fainting theatrically, leaf by leaf, awaiting my rescue scene.";

function ukurPanjang(teks) {
  const hitungan = [...teks].length;
  if (hitungan === 0) return "teks kosong";
  if (hitungan > 140) return "teks melewati batas";
  return null;
}

function pastikanSatuBaris(teks) {
  if (teks.includes("\n")) return "teks terbelah baris";
  if (teks.includes("\r")) return "teks membawa carriage return";
  return null;
}

function periksaTepi(teks) {
  if (teks.startsWith(" ")) return "awal teks berspasi";
  if (teks.endsWith(" ")) return "akhir teks berspasi";
  return null;
}

function tolakTab(teks) {
  if (teks.includes("\t")) return "teks mengandung tab";
  return null;
}

function susunMasalah(teks) {
  const temuan = [];
  const soalPanjang = ukurPanjang(teks);
  if (soalPanjang) temuan.push(soalPanjang);
  const soalBaris = pastikanSatuBaris(teks);
  if (soalBaris) temuan.push(soalBaris);
  const soalTepi = periksaTepi(teks);
  if (soalTepi) temuan.push(soalTepi);
  const soalTab = tolakTab(teks);
  if (soalTab) temuan.push(soalTab);
  return temuan;
}

function jalankan() {
  const temuan = susunMasalah(keluhanDiPot);
  if (temuan.length > 0) {
    console.error(temuan.join("; "));
    process.exit(1);
  }
  const folderKeluar = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(folderKeluar, { recursive: true });
  writeFileSync(join(folderKeluar, "entry.txt"), keluhanDiPot, "utf8");
  process.exit(0);
}

jalankan();
