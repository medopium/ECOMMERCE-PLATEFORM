package com.example.ecommerce.service;

import com.example.ecommerce.dto.*;
import com.example.ecommerce.entities.*;
import com.example.ecommerce.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ChatbotService {

    private final ConversationRepository conversationRepository;
    private final MessageRepository messageRepository;
    private final ProductRepository productRepository;
    private final CategoryRepository categoryRepository;
    private final ProductService productService;

    private static final Map<String, List<String>> KEYWORD_MAPPINGS = new HashMap<>();
    private static final List<String> GREETINGS = Arrays.asList("hello", "hi", "hey", "bonjour", "salut",
            "good morning", "good afternoon");
    private static final List<String> THANKS = Arrays.asList("thank", "thanks", "merci", "appreciate");
    private static final List<String> HELP_KEYWORDS = Arrays.asList("help", "assist", "support", "aide");
    private static final List<String> ORDER_KEYWORDS = Arrays.asList("order", "buy", "purchase", "commande", "acheter");
    private static final List<String> PRICE_KEYWORDS = Arrays.asList("price", "cost", "how much", "prix", "coût");
    private static final List<String> RECOMMENDATION_KEYWORDS = Arrays.asList("recommend", "suggest", "best", "popular",
            "recommander");

    static {
        KEYWORD_MAPPINGS.put("phone", Arrays.asList("phone", "smartphone", "mobile", "iphone", "android", "téléphone"));
        KEYWORD_MAPPINGS.put("laptop", Arrays.asList("laptop", "computer", "pc", "notebook", "ordinateur"));
        KEYWORD_MAPPINGS.put("headphones",
                Arrays.asList("headphone", "earphone", "earbuds", "audio", "casque", "écouteurs"));
        KEYWORD_MAPPINGS.put("watch", Arrays.asList("watch", "smartwatch", "montre"));
        KEYWORD_MAPPINGS.put("tv", Arrays.asList("tv", "television", "screen", "télévision"));
        KEYWORD_MAPPINGS.put("clothes",
                Arrays.asList("clothes", "clothing", "shirt", "jacket", "pants", "dress", "vêtements"));
        KEYWORD_MAPPINGS.put("shoes", Arrays.asList("shoes", "sneakers", "boots", "chaussures"));
        KEYWORD_MAPPINGS.put("sports", Arrays.asList("sport", "fitness", "gym", "yoga", "exercise"));
        KEYWORD_MAPPINGS.put("books", Arrays.asList("book", "read", "literature", "livre"));
        KEYWORD_MAPPINGS.put("home", Arrays.asList("home", "furniture", "decor", "lamp", "sofa", "maison"));
    }

    @Transactional
    public ChatResponse processMessage(ChatRequest request) {
        Conversation conversation = getOrCreateConversation(request.getSessionId());

        // Save user message
        Message userMessage = Message.builder()
                .content(request.getMessage())
                .sender(SenderType.USER)
                .timestamp(LocalDateTime.now())
                .conversation(conversation)
                .build();
        conversation.addMessage(userMessage);
        messageRepository.save(userMessage);

        // Generate bot response
        String botResponse = generateResponse(request.getMessage().toLowerCase());
        List<ProductDTO> suggestedProducts = findRelevantProducts(request.getMessage().toLowerCase());

        // Save bot message
        Message botMessage = Message.builder()
                .content(botResponse)
                .sender(SenderType.BOT)
                .timestamp(LocalDateTime.now())
                .conversation(conversation)
                .build();
        conversation.addMessage(botMessage);
        messageRepository.save(botMessage);

        conversationRepository.save(conversation);

        return ChatResponse.builder()
                .message(botResponse)
                .sender(SenderType.BOT)
                .timestamp(LocalDateTime.now())
                .sessionId(conversation.getSessionId())
                .suggestedProducts(suggestedProducts)
                .build();
    }

    private Conversation getOrCreateConversation(String sessionId) {
        if (sessionId != null) {
            return conversationRepository.findBySessionId(sessionId)
                    .orElseGet(() -> createNewConversation(sessionId));
        }
        return createNewConversation(UUID.randomUUID().toString());
    }

    private Conversation createNewConversation(String sessionId) {
        Conversation conversation = Conversation.builder()
                .sessionId(sessionId)
                .createdAt(LocalDateTime.now())
                .messages(new ArrayList<>())
                .build();
        return conversationRepository.save(conversation);
    }

    private String generateResponse(String message) {
        // Check for greetings
        if (containsAny(message, GREETINGS)) {
            return "Hello! 👋 Welcome to our store! I'm here to help you find the perfect products. " +
                    "What are you looking for today? You can ask me about electronics, clothing, sports equipment, books, or home decor!";
        }

        // Check for thanks
        if (containsAny(message, THANKS)) {
            return "You're welcome! 😊 Is there anything else I can help you with? " +
                    "Feel free to ask about our products or how to place an order!";
        }

        // Check for help requests
        if (containsAny(message, HELP_KEYWORDS)) {
            return "I'd be happy to help! 🛒 Here's what I can do for you:\n" +
                    "• Browse products by category (electronics, clothing, sports, books, home)\n" +
                    "• Get product recommendations\n" +
                    "• Help you with the ordering process\n" +
                    "• Answer questions about prices and availability\n\n" +
                    "Just tell me what you're looking for!";
        }

        // Check for order-related questions
        if (containsAny(message, ORDER_KEYWORDS)) {
            return "Great! To place an order, simply:\n" +
                    "1. Browse our products on the home page\n" +
                    "2. Add items to your cart\n" +
                    "3. Go to checkout and fill in your details\n" +
                    "4. Confirm your order!\n\n" +
                    "You don't need an account to order. Would you like me to suggest some products?";
        }

        // Check for price-related questions
        if (containsAny(message, PRICE_KEYWORDS)) {
            return "Our products range from $34.99 for books to $1,499.99 for premium laptops. 💰\n" +
                    "What category are you interested in? I can show you products in your budget!";
        }

        // Check for recommendation requests
        if (containsAny(message, RECOMMENDATION_KEYWORDS)) {
            return "Based on popular choices, I recommend checking out:\n" +
                    "📱 Smartphone Pro Max - Our bestselling phone\n" +
                    "💻 Laptop Ultra - Perfect for work and gaming\n" +
                    "🎧 Wireless Earbuds - Premium audio experience\n\n" +
                    "Would you like more details on any of these?";
        }

        // Check for product-specific keywords
        for (Map.Entry<String, List<String>> entry : KEYWORD_MAPPINGS.entrySet()) {
            if (containsAny(message, entry.getValue())) {
                return getProductCategoryResponse(entry.getKey());
            }
        }

        // Check for category names
        if (message.contains("electronic")) {
            return "We have amazing electronics! 📱💻\n" +
                    "• Smartphones starting at $999.99\n" +
                    "• Laptops from $1,499.99\n" +
                    "• Smart watches, earbuds, and TVs\n\n" +
                    "Would you like me to show you our bestsellers?";
        }

        // Default response
        return "I'm here to help you find the perfect products! 🛍️\n\n" +
                "You can ask me about:\n" +
                "• Electronics (phones, laptops, TVs)\n" +
                "• Clothing (jackets, shoes, t-shirts)\n" +
                "• Sports equipment\n" +
                "• Books\n" +
                "• Home & Garden items\n\n" +
                "What interests you today?";
    }

    private String getProductCategoryResponse(String category) {
        switch (category) {
            case "phone":
                return "Great choice! 📱 We have the latest smartphones:\n" +
                        "• Smartphone Pro Max - $999.99 (5G, advanced camera)\n" +
                        "Check out our Electronics section for more options!";
            case "laptop":
                return "Looking for a laptop? 💻 Check out:\n" +
                        "• Laptop Ultra - $1,499.99 (powerful, great for work & gaming)\n" +
                        "Perfect for professionals and students alike!";
            case "headphones":
                return "For audio lovers! 🎧\n" +
                        "• Wireless Earbuds - $199.99 (noise cancellation, premium sound)\n" +
                        "Perfect for music, calls, and workouts!";
            case "watch":
                return "Smart watches are trending! ⌚\n" +
                        "• Smart Watch Series 5 - $349.99 (health tracking, fitness features)\n" +
                        "Track your health and stay connected!";
            case "tv":
                return "Movie night ready! 📺\n" +
                        "• 4K Smart TV 55\" - $699.99 (Ultra HD, streaming apps)\n" +
                        "Bring the cinema experience home!";
            case "clothes":
                return "Fashion finds! 👔\n" +
                        "• Classic Denim Jacket - $89.99\n" +
                        "• Cotton T-Shirt Pack - $49.99\n" +
                        "• Winter Coat - $199.99\n" +
                        "Browse our Clothing section for the latest styles!";
            case "shoes":
                return "Step up your style! 👟\n" +
                        "• Running Sneakers - $129.99 (advanced cushioning)\n" +
                        "Comfort meets performance!";
            case "sports":
                return "Get fit! 💪\n" +
                        "• Yoga Mat Premium - $39.99\n" +
                        "• Dumbbell Set - $149.99\n" +
                        "• Tennis Racket Pro - $189.99\n" +
                        "Everything you need for your workout!";
            case "books":
                return "For book lovers! 📚\n" +
                        "• Programming Masterclass - $49.99\n" +
                        "• Business Strategy - $34.99\n" +
                        "Expand your knowledge!";
            case "home":
                return "Home sweet home! 🏠\n" +
                        "• Modern Table Lamp - $59.99\n" +
                        "• Indoor Plant Set - $79.99\n" +
                        "• Comfortable Sofa - $899.99\n" +
                        "Make your space beautiful!";
            default:
                return "I can help you find products in that category. Let me show you what we have!";
        }
    }

    private List<ProductDTO> findRelevantProducts(String message) {
        List<Product> products = new ArrayList<>();

        for (Map.Entry<String, List<String>> entry : KEYWORD_MAPPINGS.entrySet()) {
            if (containsAny(message, entry.getValue())) {
                products.addAll(productRepository.searchProducts(entry.getKey()));
            }
        }

        // Also search for category names
        List<String> categoryNames = Arrays.asList("electronics", "clothing", "sports", "books", "home");
        for (String catName : categoryNames) {
            if (message.contains(catName)) {
                categoryRepository.findByName(catName.substring(0, 1).toUpperCase() + catName.substring(1))
                        .ifPresent(cat -> products.addAll(productRepository.findByCategoryId(cat.getId())));
            }
        }

        // Limit to 4 products and convert to DTOs
        return products.stream()
                .distinct()
                .limit(4)
                .map(productService::convertToDTO)
                .collect(Collectors.toList());
    }

    private boolean containsAny(String message, List<String> keywords) {
        return keywords.stream().anyMatch(message::contains);
    }

    public List<ConversationDTO> getAllConversations() {
        return conversationRepository.findAllByOrderByCreatedAtDesc().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public ConversationDTO getConversation(Long id) {
        Conversation conversation = conversationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Conversation not found with id: " + id));
        return convertToDTO(conversation);
    }

    private ConversationDTO convertToDTO(Conversation conversation) {
        List<MessageDTO> messages = conversation.getMessages().stream()
                .map(msg -> MessageDTO.builder()
                        .id(msg.getId())
                        .content(msg.getContent())
                        .sender(msg.getSender())
                        .timestamp(msg.getTimestamp())
                        .build())
                .collect(Collectors.toList());

        return ConversationDTO.builder()
                .id(conversation.getId())
                .createdAt(conversation.getCreatedAt())
                .sessionId(conversation.getSessionId())
                .username(conversation.getUser() != null ? conversation.getUser().getUsername() : "Guest")
                .messages(messages)
                .build();
    }
}
