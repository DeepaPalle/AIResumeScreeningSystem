package com.AIResumeScreeningSystem.backend.controller;

import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;

import com.AIResumeScreeningSystem.backend.dto.LoginRequest;
import com.AIResumeScreeningSystem.backend.dto.AuthResponse;
import com.AIResumeScreeningSystem.backend.security.JwtUtil;

import org.springframework.web.bind.annotation.*;

import com.AIResumeScreeningSystem.backend.service.RecruiterService;
import com.AIResumeScreeningSystem.backend.dto.RegisterRequest;

@RestController
@RequestMapping("/api/auth")
public class AuthController {
    private final AuthenticationManager authenticationManager;

private final JwtUtil jwtUtil;
    private final RecruiterService recruiterService;

    public AuthController(
        RecruiterService recruiterService,
        AuthenticationManager authenticationManager,
        JwtUtil jwtUtil) {

    this.recruiterService = recruiterService;
    this.authenticationManager = authenticationManager;
    this.jwtUtil = jwtUtil;
}
    @PostMapping("/register")
    public String register(
            @RequestBody RegisterRequest request){

        recruiterService.register(request);

        return "Recruiter Registered Successfully";

    }
    @PostMapping("/login")
public AuthResponse login(
        @RequestBody LoginRequest request){

    authenticationManager.authenticate(

            new UsernamePasswordAuthenticationToken(

                    request.getEmail(),
                    request.getPassword()

            )
    );

    String token = jwtUtil.generateToken(request.getEmail());

    return new AuthResponse(token);

}

}
