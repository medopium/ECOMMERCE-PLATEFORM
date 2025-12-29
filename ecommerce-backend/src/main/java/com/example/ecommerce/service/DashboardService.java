package com.example.ecommerce.service;

import com.example.ecommerce.dto.DashboardStats;
import com.example.ecommerce.entities.OrderStatus;
import com.example.ecommerce.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class DashboardService {

    private final ProductRepository productRepository;
    private final OrderRepository orderRepository;
    private final UserRepository userRepository;
    private final CategoryRepository categoryRepository;
    private final ConversationRepository conversationRepository;

    public DashboardStats getStats() {
        return DashboardStats.builder()
                .totalProducts(productRepository.count())
                .totalOrders(orderRepository.count())
                .pendingOrders(orderRepository.findByStatus(OrderStatus.PENDING).size())
                .totalUsers(userRepository.count())
                .totalCategories(categoryRepository.count())
                .totalConversations(conversationRepository.count())
                .build();
    }
}
