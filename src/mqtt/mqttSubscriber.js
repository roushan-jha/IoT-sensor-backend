import mqtt from "mqtt";
import SensorReading from "../models/SensorReading.js";

const MQTT_BROKER = "mqtt://test.mosquitto.org";
const TOPIC = "iot/sensor/+/temperature";

const client = mqtt.connect(MQTT_BROKER);

client.on("connect", () => {
  console.log("📡 MQTT Connected");
  client.subscribe(TOPIC, (err) => {
    if (err) {
      console.error("❌ MQTT Subscription Error:", err.message);
    } else {
      console.log(`✅ Subscribed to topic: ${TOPIC}`);
    }
  });
});

client.on("message", async (topic, message) => {
  try {
    // extract from iot/sensor/<deviceId>/temperature
    const deviceId = topic.split("/")[2];
    const temperature = parseFloat(message.toString());

    if (isNaN(temperature)) {
      console.log("⚠️ Invalid temperature received");
      return;
    }

    const reading = await SensorReading.create({
      deviceId,
      temperature,
      timestamp: Date.now(),
    });

    console.log(`💾 MQTT Data Saved: ${deviceId} → ${temperature}`);
  } catch (error) {
    console.error("❌ MQTT Processing Error:", error.message);
  }
});
