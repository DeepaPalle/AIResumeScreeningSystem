package com.AIResumeScreeningSystem.backend.controller;


import com.AIResumeScreeningSystem.backend.entity.Resume;
import com.AIResumeScreeningSystem.backend.service.ResumeService;

import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import java.util.*;

@RestController
@RequestMapping("/api/resumes")
public class ResumeController {


    private final ResumeService service;


    public ResumeController(
            ResumeService service){

        this.service = service;
    }


    @PostMapping("/upload")
    public Resume uploadResume(
            @RequestParam String name,
            @RequestParam String email,
            @RequestParam MultipartFile file)
            throws Exception {


        return service.uploadResume(
                name,
                email,
                file
        );

    }
    @GetMapping
public List<Resume> getAllResumes() {
    return service.getAllResumes();
}

}