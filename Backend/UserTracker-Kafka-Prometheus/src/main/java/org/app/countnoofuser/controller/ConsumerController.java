package org.app.countnoofuser.controller;

import io.micrometer.core.instrument.Counter;
import io.micrometer.core.instrument.MeterRegistry;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Service;

@Service
public class ConsumerController {

    private final Counter kafkaEventsCounter;

    public ConsumerController(MeterRegistry meterRegistry) {
        this.kafkaEventsCounter = Counter.builder("kafka_events_received_total")
                .description("Total number of Kafka events received")
                .register(meterRegistry);
    }

    @KafkaListener(topics = "testy", groupId = "metrics-consumer-group")
    public void listen(String eventData) {
        System.out.println("Received event: " + eventData);
        kafkaEventsCounter.increment();
    }
}
