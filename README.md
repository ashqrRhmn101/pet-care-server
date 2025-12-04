# Pet Care – Backend Server  

Backend API for the full-stack pet care and e-commerce platform **Pate Care**.  
Powers user authentication, service booking, product management, profiles, and upcoming admin/vendor features.

**Live Frontend:** [https://pet-care-client-smoky.vercel.app](https://pet-care-client-smoky.vercel.app/)  
**Frontend Repo:**[ https://github.com/ashqrRhmn101/pet-care-client](https://github.com/ashqrRhmn101/pet-care-client)  

## Base URL (when deployed)



## Features
- Secure JWT + Firebase Auth integration
- Full CRUD for Services, Products, Bookings & User Profiles
- Protected routes with role-based middleware (user/vendor/admin ready)
- Clean, scalable, and well-documented code
- Global error handling & input validation
- MongoDB with Mongoose ODM

## Tech Stack
- **Node.js** · **Express.js**
- **MongoDB** + **Mongoose**
- **JWT** + **Firebase Admin SDK**
- **bcryptjs**, **cors**, **helmet**, **dotenv**

## Quick Start

```bash
# Clone repo
git clone https://github.com/ashqrRhmn101/pate-care-server.git
cd pate-care-server

# Install dependencies
npm install

# Create .env (copy from example)
cp .env.example .env

# Run server
npm run dev
```

## API Endpoints

| Method | Endpoint              | Description                  | Access     |
|--------|-----------------------|------------------------------|------------|
| POST   | `/auth/register`      | Register new user            | Public     |
| POST   | `/auth/login`         | Login → returns JWT          | Public     |
| GET    | `/services`           | List all services            | Public     |
| GET    | `/services/:id`       | Get single service           | Public     |
| POST   | `/bookings`           | Create new booking           | Private    |
| GET    | `/profile`            | Get logged-in user profile   | Private    |
| PUT    | `/profile`            | Update user profile          | Private    |
| GET    | `/products`           | List all products            | Public     |

---

src/
├── controllers/    → Request handlers
├── models/         → Mongoose schemas
├── routes/         → API routes
├── middleware/     → Auth & error middleware
├── config/         → DB & Firebase config
├── utils/          → Helpers & response formatter
└── index.js        → Server entry point

*(More endpoints – admin, vendor, payments – coming soon!)*

## 🤝 Contributing
Contributions, issues, and feature requests are welcome!  
Feel free to fork → make changes → open a Pull Request.

## 📝 License
This project is licensed under the **MIT License** – see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Developer
**Md. Lavib Uddin Ashik**  
GitHub: [@ashqrRhmn101](https://github.com/ashqrRhmn101)  
Live Project: [https://pet-care-client-smoky.vercel.app](https://pet-care-client-smoky.vercel.app)

Made with lots of love for clean APIs and happy pets

**#PateCare #NodeJS #Express #MongoDB #Backend #FullStack #MERN**
