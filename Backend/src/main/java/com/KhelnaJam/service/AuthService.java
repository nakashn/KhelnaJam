
package com.KhelnaJam.service;

import com.KhelnaJam.dto.AuthRequest;
import com.KhelnaJam.dto.AuthResponse;
import com.KhelnaJam.dto.RegisterRequest;
import com.KhelnaJam.entity.Role;
import com.KhelnaJam.entity.User;
import com.KhelnaJam.repository.UserRepository;
import com.KhelnaJam.security.JwtService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository repository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final AuthenticationManager authenticationManager;

    public AuthResponse register(RegisterRequest request) {

        if (repository.findByEmail(request.getEmail()).isPresent()) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Email already in use"
            );
        }

        var user = User.builder()
                .name(request.getName())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .role(request.getRole())
                .emailVerified(false)
                .build();

        repository.save(user);

        var jwtToken = jwtService.generateToken(user);

        return new AuthResponse(
                jwtToken,
                user.getRole().name(),
                user.getName()
        );
    }

    public AuthResponse authenticate(AuthRequest request) {

        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        request.getEmail(),
                        request.getPassword()
                )
        );

        var user = repository.findByEmail(request.getEmail())
                .orElseThrow();

        var jwtToken = jwtService.generateToken(user);

        return new AuthResponse(
                jwtToken,
                user.getRole().name(),
                user.getName()
        );
    }
}
