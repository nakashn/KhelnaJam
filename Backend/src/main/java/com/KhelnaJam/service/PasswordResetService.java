package com.KhelnaJam.service;

import com.KhelnaJam.entity.PasswordResetToken;
import com.KhelnaJam.entity.User;
import com.KhelnaJam.repository.PasswordResetTokenRepository;
import com.KhelnaJam.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.security.SecureRandom;
import java.time.Instant;
import java.util.Base64;
import java.util.HexFormat;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class PasswordResetService {

    private final UserRepository userRepository;
    private final PasswordResetTokenRepository tokenRepository;
    private final PasswordEncoder passwordEncoder;
    private final EmailService emailService;

    @Value("${app.reset.base-url}")
    private String resetBaseUrl;

    @Value("${app.reset.expiry-minutes:15}")
    private int expiryMinutes;

    @Transactional
    public void requestReset(String email) {
        Optional<User> userOpt = userRepository.findByEmail(email);
        if (userOpt.isEmpty()) {
            // Prevent account enumeration — silently succeed
            return;
        }
        User user = userOpt.get();

        // Invalidate all previous unused tokens for this user
        tokenRepository.deleteByUserAndUsedAtIsNull(user);

        String rawToken = generateRawToken();
        String tokenHash = sha256(rawToken);

        PasswordResetToken prt = PasswordResetToken.builder()
                .tokenHash(tokenHash)
                .user(user)
                .expiresAt(Instant.now().plusSeconds(expiryMinutes * 60L))
                .usedAt(null)
                .createdAt(Instant.now())
                .build();
        tokenRepository.save(prt);

        String link = resetBaseUrl + "?token=" + rawToken;
        emailService.sendResetEmail(user.getEmail(), user.getName(), link);
    }

    @Transactional(readOnly = true)
    public boolean isValid(String rawToken) {
        String tokenHash = sha256(rawToken);
        return tokenRepository.findByTokenHash(tokenHash)
                .map(t -> t.getUsedAt() == null && t.getExpiresAt().isAfter(Instant.now()))
                .orElse(false);
    }

    @Transactional
    public void resetPassword(String rawToken, String newPassword) {
        String tokenHash = sha256(rawToken);
        PasswordResetToken token = tokenRepository.findByTokenHash(tokenHash)
                .orElseThrow(() -> new IllegalArgumentException("Invalid or expired reset link."));

        if (token.getUsedAt() != null) {
            throw new IllegalArgumentException("This reset link has already been used.");
        }
        if (token.getExpiresAt().isBefore(Instant.now())) {
            throw new IllegalArgumentException("This reset link has expired.");
        }

        User user = token.getUser();
        user.setPassword(passwordEncoder.encode(newPassword));
        userRepository.save(user);

        token.setUsedAt(Instant.now());
        tokenRepository.save(token);
    }

    private String generateRawToken() {
        byte[] bytes = new byte[32];
        new SecureRandom().nextBytes(bytes);
        return Base64.getUrlEncoder().withoutPadding().encodeToString(bytes);
    }

    private String sha256(String input) {
        try {
            MessageDigest md = MessageDigest.getInstance("SHA-256");
            byte[] digest = md.digest(input.getBytes(StandardCharsets.UTF_8));
            return HexFormat.of().formatHex(digest);
        } catch (NoSuchAlgorithmException e) {
            throw new RuntimeException("SHA-256 not available", e);
        }
    }
}