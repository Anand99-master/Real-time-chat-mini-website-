# 💬 Real-Time Chat Mini Website

<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:141E30,50:243B55,100:00C9FF&height=180&section=header&text=REAL-TIME%20CHAT&fontSize=40&fontColor=ffffff&fontAlignY=40&desc=Connect%20%7C%20Chat%20%7C%20Share&descAlignY=62&descSize=18" width="100%" alt="Animated chat header" />

<img src="https://readme-typing-svg.demolab.com/?font=Fira+Code&weight=600&size=21&duration=2500&pause=900&color=00C9FF&center=true&vCenter=true&width=800&height=45&lines=Real-Time+Messaging;React+%7C+Node.js+%7C+Socket.IO;Secure+Authentication;Media+Sharing;Modern+Responsive+UI" alt="Typing animation" />

**A modern real-time chat application for instant communication, media sharing, and connected user experiences.**

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)
![Socket.IO](https://img.shields.io/badge/Socket.IO-010101?style=for-the-badge&logo=socketdotio&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)

</div>

---

## 🚀 Overview

**Real-Time Chat Mini Website** is a full-stack messaging application built to demonstrate real-time web communication, authentication, media handling, and responsive frontend development.

The project combines a React client with a Node.js/Express backend and Socket.IO for instant, event-driven communication.

## ✨ Features

- 💬 Real-time one-to-one messaging
- 🔐 User authentication and protected access
- 🟢 Online/offline user presence
- ⌨️ Live typing indicators
- 📨 Instant message delivery
- 🖼️ Image and media sharing
- 👤 User profiles
- 🔎 User discovery/search
- 📱 Responsive interface for different screen sizes
- ⚡ Event-driven communication with Socket.IO
- ☁️ Cloud-based media handling

## 🏗️ Architecture

```text
┌──────────────────────┐
│     React Client     │
│   UI + State + API   │
└──────────┬───────────┘
           │
      HTTP / Socket.IO
           │
┌──────────▼───────────┐
│   Node.js + Express  │
│ Routes + Controllers │
│ Authentication       │
│ Real-Time Events     │
└───────┬───────┬──────┘
        │       │
   ┌────▼───┐ ┌─▼─────────┐
   │MongoDB │ │  Cloud    │
   │Database│ │  Storage  │
   └────────┘ └───────────┘
```

## 🔄 Real-Time Flow

```text
User A
  │
  │ Send Message
  ▼
Socket.IO Server
  │
  │ Real-Time Event
  ▼
User B
  │
  ▼
Instant Message Update
```

## 🧰 Tech Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js |
| Backend | Node.js, Express.js |
| Real-Time | Socket.IO |
| Database | MongoDB |
| Authentication | Secure authentication flow |
| Media | Image/media upload integration |

## ⚡ Getting Started

### Prerequisites

- Node.js
- npm
- MongoDB

### Installation

```bash
git clone https://github.com/Anand99-master/Real-time-chat-mini-website-.git
cd Real-time-chat-mini-website-
npm install
```

If the project contains separate client/server folders, install dependencies in each folder according to its `package.json`.

### Environment Variables

Create your local `.env` file with the credentials required by the application.

```env
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret
```

> 🔐 Never commit `.env` or real API/database credentials to GitHub.

## 🧪 Engineering Highlights

This project demonstrates practical experience with:

- Real-time event-driven application design
- REST API integration
- Authentication and authorization
- Database-backed messaging
- Frontend component architecture
- Media upload workflows
- Client/server communication

## 👨‍💻 Author

**Anand Sharma**  
Data Analyst | Data Science Enthusiast | Full-Stack Developer

⭐ If you like the project, consider starring the repository.

<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:00C9FF,50:243B55,100:141E30&height=90&section=footer" width="100%" alt="Animated footer" />

**💬 Connect • Communicate • Build 🚀**

</div>
