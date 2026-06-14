package org.app.countnoofuser.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/producer")
public class ProducerController {
    private static final String TOPIC_NAME = "testy";

    private final KafkaTemplate<String, String> kafkaTemplate;

    @Autowired
    public ProducerController(KafkaTemplate<String, String> kafkaTemplate) {
        this.kafkaTemplate = kafkaTemplate;
    }

    @PostMapping("/event")
    public void sendEventToKafka(@RequestBody String eventData) {
        kafkaTemplate.send(TOPIC_NAME, "userEvent", eventData)
            .whenComplete((result, ex) -> {
                if (ex != null) {
                    System.err.println("Error sending message to Kafka: " + ex.getMessage());
                } else {
                    System.out.println("Message sent to Kafka, offset: " + result.getRecordMetadata().offset());
                }
            });
    }
}
