package com.example.ecommerce.dto;

import com.example.ecommerce.entities.OrderStatus;
import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class OrderDTO {
    private Long id;
    private LocalDateTime orderDate;
    private OrderStatus status;
    private BigDecimal totalPrice;
    private String customerName;
    private String customerAddress;
    private String customerPhone;
    private String customerEmail;
    private List<OrderItemDTO> items;
}
