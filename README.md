# JTicket Platform

JTicket is a fast, robust issue tracking system built with Angular (Frontend) and Spring Boot (Backend). It provides real-time ticket management, priority tracking, dual-rating credibility, and role-based access control.

## 🚀 Features

- **Ticket Lifecycle**: Complete end-to-end management (Create, Approve, Assign, Complete, Cancel).
- **Role-Based Access Control**: Four distinct tiers (Client, Worker, Mod, Admin) with strict permissions.
- **Dual Credibility Rating**: Clients rate workers on task completion, and moderators rate clients on ticket clarity.
- **Azure Blob Integration**: Securely upload and attach files to tickets using temporary SAS tokens for private, authorized access.
- **Pass Requests & Rotting**: Workers can request to pass on blocked tickets. Tickets idle for too long are flagged for moderator intervention.
- **Dynamic Theming**: Seamless toggle between light and dark modes.
- **Stateless Authentication**: Fast, secure, and horizontally scalable JWT auth.

## 💻 Tech Stack

- **Frontend**: Angular 19, TypeScript, Vanilla CSS (Custom Design System, Glassmorphism)
- **Backend**: Java 17, Spring Boot, Spring Security, Hibernate JPA
- **Database**: PostgreSQL
- **Cloud/Infrastructure**: Azure App Service (Backend), Azure Blob Storage (Frontend & Attachments), Docker Compose

## 🛠️ Local Development

### Frontend Setup
```bash
cd jticket-frontend
npm install
npm run start
```
The frontend will be available at `http://localhost:4200`.

### Backend Setup
The backend requires a PostgreSQL database. You can start the local development environment using Docker Compose:
```bash
docker-compose up -d
```
Then run the Spring Boot application from your IDE or via Maven.

## 🌐 Demo

The application is deployed for demonstration purposes.

**Frontend**: [stjticket2026.z29.web.core.windows.net](https://stjticket2026.z29.web.core.windows.net/)
**Backend API**: [jticket-backend-api-h2fbcghnabbwh9a0.centralindia-01.azurewebsites.net](https://jticket-backend-api-h2fbcghnabbwh9a0.centralindia-01.azurewebsites.net/)

You can log in as an administrator using the following test credentials:
- **Username**: `jticketadmin`
- **Password**: `incorrect`

## 👨‍💻 Developer

**Mohd Asad Khalid**
- **Email**: mohdasadkhalid8@gmail.com
- **GitHub**: [i0asad](https://github.com/i0asad)
- **LinkedIn**: [mohd-asad-khalid](https://www.linkedin.com/in/mohd-asad-khalid-006051299)
