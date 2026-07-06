package com.example.thymeleaf.controller;

import com.example.thymeleaf.model.CustomerDetail;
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
@RequestMapping("/customers")
public class CustomerDetailController {

    @Value("${api.base-url}")
    private String apiBaseUrl;

    private final RestTemplate restTemplate = new RestTemplate();

    @GetMapping
    public String listCustomers(Model model) {
        ResponseEntity<List<CustomerDetail>> response = restTemplate.exchange(
                apiBaseUrl + "/customer-detail",
                HttpMethod.GET,
                null,
                new ParameterizedTypeReference<List<CustomerDetail>>() {}
        );
        model.addAttribute("customers", response.getBody());
        model.addAttribute("customer", new CustomerDetail());
        return "customer-detail";
    }

    @PostMapping("/add")
    public String addCustomer(@ModelAttribute CustomerDetail customer) {
        restTemplate.postForObject(apiBaseUrl + "/customer-detail", customer, CustomerDetail.class);
        return "redirect:/customers";
    }

    @GetMapping("/edit/{id}")
    public String editCustomer(@PathVariable Long id, Model model) {
        CustomerDetail customer = restTemplate.getForObject(
                apiBaseUrl + "/customer-detail/" + id, CustomerDetail.class);
        ResponseEntity<List<CustomerDetail>> response = restTemplate.exchange(
                apiBaseUrl + "/customer-detail",
                HttpMethod.GET,
                null,
                new ParameterizedTypeReference<List<CustomerDetail>>() {}
        );
        model.addAttribute("customers", response.getBody());
        model.addAttribute("customer", customer);
        model.addAttribute("isEditing", true);
        return "customer-detail";
    }

    @PostMapping("/update/{id}")
    public String updateCustomer(@PathVariable Long id, @ModelAttribute CustomerDetail customer) {
        restTemplate.put(apiBaseUrl + "/customer-detail/" + id, customer);
        return "redirect:/customers";
    }

    @GetMapping("/delete/{id}")
    public String deleteCustomer(@PathVariable Long id) {
        restTemplate.delete(apiBaseUrl + "/customer-detail/" + id);
        return "redirect:/customers";
    }
}
