# 🚀 Task Tracker Frontend (Vite + Bootstrap)

------------------------------------------------------------------------

## 📁 Struktur Folder

    resources/
    ├── css/
    │   └── app.css
    ├── js/
    │   ├── analytics.js
    │   ├── api.js
    │   ├── app.js
    │   ├── bootstrap.js
    │   ├── projects.js
    │   └── tasks.js
    └── views/
        ├── layouts/
        │   └── dashboard.blade.php
        ├── home.blade.php
        ├── projects.blade.php
        ├── tasks.blade.php
        └── welcome.blade.php

------------------------------------------------------------------------

## 🛠 Teknologi yang Digunakan

-   **Laravel** 11+
-   **Vite** sebagai bundler asset
-   **Bootstrap 5**
-   **JavaScript Modular**
-   **Blade Templates**

------------------------------------------------------------------------

## ⚙️ Instalasi Frontend

1.  Install dependency Laravel:

``` bash
composer install
```

2.  Install dependency frontend:

``` bash
npm install
```

3.  Jalankan Vite untuk development:

``` bash
npm run dev
```

4.  Atau build untuk production:

``` bash
npm run build
```

------------------------------------------------------------------------

## 📌 Struktur JavaScript

  File             Fungsi
  ---------------- --------------------------------------------------
  `api.js`         Helper untuk request API (GET, POST, DELETE)
  `projects.js`    Logic CRUD project
  `tasks.js`       Logic CRUD task
  `analytics.js`   Perhitungan dashboard & statistik

Semua file akan otomatis dibundling oleh **Vite** setelah dijalankan.

------------------------------------------------------------------------

## 🧩 Cara Menghubungkan JS dengan Blade

Pada file Blade (misal: `projects.blade.php`):

``` html
@vite(['resources/js/projects.js'])
```

Untuk layout umum:

``` html
@vite(['resources/js/app.js', 'resources/css/app.css'])
```

------------------------------------------------------------------------

## 📄 Views

-   `layouts/dashboard.blade.php` → Template utama dashboard\
-   `projects.blade.php` → Halaman daftar + CRUD Project\
-   `tasks.blade.php` → Halaman daftar + CRUD Task\
-   `home.blade.php` → Halaman utama\
-   `welcome.blade.php` → Default Laravel

------------------------------------------------------------------------

## 🔗 Integrasi API

Frontend ini dirancang untuk terhubung ke **Task Tracker Backend**
(Laravel API) melalui:

``` js
apiGet("projects");
apiSend("tasks", "POST", formData);
apiDelete("tasks/5");
```

Semua fungsi API berada di file:

    resources/js/api.js

------------------------------------------------------------------------

## 📝 Catatan Tambahan

-   Gunakan modal Bootstrap untuk CRUD data\
-   Data table di-render menggunakan JS dinamis\
-   Mendukung update menggunakan method spoofing (`_method: PUT`)
