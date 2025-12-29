package com.example.ecommerce.repository;

import com.example.ecommerce.entities.Order;
import com.example.ecommerce.entities.OrderStatus;
import com.example.ecommerce.entities.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface OrderRepository extends JpaRepository<Order, Long> {
    List<Order> findByUser(User user);

    List<Order> findByUserId(Long userId);

    List<Order> findByStatus(OrderStatus status);

    List<Order> findByCustomerEmail(String email);

    List<Order> findAllByOrderByOrderDateDesc();
}
