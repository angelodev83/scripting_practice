# 🐳 YAML, Docker, and CI/CD Exercises

Welcome! This project is designed to help you **practice YAML, Docker, Docker Compose, and GitHub Actions** through a series of **hands-on exercises**.  
Each section goes from **zero to hero** – starting simple and building up to real-world workflows.  

---

## 📘 Part 1: Dockerfile Exercises (5 levels)

### **Exercise 1 – Basic Node.js App**
- Create a Dockerfile that:
  - Uses `node:20-alpine`
  - Sets `/app` as working directory
  - Copies `index.js`
  - Runs `node index.js`

✅ Goal: Understand `FROM`, `WORKDIR`, `COPY`, `CMD`.  

---

### **Exercise 2 – Dependencies & Environment Variables**
- Add `package.json`
- Install dependencies with `npm install`
- Define `ENV GREETING=Hello Docker`
- Run app that prints the greeting

✅ Goal: Learn `RUN`, `ENV`, `CMD`.  

---

### **Exercise 3 – Multi-stage Build**
- Use **builder stage** for installing deps
- Copy only needed files into final image

✅ Goal: Optimize image size with **multi-stage builds**.  

---

### **Exercise 4 – Web App with Exposed Port**
- Create an Express app on port 3000
- Expose port 3000
- Run app with `node index.js`

✅ Goal: Learn `EXPOSE` and running a web server inside Docker.  

---

### **Exercise 5 – Advanced: Optimized Build**
- Multi-stage build
- Set `NODE_ENV=production`
- Add `HEALTHCHECK`
- Minimize layers

✅ Goal: Production-ready **optimized Dockerfile**.  

---

## 📘 Part 2: Docker Compose Exercises (3 levels)

### **Exercise 1 – Single Service**
- Run a Node.js app using Compose
- Mount local folder into container
- Map port `3000:3000`

✅ Goal: Learn single service Compose.  

---

### **Exercise 2 – App + Database**
- Add PostgreSQL as second service
- Use `depends_on` to start DB first
- Store DB data in a volume
- Pass environment variables to app

✅ Goal: Multi-service setup with **dependencies & volumes**.  

---

### **Exercise 3 – Full Stack App with Redis**
- Node.js app + PostgreSQL + Redis
- Each runs as its own service
- Use volumes for persistence
- Expose app on port 3000

✅ Goal: Advanced **multi-service Compose** project.  

---

## 📘 Part 3: GitHub Actions (3 pipelines)

### **Exercise 1 – Basic CI**
- Trigger on push to `main`
- Checkout code
- Setup Node.js
- Run `npm install` + `npm test`

✅ Goal: First **CI pipeline**.  

---

### **Exercise 2 – Lint + Test**
- Trigger on pull request
- Add `npm run lint` before `npm test`

✅ Goal: Enforce **quality gates** in PRs.  

---

### **Exercise 3 – Multi-job CI/CD**
- Jobs:
  - `build`: install & test
  - `lint`: run linter
  - `deploy`: depends on both
- Deploy job runs dummy step (`echo "Deploying..."`)

✅ Goal: Full **CI/CD pipeline** with dependencies.  

---

## 🛠 How to Run the Validator

We added a **Node.js validator script** that checks your YAML & Dockerfiles.  

1. Install dependencies:
   ```bash
   npm install
