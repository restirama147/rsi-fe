"""Memasukkan daftar dokter yang sebelumnya hardcode di script.js ke database.

Pemakaian (di folder proyek, server tidak perlu dimatikan):
    python seed_doctors.py

- Aman dijalankan berulang: dokter yang id-nya sudah ada di database dilewati (tidak ditimpa).
- Foto disimpan sebagai path file (assets/dr-xxx.png), bukan data URL.
- Jadwal: dokter yang sebelumnya punya hari praktik di script.js diberi jam 08:00-14:00
  (jam bawaan aplikasi, karena data lama hanya berisi nama hari). WAJIB dikoreksi lewat
  halaman admin "Jadwal Dokter". Dokter lain dibuat tanpa jadwal ("belum tersedia").
"""
import json
from datetime import datetime, timezone

from server import DB_NAME, database, empty_schedule

# (id, nama, spesialisasi, file foto, hari praktik)
DOCTORS = [
    ("zulbahri", "dr. Zulbahri, Sp.B", "Bedah", "dr-zul.png", ["Senin", "Rabu", "Jumat"]),
    ("ruchanihadi", "dr. Ruchanihadi, Sp.PD", "Penyakit Dalam", "dr-didik.png", ["Selasa", "Kamis", "Sabtu"]),
    ("anik", "dr. Anik Dwiani, Sp.A", "Anak", "dr-anik.png", ["Senin", "Selasa", "Kamis"]),
    ("nita", "dr. Nita Tri Kurniati, Sp.OG", "Obgyn", "dr-nita.png", ["Rabu", "Jumat", "Sabtu"]),
    ("okky", "dr. Okky Irawan, Sp.THT-BKL", "THT", "dr-oki.png", []),
    ("heru", "dr. Heru Sulistyowati, Sp.A", "Anak", "dr-heru.png", []),
    ("nisa", "dr. Nisa Amanita, Sp.PD", "Penyakit Dalam", "dr-nisa.png", []),
    ("nor", "dr. Nor Setiawan, Sp.PD", "Penyakit Dalam", "dr-nor.png", []),
    ("ridho", "dr. Ridho Kusuma Wardi, Sp.B", "Bedah", "dr-ridho.png", []),
    ("utami", "dr. Utami Purnomowati, Sp.M", "Mata", "dr-tami.png", []),
    ("winarni", "dr. Winarni Risanto, Sp.OG", "Obgyn", "dr-win.png", []),
    ("faham", "dr. Muhammad Faham Sangundo, Sp.U", "Urologi", "dr-faham.png", []),
    ("vidya", "dr. Vidya Cahyaningrum, M.Med.Sc., Sp.PK", "Patologi Klinis", "dr-vidya.png", []),
    ("dika", "dr. Dika Rezkiawan, Sp.AN", "Anestesi", "dr-dika.png", []),
    ("eny", "dr. Eny Musarifah, Sp.RAD, M.SC", "Radiologi", "dr-eny.png", []),
    ("arif", "dr. Muhammad Arif Budi Prakoso, MMR., Sp.N", "Syaraf", "dr-arif.png", []),
    ("dodi", "dr. Dody Wahyu Lestya Nugraha, Sp.N", "Syaraf", "dr-dodi.png", []),
    ("achmad", "dr. Achmad Suparmono, Sp.OG", "Obgyn", "dr-achmad.png", []),
    ("eko", "dr. Eko Darmawan, M.Sc. Sp.PD", "Penyakit Dalam", "dr-eko.png", []),
]


def schedule_for(days):
    schedule = empty_schedule()
    for entry in schedule:
        if entry["day"] in days:
            entry["sessions"] = [{"start": "08:00", "end": "14:00"}]
    return schedule


def main():
    now = datetime.now(timezone.utc).isoformat()
    added, skipped = 0, 0
    with database() as connection:
        row = connection.execute("SELECT COALESCE(MAX(sort_order), -1) AS top FROM doctors").fetchone()
        order = row["top"] + 1
        for doctor_id, name, specialty, photo, days in DOCTORS:
            if connection.execute("SELECT 1 FROM doctors WHERE id = ?", (doctor_id,)).fetchone():
                skipped += 1
                continue
            connection.execute(
                """
                INSERT INTO doctors (id, name, specialty, bio, photo_data_url, is_default, sort_order, created_at, updated_at)
                VALUES (?, ?, ?, ?, ?, 0, ?, ?, ?)
                """,
                (doctor_id, name, specialty, "", f"assets/{photo}", order, now, now),
            )
            existing = connection.execute(
                "SELECT 1 FROM doctor_schedules WHERE doctor_id = ?", (doctor_id,)
            ).fetchone()
            if not existing:
                connection.execute(
                    "INSERT INTO doctor_schedules (doctor_id, days_json) VALUES (?, ?)",
                    (doctor_id, json.dumps(schedule_for(days), ensure_ascii=False)),
                )
            order += 1
            added += 1
    print(f"Database '{DB_NAME}': {added} dokter ditambahkan, {skipped} sudah ada (dilewati).")
    if added:
        print("Ingat: koreksi jam praktik lewat halaman admin 'Jadwal Dokter' (jam sementara 08:00-14:00).")


if __name__ == "__main__":
    main()
