# 🚆 SafarSeva — Smart Indian Railway Companion

**One platform. Multiple railway services. A smarter journey.**

SafarSeva is a modern Indian Railway companion frontend built with **Next.js and TypeScript**. It brings essential passenger services together in one responsive interface, including train tracking, ticket reservation, food ordering, digital payments, and photo-based railway complaints.

## ✨ Features

### 🚉 Live Train Status
- Search trains by train number or name.
- View station-by-station route information.
- Check arrival, departure, platform and delay details.
- Explore train running status using demo data.

### 🎫 Train Ticket Reservation
- Search trains by source, destination and journey date.
- Explore available travel classes and fares.
- Add and manage passenger details.
- Select preferred berth options.
- Generate demo e-tickets and PNR numbers.

### 🍱 RailBite — Food Ordering
- Browse railway food menu items.
- Filter food by category.
- Add items to cart and update quantities.
- Enter PNR and coach/seat details.
- Simulate food checkout and order confirmation.

### 📸 RailMadad — Photo Complaint
- Capture photos using the device camera.
- Upload photo evidence from your device.
- Select complaint categories.
- Submit railway-related complaints.
- Generate demo complaint tracking IDs.

### 💳 SafarPay — Payment Interface
- UPI payment interface.
- Debit/credit card payment interface.
- Net banking selection.
- Fare breakdown with convenience fee and GST.
- Simulated payment confirmation.

### 🧾 My Trips & Orders
- View booked demo tickets.
- Access PNR and passenger information.
- View food orders and order status.
- Track submitted complaints.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Next.js | React framework |
| TypeScript | Type-safe development |
| React | Component-based UI |
| Tailwind CSS | Responsive styling |
| Lucide React | Icons |
| HTML5 Camera API | Photo capture |
| React Hooks | State and interaction management |

## 📁 Project Structure

```text
SafarSeva/
│
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
│
├── components/
│   ├── SafarSevaApp.tsx
│   └── layout/
│       ├── CustomStyles.tsx
│       └── RailwayBackground.tsx
│
├── data/
│   └── railway.ts
│
├── public/
│
├── package.json
├── tsconfig.json
├── next.config.ts
└── README.md
```

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/Nishabhatii/SafarSeva.git
```

### 2. Navigate to the project

```bash
cd SafarSeva
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

### 5. Open in your browser

```text
http://localhost:3000
```

## ⚠️ Demo Disclaimer

SafarSeva is currently a **frontend demonstration project**.

The following features use local mock data and simulated state:

- Train availability and running status
- Ticket booking and PNR generation
- Payment processing
- Food ordering and delivery tracking
- Railway complaint registration and tracking

The application is not connected to official IRCTC, NTES, RailMadad services, live railway databases, or a real payment gateway.

No real tickets, payments, food orders, or railway complaints are generated.

## 🎯 Project Objective

The goal of SafarSeva is to explore how multiple railway passenger services can be brought together through a unified, user-friendly and responsive web application.

## 👩‍💻 Author

**Nisha Bhati**

Frontend Developer | React.js | Next.js | TypeScript

[GitHub](https://github.com/Nishabhatii)

---

⭐ If you find this project interesting, consider giving the repository a star!
