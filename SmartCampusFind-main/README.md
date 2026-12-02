# 🎓 SmartCampusFind – Smart Campus Lost & Found Portal

## 📌 Overview

**SmartCampusFind** is a modern, responsive Lost & Found web application designed for campus communities.

The platform allows students to report lost items, post found items, search available reports, manage item status, and discover possible matches between lost and found items using a smart matching system.

Built completely with **HTML5, CSS3, and Vanilla JavaScript**, SmartCampusFind requires **no backend, database, framework, or installation**. All data is stored in the browser using the **LocalStorage API**, allowing the application to work directly in a browser.

---

## 🌐 Live Demo

🚀 Try the live application:

https://kaveri3107.github.io/SmartCampusFind/


# ✨ Key Features

## 📊 Interactive Dashboard

The dashboard provides real-time statistics:

- Total Reports
- Lost Items
- Found Items
- Returned Items

---

## 📝 Report Management

Students can create Lost or Found reports with:

- Item Name
- Report Type (Lost / Found)
- Category
- Description
- Location
- Date
- Contact Information
- Optional Image Upload

All required fields are validated before submission.

---

## 🗂️ Item Cards

Each reported item is displayed with:

- Item Image
- Item Name
- Lost/Found Badge
- Category
- Location
- Date
- Current Status
- Favorite Option
- View Details Button

---

## 🔍 Search & Filtering

Users can quickly find reports using:

- Search by Item Name
- Filter by Lost / Found
- Filter by Category
- Filter by Location
- Sort by Newest Reports

---

## 🤖 Smart Matching System

SmartCampusFind automatically suggests possible matches between Lost and Found items.

The matching system compares:

| Matching Factor | Score |
|-----------------|------:|
| Same Category | +3 |
| Similar Item Name | +2 |
| Similar Location | +2 |

### Example:

A student reports a **Lost Black Wallet near the Library**.

If another student reports a **Found Black Wallet near the Library**, the system displays it as a possible match.

---

# ⭐ Additional Features

## ❤️ Favorites

- Users can save important item reports.
- Favorites are stored permanently using LocalStorage.

---

## 🌙 Dark Mode

- Light and Dark theme support.
- User preference is automatically saved.

---

## 🔄 Status Management

Items can move through different stages:

```text
Lost → Found → Claimed → Returned
```

Returned items are visually highlighted.

---

## 💾 LocalStorage Persistence

The application stores:

- Reports
- Favorites
- Theme Preference
- Status Updates

Data remains available even after refreshing or reopening the browser.

---

# 🛠️ Technology Stack

## Frontend

- HTML5
- CSS3
- Vanilla JavaScript (ES6+)

## Browser APIs

- LocalStorage API
- FileReader API

## Development Tools

- Visual Studio Code
- Git & GitHub
- Live Server

---

# 📂 Project Structure

```text
SmartCampusFind/
│
├── index.html
├── style.css
├── script.js
├── README.md
└── screenshots/
    ├── dashboard.png
    ├── item-cards.png
    ├── add-report-form.png
    ├── smart-matching.png
    └── dark-mode.png
```

---

# 🚀 How to Run

## Method 1: Direct Browser

1. Download or clone the repository.
2. Open the project folder.
3. Open:

```
index.html
```

4. The application will run in your browser.

---

## Method 2: Using VS Code

1. Open the project folder in Visual Studio Code.
2. Install the **Live Server** extension.
3. Open `index.html`.
4. Click **Go Live**.

---

# 📸 Application Screenshots

## 📊 Dashboard

Displays total reports, lost items, found items, and returned items with live statistics.

![Dashboard](screenshots/dashboard.png)


## 🗂️ Item Cards

Shows reported items with images, categories, locations, dates, status, and favorite options.

![Item Cards](screenshots/item-card.png)


## 📝 Add Report Form

Allows students to submit lost or found item reports with required details and optional image uploads.

![Add Report Form](screenshots/add-report-form.png)


## 🤖 Smart Matching

Suggests possible matches between lost and found items based on item name, category, and location similarity.

![Smart Matching](screenshots/item-lostfound.png)


## 🌙 Dark Mode

Provides a light/dark theme option with user preference saved using LocalStorage.

![Dark Mode](screenshots/dark-mode.png)

---

# 🎯 Project Objectives

- Create a digital campus Lost & Found solution.
- Reduce difficulty in recovering lost belongings.
- Apply frontend development concepts practically.
- Implement browser-based data storage.
- Build a responsive real-world web application.

---

# 🔮 Future Enhancements

- User Authentication System
- Cloud Database Integration
- Real-time Notifications
- Admin Dashboard
- AI-based Image Recognition for Advanced Matching
- Mobile Application Version

---

# 💡 Project Highlights

- Responsive Design
- Smart Matching Algorithm
- Search and Filtering System
- Dark Mode Support
- Favorites Management
- Image Upload Feature
- LocalStorage Data Persistence
- No Backend Required
- Beginner-Friendly Code Structure

---

# 👩‍💻 Author

**Kaveri Agre**

Diploma Student  
Artificial Intelligence & Machine Learning

---

# 📄 License

This project is created for educational and portfolio purposes.