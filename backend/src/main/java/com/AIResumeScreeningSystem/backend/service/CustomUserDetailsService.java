package com.AIResumeScreeningSystem.backend.service;

import com.AIResumeScreeningSystem.backend.entity.Recruiter;
import com.AIResumeScreeningSystem.backend.repository.RecruiterRepository;
import org.springframework.security.core.userdetails.*;
import org.springframework.stereotype.Service;

@Service
public class CustomUserDetailsService implements UserDetailsService {

    private final RecruiterRepository repository;

    public CustomUserDetailsService(RecruiterRepository repository) {
        this.repository = repository;
    }

    @Override
    public UserDetails loadUserByUsername(String email)
            throws UsernameNotFoundException {

        Recruiter recruiter = repository.findByEmail(email)
                .orElseThrow(() ->
                        new UsernameNotFoundException("Recruiter not found"));

        return User.builder()
                .username(recruiter.getEmail())
                .password(recruiter.getPassword())
                .authorities("RECRUITER")
                .build();
    }
}
