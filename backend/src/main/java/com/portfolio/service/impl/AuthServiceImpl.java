package com.portfolio.service.impl;

import com.portfolio.dto.AuthRequest;
import com.portfolio.dto.AuthResponse;
import com.portfolio.repository.AdminUserRepository;
import com.portfolio.security.JwtService;
import com.portfolio.service.AuthService;
import com.portfolio.service.EmailService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthServiceImpl implements AuthService {
    private final AdminUserRepository adminRepo;
    private final PasswordEncoder encoder;
    private final JwtService jwtService;
    private final EmailService emailService;

    @Override
    public AuthResponse login(AuthRequest request) {
        var admin = adminRepo.findByEmail(request.email())
                .orElseThrow(() -> new RuntimeException("Admin not found"));
        if (!encoder.matches(request.password(), admin.getPassword())) {
            throw new RuntimeException("Invalid credentials");
        }
        String token = jwtService.generateToken(admin.getEmail());
        String otp = String.valueOf((int) (Math.random() * 900000) + 100000);
        emailService.sendAdminAlert("Portfolio Admin Login OTP", "OTP: " + otp + " (demo verification alert)");
        return new AuthResponse(token);
    }
}
