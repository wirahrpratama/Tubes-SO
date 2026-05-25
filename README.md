# Tubes SO - Simulasi & Analisis Penjadwalan CPU (CPU Scheduling)

Aplikasi web fullstack modern untuk mensimulasikan dan menganalisis performa berbagai algoritma **CPU Scheduling (Penjadwalan CPU)** pada Sistem Operasi. Proyek ini dibuat untuk memenuhi Tugas Besar mata kuliah Sistem Operasi.

Aplikasi ini mendukung simulasi dan perbandingan langsung untuk 4 algoritma berikut:
1. **FCFS (First Come First Served)**
2. **SJF (Shortest Job First) - Non-Preemptive**
3. **Round Robin (RR)**
4. **Priority Scheduling - Non-Preemptive**

---

## 🛠️ Tech Stack yang Digunakan

* **Backend**: Flask API (Python)
* **Frontend**: React.js (Vite)
* **Styling**: Tailwind CSS v4
* **Charts & Visualisasi**: Chart.js & React-Chartjs-2
* **HTTP Client**: Axios

---

## 📂 Struktur Proyek

```text
Tubes SO/
├── backend/            # Source code Flask API (Python)
│   ├── app.py          # Entry point server Flask
│   ├── requirements.txt
│   ├── routes/         # Endpoint API
│   └── scheduler/      # Logika algoritma penjadwalan
└── frontend/           # Source code React (Vite + Tailwind)
    ├── package.json
    ├── vite.config.js  # Konfigurasi proxy API ke port 5000
    ├── src/
    └── public/
```

---

## 🚀 Langkah-Langkah Menjalankan Proyek Setelah Clone

Pastikan Anda sudah menginstal **Python 3** dan **Node.js (versi 18+)** di komputer Anda.

### 1. Clone Repositori
Buka terminal Anda, lalu jalankan perintah clone dan masuk ke folder proyek:
```bash
git clone <URL_REPOSITORY_GITHUB_ANDA>
cd "Tubes SO"
```

---

### 2. Setup dan Jalankan Backend (Flask)
Buka terminal baru, masuk ke folder `backend`, buat virtual environment, install dependensi, lalu jalankan server:

```bash
# Masuk ke folder backend
cd backend

# Buat virtual environment (disarankan agar dependensi rapi)
python -m venv venv

# Aktifkan virtual environment
# Di Windows (Command Prompt / Powershell):
.\venv\Scripts\activate
# Di macOS / Linux:
source venv/bin/activate

# Install semua dependensi Python yang dibutuhkan
pip install -r requirements.txt

# Jalankan server Flask
python app.py
```
*Backend Flask akan berjalan secara lokal di: `http://localhost:5000`*

---

### 3. Setup dan Jalankan Frontend (React + Vite)
Buka terminal baru lainnya (atau matikan virtual env di terminal utama jika tidak dipakai), masuk ke folder `frontend`, install dependensi npm, lalu jalankan server dev:

```bash
# Masuk ke folder frontend
cd frontend

# Install semua package Node.js yang dibutuhkan
npm install

# Jalankan server development Vite
npm run dev
```
*Frontend React akan berjalan secara lokal di: [http://localhost:5173/](http://localhost:5173/)*

Buka link **`http://localhost:5173/`** di browser Anda untuk menggunakan aplikasi.

---

## 📊 Fitur Aplikasi

* **Dynamic Input Form**: Tambah, hapus, dan atur atribut proses (Process ID, Arrival Time, Burst Time, Priority, dan Time Quantum) secara dinamis.
* **Gantt Chart Interaktif**: Visualisasi urutan eksekusi proses per unit waktu untuk setiap algoritma, lengkap dengan penanganan otomatis jika ada kondisi CPU Idle (kondisi di mana tidak ada proses berjalan).
* **Metrics Table**: Menampilkan hasil kalkulasi untuk setiap proses, seperti *Start Time*, *Finish Time*, *Waiting Time* (WT), *Turnaround Time* (TAT), dan *Response Time* (RT).
* **Comparison Dashboard**: Grafik batang (bar chart) interaktif untuk membandingkan rata-rata metrik (Avg WT, Avg TAT, Avg RT) dan Throughput dari keempat algoritma untuk menganalisis performa terbaik.
* **Sample Data**: Tombol sekali klik untuk mengisi data simulasi secara instan guna pengujian cepat.
