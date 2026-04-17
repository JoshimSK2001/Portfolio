package com.portfolio.service;

import com.portfolio.dto.AuthRequest;
import com.portfolio.dto.AuthResponse;

public interface AuthService {
    AuthResponse login(AuthRequest request);
}
