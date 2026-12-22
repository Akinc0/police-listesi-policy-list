# Poliçe Listesi / Policy List

[Türkçe](#türkçe) | [English](#english)

---

## Türkçe

Bu projede sigorta poliçelerini bir sunucudan çekip ekranda ayrıntılı olarak listeleyen bir web uygulaması yaptım. "Poliçeleri Getir" butonuna basıldığında React arayüzü Express ile yazılmış sunucuya GET isteği gönderiyor. Gelen her poliçe ayrı bir kart olarak gösteriliyor. Her kartta şu bilgiler var:

- Poliçe numarası, başlangıç ve bitiş tarihi, poliçenin durumu
- Sigorta sahibinin adı, kimlik numarası ve telefonu
- Kapsam bilgisi (deprem, yangın, sel)
- Toplam prim tutarı ve taksitlerin listelendiği bir ödeme planı tablosu

Bu proje, bir önceki poliçe sorgulama projemin devamı. Orada POST isteğini denemiştim, burada ise GET isteğiyle veri çekmeyi ve gelen iç içe verileri React ile listelemeyi öğrenmek istedim.

Projedeki isimler, kimlik numaraları ve telefonlar gerçek değildir, tamamen örnek olarak uydurulmuştur.

### Kullandığım teknolojiler

- Frontend: React 18, Vite, Axios
- Backend: Node.js, Express, CORS

### Klasör yapısı

```
frontend/     React arayüzü
backend/      Express sunucusu (GET /policies)
  data.js     örnek poliçe verileri
  server.js   sunucu kodu
```

### Nasıl çalıştırılır

Bilgisayarınızda [Node.js](https://nodejs.org) kurulu olmalı. İki ayrı terminal açmanız gerekiyor.

Birinci terminalde backend'i başlatın:

```bash
cd backend
npm install
npm start
```

İkinci terminalde frontend'i başlatın:

```bash
cd frontend
npm install
npm run dev
```

Ardından tarayıcıda `http://localhost:5173` adresini açıp "Poliçeleri Getir" butonuna basın.

---

## English

In this project I built a web application that fetches insurance policies from a server and lists them in detail. When you press the "Poliçeleri Getir" (Get Policies) button, the React front end sends a GET request to an Express server. Each policy is shown as a separate card containing:

- Policy number, start and end date, and policy status
- The policy holder's name, national ID number and phone number
- Coverage details (earthquake, fire, flood)
- The total premium and a payment plan table listing the installments

This project follows my earlier policy lookup project. There I tried out POST requests; here I wanted to learn how to fetch data with a GET request and display nested data with React.

All names, ID numbers and phone numbers in this project are made up for demonstration purposes.

### Technologies

- Frontend: React 18, Vite, Axios
- Backend: Node.js, Express, CORS

### Folder structure

```
frontend/     React user interface
backend/      Express server (GET /policies)
  data.js     sample policy data
  server.js   server code
```

### How to run

You need [Node.js](https://nodejs.org) installed. Open two separate terminals.

Start the backend in the first terminal:

```bash
cd backend
npm install
npm start
```

Start the frontend in the second terminal:

```bash
cd frontend
npm install
npm run dev
```

Then open `http://localhost:5173` in your browser and press the "Poliçeleri Getir" button.
