package com.listify.dto;

import com.listify.entity.Product;
import java.math.BigDecimal;
import java.time.LocalDateTime;

public record ProductResponse(
        Long id,
        String title,
        String description,
        BigDecimal price,
        String category,
        String imageUrl,
        String location,
        String phone,
        Integer stock,
        Long sellerId,
        String sellerName,
        LocalDateTime createdAt
) {
    public static ProductResponse from(Product product) {
        return new ProductResponse(
                product.getId(), product.getTitle(), product.getDescription(),
                product.getPrice(), product.getCategory(), product.getImageUrl(),
                product.getLocation(), product.getPhone(), product.getStock(),
                product.getSeller().getId(), product.getSeller().getFullName(),
                product.getCreatedAt()
        );
    }
}
