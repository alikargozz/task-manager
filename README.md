# TaskFlow – Görev Yönetim Sistemi

React, Vite, Bootstrap 5 ve LocalStorage kullanılarak hazırlanmış görev takip uygulaması.

## Gereksinimler
- Node.js LTS (npm ile birlikte)
- Visual Studio Code

## Kurulum
1. Proje klasörünü VS Code ile açın.
2. Terminal > New Terminal seçin.
3. `npm install` komutunu çalıştırın.
4. `npm run dev` komutunu çalıştırın.
5. Terminalde gösterilen yerel adresi tarayıcıda açın (genellikle http://localhost:5173).

## Üretim sürümü
- `npm run build` komutu `dist` klasörünü oluşturur.
- Netlify'da build command: `npm run build`
- Netlify publish directory: `dist`

## Özellikler
- Görev ekleme, listeleme, güncelleme ve silme (CRUD)
- Duruma göre filtreleme
- LocalStorage ile tarayıcıda kalıcı kayıt
- Mobil uyumlu arayüz

## Klasör yapısı
- `src/components`: Tekrar kullanılabilir React bileşenleri
- `src/pages`: Sayfa/görünüm bileşenleri
- `src/interfaces`: Görev veri yapısı ve sabitler
