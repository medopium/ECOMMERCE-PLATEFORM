package com.example.ecommerce.dto;

import lombok.*;
import java.time.LocalDateTime;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ConversationDTO {
    private Long id;
    private LocalDateTime createdAt;
    private String sessionId;
    private String username;
    private List<MessageDTO> messages;
}
