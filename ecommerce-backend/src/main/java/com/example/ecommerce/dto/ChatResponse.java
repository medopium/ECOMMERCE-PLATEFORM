package com.example.ecommerce.dto;

import com.example.ecommerce.entities.SenderType;
import lombok.*;
import java.time.LocalDateTime;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ChatResponse {
    private String message;
    private SenderType sender;
    private LocalDateTime timestamp;
    private String sessionId;
    private List<ProductDTO> suggestedProducts;
}
