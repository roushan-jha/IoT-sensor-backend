# Node.js IoT Sensor Backend

A Node.js backend service that ingests IoT sensor temperature readings, persists them to MongoDB Atlas, and exposes REST APIs with MQTT integration.

---

## 🛠️ Tech Stack

- **Node.js** 20 LTS | **Express.js** | **MongoDB Atlas** | **Mongoose** | **MQTT.js**

---

## 📁 Project Structure

    src/
    │
    ├── config/
    │   └── db.js
    │
    ├── controllers/
    │   └── sensorController.js
    │
    ├── models/
    │   └── SensorReading.js
    │
    ├── routes/
    │   └── sensorRoutes.js
    │
    ├── mqtt/
    │   └── mqttSubscriber.js
    │
    └── app.js

---

## 🚀 Installation

### 1️⃣ Clone Repository

```bash
git clone https://github.com/roushan-jha/iot-sensor-backend.git
cd iot-sensor-backend
```

### 2️⃣ Install Dependencies

```bash
npm install
```

### 3️⃣ Configure Environment Variables

Create a `.env` file in the root directory:

```env
PORT=8000
MONGO_URI=your_mongodb_atlas_connection_string
```

---

## ▶️ Run the Server

```bash
npm run dev
```

**Expected console output:**

```
✅ MongoDB Connected
✅ MQTT Client Connected
📡 Subscribed to iot/sensor/+/temperature
🚀 Server running on port 8000
```

---

## 🌐 REST API Documentation

### 📥 Ingest Sensor Reading

**Endpoint**

```
POST /api/sensor/ingest
```

**Request Body**

```json
{
  "deviceId": "sensor-01",
  "temperature": 32.5
}
```

**Notes**

- `deviceId` and `temperature` are **required**
- If `timestamp` is not provided, the server uses the current time

---

### 📤 Get Latest Reading for a Device

**Endpoint**

```
GET /api/sensor/:deviceId/latest
```

**Example**

```
GET /api/sensor/sensor-01/latest
```

---

## 📡 MQTT Integration

The server subscribes to the topic:

```
iot/sensor/<deviceId>/temperature
```

Whenever a temperature value is published to this topic, it is **automatically stored in MongoDB**.

### 🧪 Test MQTT Flow

**1️⃣ Keep the backend running**

```bash
npm run dev
```

**2️⃣ Publish a message from terminal:**

```bash
mosquitto_pub -h test.mosquitto.org -t iot/sensor/sensor-77/temperature -m '{"temperature": 29.4}'
```

**3️⃣ Backend console should display:**

```
✅ MQTT: Saved reading for device sensor-77: 29.4°C
```

**4️⃣ Retrieve the stored value using the API:**

```bash
curl http://localhost:8000/api/sensor/sensor-77/latest
```

---

## ☁️ MongoDB Atlas

- Uses MongoDB Atlas **Free Tier**
- Data stored in the `sensorreadings` collection
- Indexed by `deviceId` for faster queries

---

## 👨‍💻 Author

Developed as part of a **Node.js Backend Internship Assignment**.

**Roushan Kumar Jha**  
GitHub: [@roushan-jha](https://github.com/roushan-jha)

---
