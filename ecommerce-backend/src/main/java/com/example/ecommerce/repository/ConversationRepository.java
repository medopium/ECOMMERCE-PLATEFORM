package com.example.ecommerce.repository;

import com.example.ecommerce.entities.Conversation;
import com.example.ecommerce.entities.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ConversationRepository extends JpaRepository<Conversation, Long> {
    List<Conversation> findByUser(User user);

    Optional<Conversation> findBySessionId(String sessionId);

    List<Conversation> findAllByOrderByCreatedAtDesc();
}
