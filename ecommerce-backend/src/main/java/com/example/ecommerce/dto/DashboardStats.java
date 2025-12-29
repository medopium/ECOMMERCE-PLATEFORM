package com.example.ecommerce.dto;

import lombok.*;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class DashboardStats {
    private long totalProducts;
    private long totalOrders;
    private long pendingOrders;
    private long totalUsers;
    private long totalCategories;
    private long totalConversations;
}
