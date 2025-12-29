package com.example.ecommerce.config;

import com.example.ecommerce.entities.*;
import com.example.ecommerce.repository.*;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.Arrays;
import java.util.HashSet;
import java.util.List;

@Component
@RequiredArgsConstructor
@Slf4j
public class DataInitializer implements CommandLineRunner {

    private final RoleRepository roleRepository;
    private final UserRepository userRepository;
    private final CategoryRepository categoryRepository;
    private final ProductRepository productRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    @Transactional
    public void run(String... args) {
        initRoles();
        initUsers();
        initCategoriesAndProducts();
        log.info("Sample data initialized successfully!");
    }

    private void initRoles() {
        if (roleRepository.count() == 0) {
            Arrays.stream(RoleType.values()).forEach(roleType -> {
                Role role = Role.builder().name(roleType).build();
                roleRepository.save(role);
            });
            log.info("Roles initialized");
        }
    }

    private void initUsers() {
        if (userRepository.count() == 0) {
            // Admin user
            createUser("admin", "admin@ecommerce.com", "admin123", RoleType.ADMIN);

            // Agent user
            createUser("agent", "agent@ecommerce.com", "agent123", RoleType.AGENT);

            // Client user
            createUser("client", "client@ecommerce.com", "client123", RoleType.CLIENT);

            log.info("Users initialized");
        }
    }

    private void createUser(String username, String email, String password, RoleType roleType) {
        Role role = roleRepository.findByName(roleType)
                .orElseThrow(() -> new RuntimeException("Role not found: " + roleType));

        User user = User.builder()
                .username(username)
                .email(email)
                .password(passwordEncoder.encode(password))
                .roles(new HashSet<>(List.of(role)))
                .build();

        userRepository.save(user);
    }

    private void initCategoriesAndProducts() {
        if (categoryRepository.count() == 0) {
            // Electronics Category
            Category electronics = Category.builder()
                    .name("Electronics")
                    .description("Electronic devices and gadgets")
                    .imageUrl("https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400")
                    .build();
            categoryRepository.save(electronics);

            // Clothing Category
            Category clothing = Category.builder()
                    .name("Clothing")
                    .description("Fashion and apparel")
                    .imageUrl("https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400")
                    .build();
            categoryRepository.save(clothing);

            // Home & Garden Category
            Category home = Category.builder()
                    .name("Home & Garden")
                    .description("Home decor and garden supplies")
                    .imageUrl("https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=400")
                    .build();
            categoryRepository.save(home);

            // Sports Category
            Category sports = Category.builder()
                    .name("Sports")
                    .description("Sports equipment and accessories")
                    .imageUrl("https://images.unsplash.com/photo-1461896836934- voices-300x200?w=400")
                    .build();
            categoryRepository.save(sports);

            // Books Category
            Category books = Category.builder()
                    .name("Books")
                    .description("Books and literature")
                    .imageUrl("https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=400")
                    .build();
            categoryRepository.save(books);

            // Electronics Products
            createProduct("Smartphone Pro Max", "Latest flagship smartphone with advanced camera and 5G connectivity",
                    new BigDecimal("999.99"), "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400", 50,
                    electronics);
            createProduct("Wireless Earbuds", "Premium wireless earbuds with noise cancellation",
                    new BigDecimal("199.99"), "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400", 100,
                    electronics);
            createProduct("Laptop Ultra", "Powerful laptop for professionals and gamers",
                    new BigDecimal("1499.99"), "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400", 30,
                    electronics);
            createProduct("Smart Watch Series 5", "Health and fitness tracking smartwatch",
                    new BigDecimal("349.99"), "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400", 75,
                    electronics);
            createProduct("4K Smart TV 55\"", "Ultra HD Smart TV with streaming apps",
                    new BigDecimal("699.99"), "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400", 25,
                    electronics);

            // Clothing Products
            createProduct("Classic Denim Jacket", "Timeless denim jacket for any occasion",
                    new BigDecimal("89.99"), "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400", 60,
                    clothing);
            createProduct("Running Sneakers", "Comfortable running shoes with advanced cushioning",
                    new BigDecimal("129.99"), "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400", 80,
                    clothing);
            createProduct("Cotton T-Shirt Pack", "Pack of 3 premium cotton t-shirts",
                    new BigDecimal("49.99"), "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400", 150,
                    clothing);
            createProduct("Winter Coat", "Warm and stylish winter coat",
                    new BigDecimal("199.99"), "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=400", 40,
                    clothing);

            // Home & Garden Products
            createProduct("Modern Table Lamp", "Elegant LED table lamp with adjustable brightness",
                    new BigDecimal("59.99"), "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400", 45,
                    home);
            createProduct("Indoor Plant Set", "Set of 3 low-maintenance indoor plants",
                    new BigDecimal("79.99"), "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=400", 35,
                    home);
            createProduct("Comfortable Sofa", "3-seater comfortable sofa in modern design",
                    new BigDecimal("899.99"), "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400", 15,
                    home);

            // Sports Products
            createProduct("Yoga Mat Premium", "Non-slip eco-friendly yoga mat",
                    new BigDecimal("39.99"), "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400", 100,
                    sports);
            createProduct("Dumbbell Set", "Adjustable dumbbell set for home gym",
                    new BigDecimal("149.99"), "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400", 50,
                    sports);
            createProduct("Tennis Racket Pro", "Professional-grade tennis racket",
                    new BigDecimal("189.99"), "https://images.unsplash.com/photo-1617083934551-ac1f1c68a0e1?w=400", 30,
                    sports);

            // Books Products
            createProduct("Programming Masterclass", "Complete guide to modern programming",
                    new BigDecimal("49.99"), "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400", 200,
                    books);
            createProduct("Business Strategy", "Essential business strategies for success",
                    new BigDecimal("34.99"), "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400", 150,
                    books);

            log.info("Categories and products initialized");
        }
    }

    private void createProduct(String name, String description, BigDecimal price,
            String imageUrl, Integer stock, Category category) {
        Product product = Product.builder()
                .name(name)
                .description(description)
                .price(price)
                .imageUrl(imageUrl)
                .stock(stock)
                .active(true)
                .category(category)
                .build();
        productRepository.save(product);
    }
}
