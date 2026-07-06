package com.example.lab4.service;

import com.example.lab4.entity.CustomerDetail;
import com.example.lab4.entity.CustomerName;
import com.example.lab4.entity.CustomerName.CustomerNameId;
import com.example.lab4.repository.CustomerDetailRepository;
import com.example.lab4.repository.CustomerNameRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
public class CustomerNameServiceImpl implements CustomerNameService {

    private final CustomerNameRepository repository;
    private final CustomerDetailRepository customerDetailRepository;

    public CustomerNameServiceImpl(CustomerNameRepository repository,
                                   CustomerDetailRepository customerDetailRepository) {
        this.repository = repository;
        this.customerDetailRepository = customerDetailRepository;
    }

    @Override
    public CustomerName create(CustomerName customerName) {

        Long customerId = customerName.getId().getCustomerIdentifier();

        CustomerDetail customer = customerDetailRepository.findById(customerId)
                .orElseThrow(() -> new RuntimeException("Customer not found"));

        // VERY IMPORTANT for @MapsId
        customerName.setCustomer(customer);

        return repository.save(customerName);
    }

    @Override
    public CustomerName update(Long customerId,
                               String nameType,
                               LocalDate effectiveDate,
                               CustomerName updated) {

        CustomerNameId id =
                new CustomerNameId(customerId, nameType, effectiveDate);

        CustomerName existing = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("CustomerName not found"));

        existing.setCustomerNameValue(updated.getCustomerNameValue());

        return repository.save(existing);
    }

    @Override
    public CustomerName getById(Long customerId,
                                String nameType,
                                LocalDate effectiveDate) {

        return repository.findById(
                new CustomerNameId(customerId, nameType, effectiveDate)
        ).orElseThrow(() -> new RuntimeException("CustomerName not found"));
    }

    @Override
    public List<CustomerName> getAll() {
        return repository.findAll();
    }

    @Override
    public void delete(Long customerId,
                       String nameType,
                       LocalDate effectiveDate) {

        repository.deleteById(
                new CustomerNameId(customerId, nameType, effectiveDate)
        );
    }
}