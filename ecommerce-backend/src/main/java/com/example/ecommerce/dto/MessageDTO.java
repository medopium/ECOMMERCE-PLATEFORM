package com.example.ecommerce.dto;

import com.example.ecommerce.entities.SenderType;
import lombok.*;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class MessageDTO {
    private Long id;
    private String content;
    private SenderType sender;
    private LocalDateTime timestamp;
}
