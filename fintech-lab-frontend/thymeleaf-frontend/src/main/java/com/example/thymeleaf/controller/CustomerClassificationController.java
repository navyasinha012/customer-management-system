package com.example.thymeleaf.controller;

import com.example.thymeleaf.model.CustomerClassification;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.ParameterizedTypeReference;
import org.springframework.http.HttpMethod;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestTemplate;

import java.util.List;

@Controller
@RequestMapping("/classifications")
public class CustomerClassificationController {

    @Value("${api.base-url}")
    private String apiBaseUrl;

    private final RestTemplate restTemplate = new RestTemplate();

    @GetMapping
    public String listClassifications(Model model) {
        ResponseEntity<List<CustomerClassification>> response = restTemplate.exchange(
                apiBaseUrl + "/customer-classification",
                HttpMethod.GET,
                null,
                new ParameterizedTypeReference<List<CustomerClassification>>() {}
        );
        model.addAttribute("classifications", response.getBody());
        model.addAttribute("classification", new CustomerClassification());
        return "customer-classification";
    }

    @PostMapping("/add")
    public String addClassification(@ModelAttribute CustomerClassification classification) {
        restTemplate.postForObject(apiBaseUrl + "/customer-classification", classification, CustomerClassification.class);
        return "redirect:/classifications";
    }

    @GetMapping("/edit/{id}")
    public String editClassification(@PathVariable Long id, Model model) {
        CustomerClassification classification = restTemplate.getForObject(
                apiBaseUrl + "/customer-classification/" + id, CustomerClassification.class);
        ResponseEntity<List<CustomerClassification>> response = restTemplate.exchange(
                apiBaseUrl + "/customer-classification",
                HttpMethod.GET,
                null,
                new ParameterizedTypeReference<List<CustomerClassification>>() {}
        );
        model.addAttribute("classifications", response.getBody());
        model.addAttribute("classification", classification);
        model.addAttribute("isEditing", true);
        return "customer-classification";
    }

    @PostMapping("/update/{id}")
    public String updateClassification(@PathVariable Long id, @ModelAttribute CustomerClassification classification) {
        restTemplate.put(apiBaseUrl + "/customer-classification/" + id, classification);
        return "redirect:/classifications";
    }

    @GetMapping("/delete/{id}")
    public String deleteClassification(@PathVariable Long id) {
        restTemplate.delete(apiBaseUrl + "/customer-classification/" + id);
        return "redirect:/classifications";
    }
}
