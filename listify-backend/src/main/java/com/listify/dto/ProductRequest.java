package com.listify.dto;

import jakarta.validation.constraints.*;
import java.math.BigDecimal;

public record ProductRequest(
        @NotBlank @Size(max = 150) String title,
        @NotBlank @Size(max = 3000) String description,
        @NotNull @DecimalMin("0.01") BigDecimal price,
        @NotBlank @Size(max = 80) String category,
        @Size(max = 1000) String imageUrl,
        @Size(max = 120) String location,
        @Size(max = 30) String phone,
        @NotNull @Min(1) @Max(100000) Integer stock
) {}
