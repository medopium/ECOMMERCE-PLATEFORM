package com.example.ecommerce.service;

import com.example.ecommerce.dto.*;
import com.example.ecommerce.entities.*;
import com.example.ecommerce.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class CartService {

    private final CartRepository cartRepository;
    private final CartItemRepository cartItemRepository;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;

    public CartDTO getCart(String sessionId, Long userId) {
        Cart cart = getOrCreateCart(sessionId, userId);
        return convertToDTO(cart);
    }

    @Transactional
    public CartDTO addToCart(String sessionId, Long userId, CartItemRequest request) {
        Cart cart = getOrCreateCart(sessionId, userId);

        Product product = productRepository.findById(request.getProductId())
                .orElseThrow(() -> new RuntimeException("Product not found with id: " + request.getProductId()));

        Optional<CartItem> existingItem = cartItemRepository.findByCartAndProduct(cart, product);

        if (existingItem.isPresent()) {
            CartItem item = existingItem.get();
            item.setQuantity(item.getQuantity() + request.getQuantity());
            cartItemRepository.save(item);
        } else {
            CartItem newItem = CartItem.builder()
                    .cart(cart)
                    .product(product)
                    .quantity(request.getQuantity())
                    .build();
            cart.addItem(newItem);
            cartItemRepository.save(newItem);
        }

        return convertToDTO(cart);
    }

    @Transactional
    public CartDTO updateCartItem(String sessionId, Long userId, Long itemId, Integer quantity) {
        Cart cart = getOrCreateCart(sessionId, userId);

        CartItem item = cartItemRepository.findById(itemId)
                .orElseThrow(() -> new RuntimeException("Cart item not found with id: " + itemId));

        if (!item.getCart().getId().equals(cart.getId())) {
            throw new RuntimeException("Cart item does not belong to this cart");
        }

        if (quantity <= 0) {
            cart.removeItem(item);
            cartItemRepository.delete(item);
        } else {
            item.setQuantity(quantity);
            cartItemRepository.save(item);
        }

        return convertToDTO(cart);
    }

    @Transactional
    public CartDTO removeFromCart(String sessionId, Long userId, Long itemId) {
        Cart cart = getOrCreateCart(sessionId, userId);

        CartItem item = cartItemRepository.findById(itemId)
                .orElseThrow(() -> new RuntimeException("Cart item not found with id: " + itemId));

        if (!item.getCart().getId().equals(cart.getId())) {
            throw new RuntimeException("Cart item does not belong to this cart");
        }

        cart.removeItem(item);
        cartItemRepository.delete(item);

        return convertToDTO(cart);
    }

    @Transactional
    public void clearCart(String sessionId, Long userId) {
        Cart cart = getOrCreateCart(sessionId, userId);
        cartItemRepository.deleteByCart(cart);
        cart.getItems().clear();
    }

    private Cart getOrCreateCart(String sessionId, Long userId) {
        Cart cart = null;

        if (userId != null) {
            cart = cartRepository.findByUserId(userId).orElse(null);
        }

        if (cart == null && sessionId != null) {
            cart = cartRepository.findBySessionId(sessionId).orElse(null);
        }

        if (cart == null) {
            User user = null;
            if (userId != null) {
                user = userRepository.findById(userId).orElse(null);
            }

            cart = Cart.builder()
                    .user(user)
                    .sessionId(sessionId)
                    .items(new ArrayList<>())
                    .build();
            cart = cartRepository.save(cart);
        }

        return cart;
    }

    private CartDTO convertToDTO(Cart cart) {
        List<CartItemDTO> items = cart.getItems().stream()
                .map(this::convertItemToDTO)
                .collect(Collectors.toList());

        BigDecimal totalPrice = items.stream()
                .map(CartItemDTO::getSubtotal)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        int totalItems = items.stream()
                .mapToInt(CartItemDTO::getQuantity)
                .sum();

        return CartDTO.builder()
                .id(cart.getId())
                .items(items)
                .totalPrice(totalPrice)
                .totalItems(totalItems)
                .build();
    }

    private CartItemDTO convertItemToDTO(CartItem item) {
        return CartItemDTO.builder()
                .id(item.getId())
                .productId(item.getProduct().getId())
                .productName(item.getProduct().getName())
                .productImage(item.getProduct().getImageUrl())
                .productPrice(item.getProduct().getPrice())
                .quantity(item.getQuantity())
                .subtotal(item.getSubtotal())
                .build();
    }
}
