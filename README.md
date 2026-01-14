# User Activity Microservice

An event-driven microservice built with Node.js, Express, Kafka, and MongoDB.
It processes user activity events asynchronously and exposes a REST API to query processed logs.

---

## Tech Stack
- Node.js
- Express
- Kafka (KafkaJS)
- MongoDB (Mongoose)
- Docker & Docker Compose
- Jest (Unit & Integration Tests)

---

## Project Structure
src/
├─ domain # Business entities
├─ application # Use cases
├─ infrastructure # Kafka & MongoDB adapters
├─ consumer # Kafka consumer
├─ producer # Kafka producer (CLI)
├─ interfaces # HTTP API (Express)
└─ config # Environment configuration



## Setup (Local Development)

### 

1. Clone the repository
git clone <REPO_URL>
cd user-activity-microservice


2. Create environment file
cp .env.example .env


3. Start infrastructure (Kafka + MongoDB)
docker-compose up -d


4. Install dependencies
npm install


5. Run the service
npm run dev


6. Produce a Test Event
npm run producer


7. Fetch Processed Logs
curl http://127.0.0.1:5050/api/logs

8. Health Check
curl http://127.0.0.1:5050/api/health

9. Running Tests
npm test