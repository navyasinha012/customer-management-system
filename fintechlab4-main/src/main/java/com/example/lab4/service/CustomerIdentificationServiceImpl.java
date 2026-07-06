package com.example.lab4.service;

import com.example.lab4.entity.CustomerDetail;
import com.example.lab4.entity.CustomerIdentification;
import com.example.lab4.entity.CustomerIdentification.CustomerIdentificationId;
import com.example.lab4.repository.CustomerDetailRepository;
import com.example.lab4.repository.CustomerIdentificationRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
public class CustomerIdentificationServiceImpl implements CustomerIdentificationService {

    private final CustomerIdentificationRepository repository;
    private final CustomerDetailRepository customerDetailRepository;

    public CustomerIdentificationServiceImpl(
            CustomerIdentificationRepository repository,
            CustomerDetailRepository customerDetailRepository) {

        this.repository = repository;
        this.customerDetailRepository = customerDetailRepository;
    }

    @Override
    public CustomerIdentification create(CustomerIdentification customerIdentification) {

        Long customerId =
                customerIdentification.getId().getCustomerIdentifier();

        CustomerDetail customer =
                customerDetailRepository.findById(customerId)
                        .orElseThrow(() -> new RuntimeException("Customer not found"));

        // REQUIRED because of @MapsId
        customerIdentification.setCustomer(customer);

        return repository.save(customerIdentification);
    }

    @Override
    public CustomerIdentification update(Long customerId,
                                         String type,
                                         LocalDate effectiveDate,
                                         CustomerIdentification updated) {

        CustomerIdentificationId id =
                new CustomerIdentificationId(customerId, type, effectiveDate);

        CustomerIdentification existing = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("CustomerIdentification not found"));

        existing.setCustomerIdentificationValue(
                updated.getCustomerIdentificationValue());

        return repository.save(existing);
    }

    @Override
    public CustomerIdentification getById(Long customerId,
                                          String identificationType,
                                          LocalDate effectiveDate) {

        return repository.findById(
                new CustomerIdentificationId(customerId, identificationType, effectiveDate)
        ).orElseThrow(() -> new RuntimeException("CustomerIdentification not found"));
    }

    @Override
    public List<CustomerIdentification> getAll() {
        return repository.findAll();
    }

    @Override
    public void delete(Long customerId,
                       String identificationType,
                       LocalDate effectiveDate) {

        repository.deleteById(
                new CustomerIdentificationId(customerId, identificationType, effectiveDate)
        );
    }
}