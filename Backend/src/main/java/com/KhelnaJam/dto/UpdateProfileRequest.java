package com.KhelnaJam.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
public class UpdateProfileRequest {
    @NotBlank(message = "Name is required")
    @Size(min = 2, max = 60, message = "Name must be 2–60 characters")
    private String name;

    @Pattern(regexp = "^$|^\\+?[0-9\\s-]{7,15}$", message = "Enter a valid phone number")
    private String phone;

    private String avatarUrl;
}