package com.listify.service;

import com.listify.dto.*;
import com.listify.entity.Product;
import com.listify.entity.User;
import com.listify.repository.ProductRepository;
import com.listify.repository.UserRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.Locale;

@Service
public class ProductService {
    private final ProductRepository productRepository;
    private final UserRepository userRepository;

    public ProductService(ProductRepository productRepository, UserRepository userRepository) {
        this.productRepository = productRepository;
        this.userRepository = userRepository;
    }

    public List<ProductResponse> getAll(String search, String category) {
        return productRepository.findAll().stream()
                .filter(p -> search == null || search.isBlank()
                        || p.getTitle().toLowerCase(Locale.ROOT).contains(search.toLowerCase(Locale.ROOT))
                        || p.getDescription().toLowerCase(Locale.ROOT).contains(search.toLowerCase(Locale.ROOT)))
                .filter(p -> category == null || category.isBlank()
                        || p.getCategory().equalsIgnoreCase(category))
                .sorted((a, b) -> b.getCreatedAt().compareTo(a.getCreatedAt()))
                .map(ProductResponse::from)
                .toList();
    }

    public ProductResponse getById(Long id) {
        return ProductResponse.from(findProduct(id));
    }

    public List<ProductResponse> getMyProducts(String email) {
        User seller = getUser(email);
        return productRepository.findBySellerIdOrderByCreatedAtDesc(seller.getId())
                .stream().map(ProductResponse::from).toList();
    }

    public ProductResponse create(ProductRequest request, String email) {
        Product product = new Product();
        applyRequest(product, request);
        product.setSeller(getUser(email));
        return ProductResponse.from(productRepository.save(product));
    }

    public ProductResponse update(Long id, ProductRequest request, String email, boolean admin) {
        Product product = findProduct(id);
        if (!admin && !product.getSeller().getEmail().equalsIgnoreCase(email)) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "You can only edit your own listing");
        }
        applyRequest(product, request);
        return ProductResponse.from(productRepository.save(product));
    }

    public void delete(Long id, String email, boolean admin) {
        Product product = findProduct(id);
        if (!admin && !product.getSeller().getEmail().equalsIgnoreCase(email)) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "You can only delete your own listing");
        }
        productRepository.delete(product);
    }

    public List<ProductResponse> getAllForAdmin() {
        return productRepository.findAll().stream().map(ProductResponse::from).toList();
    }

    private void applyRequest(Product product, ProductRequest request) {
        product.setTitle(request.title().trim());
        product.setDescription(request.description().trim());
        product.setPrice(request.price());
        product.setCategory(request.category().trim());
        product.setImageUrl(request.imageUrl());
        product.setLocation(request.location());
        product.setPhone(request.phone());
        product.setStock(request.stock());
    }

    private Product findProduct(Long id) {
        return productRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Listing not found"));
    }

    private User getUser(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found"));
    }
}
