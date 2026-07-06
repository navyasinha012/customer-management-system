package com.example.lab4.service;

import com.example.lab4.entity.CustomerDetail;
import com.example.lab4.repository.CustomerDetailRepository;
import com.example.lab4.report.*;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.Period;
import java.util.*;
import java.util.stream.Collectors;

@Service
public class ReportServiceImpl implements ReportService {

    @Autowired
    private CustomerDetailRepository repo;

    // 🔹 Q1: Language + Age
    public byte[] q1(String format) {

        List<Map<String, String>> data = new ArrayList<>();

        for (CustomerDetail c : repo.findAll()) {
            int age = Period.between(c.getCustomerDateOfBirth(), LocalDate.now()).getYears();

            Map<String, String> row = new LinkedHashMap<>();
            row.put("Name", c.getCustomerFullName());
            row.put("Language", c.getCustomerPreferredLanguage());
            row.put("Age", String.valueOf(age));

            data.add(row);
        }

        return generate(data, format);
    }

    // 🔹 Q2: Gender Ratio
    public byte[] q2(String format) {

        Map<String, Long> map = repo.findAll().stream()
                .collect(Collectors.groupingBy(
                        CustomerDetail::getCustomerGender,
                        Collectors.counting()
                ));

        List<Map<String, String>> data = new ArrayList<>();

        map.forEach((gender, count) -> {
            Map<String, String> row = new LinkedHashMap<>();
            row.put("Gender", gender);
            row.put("Count", String.valueOf(count));
            data.add(row);
        });

        return generate(data, format);
    }

    // 🔹 Q3: Language by Country
    public byte[] q3(String format) {

        Map<String, Map<String, Long>> map = repo.findAll().stream()
                .collect(Collectors.groupingBy(
                        CustomerDetail::getCustomerCountryOfOrigin,
                        Collectors.groupingBy(
                                CustomerDetail::getCustomerPreferredLanguage,
                                Collectors.counting()
                        )
                ));

        List<Map<String, String>> data = new ArrayList<>();

        map.forEach((country, langMap) -> {
            langMap.forEach((lang, count) -> {
                Map<String, String> row = new LinkedHashMap<>();
                row.put("Country", country);
                row.put("Language", lang);
                row.put("Count", String.valueOf(count));
                data.add(row);
            });
        });

        return generate(data, format);
    }

    // 🔥 COMMON GENERATOR
    private byte[] generate(List<Map<String, String>> data, String format) {

        switch (format.toLowerCase()) {
            case "csv":
                return CsvGenerator.generate(data);
            case "pdf":
                return PdfGenerator.generate(data);
            case "excel":
                return ExcelGenerator.generate(data);
            case "html":
                return HtmlGenerator.generate(data);
            default:
                throw new RuntimeException("Invalid format");
        }
    }
}