# Заказы на доставку

Простое веб-приложение: создание заказа на доставку, список заказов и просмотр заказа (только чтение). Backend — ASP.NET 9 Web API, frontend — React (Vite), ORM — Entity Framework Core, база — SQLite.

## Требования

- [.NET 9 SDK](https://dotnet.microsoft.com/download/dotnet/9.0)
- [Node.js](https://nodejs.org/) (LTS, включает npm) — только для фронтенда

## Запуск backend (API)

```powershell
cd backend\DeliveryOrders\DeliveryOrders.Api
dotnet run --launch-profile http
```

API будет доступен по адресу **[http://localhost:5296](http://localhost:5296)** (профиль `http` в `Properties/launchSettings.json`).

При первом запуске в папке проекта API создаётся файл SQLite `**deliveryorders.db`**; миграции применяются автоматически.

## Запуск frontend

В отдельном терминале:

```powershell
cd frontend
npm install
npm run dev
```

Откройте в браузере **[http://localhost:5173](http://localhost:5173)**. Запросы к `/api` проксируются на API на порту **5296**, поэтому backend должен быть запущен заранее.

