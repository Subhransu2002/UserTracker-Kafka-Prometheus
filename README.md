# Kaflytics: E2E Event-Driven User Enrollment Analytics

**Kaflytics** is an end-to-end event-driven analytics pipeline designed to track and monitor user enrollment activities in real-time. By capturing user interactions from a React frontend, sending them via a Spring Boot backend, queuing them through Apache Kafka, scraping them via Prometheus, and displaying them on Grafana, this project showcases a robust, production-grade telemetry and observability architecture.

---

## 🏗 Architecture Overview

```mermaid
graph TD
    A[React Frontend] -->|HTTP POST /producer/event| B[Spring Boot Producer]
    B -->|Publish Event| C[Kafka Broker: testy Topic]
    C -->|Consume Event| D[Spring Boot Consumer]
    D -->|Increment Metric| E[Micrometer Counter: kafka_events_received_total]
    F[Prometheus Scraper] -->|Pull Metrics /actuator/prometheus| E
    G[Grafana Dashboard] -->|Query| F
```

1. **User Interaction**: Users click "Book Now" or "Pay Now" on the React frontend.
2. **Event Production**: The frontend emits HTTP POST event payloads to the Spring Boot REST API (`/producer/event`).
3. **Kafka Streaming**: The Spring Boot backend acts as a Kafka Producer, publishing event tokens to the `testy` Kafka topic.
4. **Kafka Consumption**: A Spring Boot listener consumes events from the `testy` topic asynchronously.
5. **Observability Instrumentation**: The consumer increments a custom counter metric `kafka_events_received_total` registered via Micrometer `MeterRegistry`.
6. **Metrics Scraping**: Prometheus pulls telemetry from the Spring Boot `/actuator/prometheus` endpoint.
7. **Visualization**: Grafana queries Prometheus and displays real-time analytics graphs.

---

## 🛠 Tech Stack

* **Frontend**: React (Vite, React Router, TailwindCSS)
* **Backend**: Spring Boot 3.x, Java 21, Spring Kafka, Spring Boot Actuator, Micrometer
* **Infrastructure**: Apache Kafka (KRaft standalone), Prometheus, Grafana
* **Deployment VM**: Ubuntu Server 26.04

---

## ⚙ Setup & Run Instructions

### 1. VM Infrastructure Configuration
Make sure your VM has Kafka, Prometheus, and Grafana installed:
* **Kafka**: Running on standard port `9092`. Update `/opt/kafka/config/server.properties` advertised listeners to allow external access:
  ```properties
  advertised.listeners=PLAINTEXT://<VM_IP_ADDRESS>:9092
  ```
* **Prometheus**: Scrapes metrics from your Spring Boot app. Add the job to `/etc/prometheus/prometheus.yml`:
  ```yaml
    - job_name: "spring-boot"
      metrics_path: "/actuator/prometheus"
      static_configs:
        - targets: ["<YOUR_HOST_MACHINE_IP>:8080"]
  ```
* **Grafana**: Running on port `3000`. Set up Prometheus as the default data source.

### 2. Run the Spring Boot Backend
Configure application settings in `Backend/UserTracker-Kafka-Prometheus/src/main/resources/application.properties`:
```properties
spring.kafka.bootstrap-servers=<VM_IP_ADDRESS>:9092
management.endpoints.web.exposure.include=metrics,prometheus
```
Start the backend using Gradle:
```bash
cd Backend/UserTracker-Kafka-Prometheus
./gradlew bootRun
```

### 3. Run the React Frontend
Set backend target URL in frontend code to `http://localhost:8080`. Start the dev server:
```bash
cd Frontend
npm install
npm run dev
```

---

## 📊 Monitoring & Telemetry

Once the application is running, you can monitor user interactions:
* Access the Spring Boot Prometheus metrics at [http://localhost:8080/actuator/prometheus](http://localhost:8080/actuator/prometheus).
* Query the metric `kafka_events_received_total` on Prometheus [http://<VM_IP>:9090](http://<VM_IP>:9090).
* Create customized panels on Grafana [http://<VM_IP>:3000](http://<VM_IP>:3000) using the default Prometheus datasource.
