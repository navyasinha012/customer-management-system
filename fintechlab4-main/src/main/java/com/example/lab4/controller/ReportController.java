package com.example.lab4.controller;

import com.example.lab4.service.ReportService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/report")
public class ReportController {

    @Autowired
    private ReportService service;

    // 🔹 Q1
    @GetMapping("/q1")
    public ResponseEntity<byte[]> q1(@RequestParam String format) {

        String ext = getExtension(format);

        return ResponseEntity.ok()
                .header("Content-Disposition", "attachment; filename=customer_by_language_and_age." + ext)
                .header("Content-Type", getContentType(ext))
                .body(service.q1(format));
    }

    // 🔹 Q2
    @GetMapping("/q2")
    public ResponseEntity<byte[]> q2(@RequestParam String format) {

        String ext = getExtension(format);

        return ResponseEntity.ok()
                .header("Content-Disposition", "attachment; filename=male_female_ratio." + ext)
                .header("Content-Type", getContentType(ext))
                .body(service.q2(format));
    }

    // 🔹 Q3
    @GetMapping("/q3")
    public ResponseEntity<byte[]> q3(@RequestParam String format) {

        String ext = getExtension(format);

        return ResponseEntity.ok()
                .header("Content-Disposition", "attachment; filename=language_distribution_by_country." + ext)
                .header("Content-Type", getContentType(ext))
                .body(service.q3(format));
    }

    // 🔥 Fix extension
    private String getExtension(String format) {
        if (format.equalsIgnoreCase("excel")) {
            return "xlsx";
        }
        return format.toLowerCase();
    }

    // 🔥 Proper content type
    private String getContentType(String ext) {
        switch (ext) {
            case "csv":
                return "text/csv";
            case "pdf":
                return "application/pdf";
            case "xlsx":
                return "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
            case "html":
                return "text/html";
            default:
                return "application/octet-stream";
        }
    }
}