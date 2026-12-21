# Poliçe Listesi (React + Express)

Sigorta poliçelerini backend'den çekip ayrıntılı kartlar hâlinde gösteren bir web uygulaması.
**Poliçeleri Getir** butonuna basıldığında React uygulaması backend'e **GET** isteği atar
ve gelen her poliçe için şunları listeler:

- Poliçe numarası, başlangıç/bitiş tarihi ve durumu
- Sigorta sahibinin bilgileri
- Kapsam (deprem, yangın, sel)
- Prim tutarı ve taksit (ödeme) planı tablosu

> Projedeki poliçe ve kişi bilgileri (isim, TCKN, telefon) tamamen **örnek (sahte) veridir**.

## Kullanılan teknolojiler
- **Frontend:** React 18, Vite, Axios
- **Backend:** Node.js, Express, CORS

## Klasör yapısı
```
ReactSorguDenemesi/   → React arayüzü (frontend)
backend/              → Express sunucusu (GET /policies)
  data.js             → örnek poliçe verileri
  server.js           → sunucu kodu
```

## Nasıl çalıştırılır?
Bilgisayarınızda [Node.js](https://nodejs.org) kurulu olmalı. **İki ayrı terminal** açın:

**1. terminal: backend**
```bash
cd backend
npm install
npm start
```

**2. terminal: frontend**
```bash
cd ReactSorguDenemesi
npm install
npm run dev
```

Tarayıcıda `http://localhost:5173` adresini açın ve **Poliçeleri Getir** butonuna basın.
