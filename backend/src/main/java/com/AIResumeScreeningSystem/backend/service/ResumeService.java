package com.AIResumeScreeningSystem.backend.service;


import com.AIResumeScreeningSystem.backend.entity.Resume;
import com.AIResumeScreeningSystem.backend.repository.ResumeRepository;

import org.apache.tika.Tika;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import java.util.*;

@Service
public class ResumeService {


    private final ResumeRepository repository;


    public ResumeService(
            ResumeRepository repository){

        this.repository = repository;
    }


    public Resume uploadResume(
            String name,
            String email,
            MultipartFile file)
            throws Exception {


        Tika tika = new Tika();


        String text =
                tika.parseToString(
                        file.getInputStream()
                );


        Resume resume =
                Resume.builder()
                .candidateName(name)
                .email(email)
                .fileName(file.getOriginalFilename())
                .extractedText(text)
                .build();


        return repository.save(resume);

    }
    public List<Resume> getAllResumes() {
    return repository.findAll();
}

}