package com.example.ecommerce.dto;

import lombok.*;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class OrderRequest {
    private String customerName;
    private String customerAddress;
    private String customerPhone;
    private String customerEmail;
    private List<OrderItemRequest> items;
    private String sessionId; // For guest cart
}
