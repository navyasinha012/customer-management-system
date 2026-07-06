package com.example.lab4.service;

import com.example.lab4.entity.CustomerDetail;
import com.example.lab4.entity.CustomerProofOfId;
import com.example.lab4.entity.CustomerProofOfId.CustomerProofOfIdId;
import com.example.lab4.repository.CustomerDetailRepository;
import com.example.lab4.repository.CustomerProofOfIdRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
public class CustomerProofOfIdServiceImpl
        implements CustomerProofOfIdService {

    private final CustomerProofOfIdRepository repository;
    private final CustomerDetailRepository customerDetailRepository;

    public CustomerProofOfIdServiceImpl(
            CustomerProofOfIdRepository repository,
            CustomerDetailRepository customerDetailRepository) {

        this.repository = repository;
        this.customerDetailRepository = customerDetailRepository;
    }

    @Override
    public CustomerProofOfId create(CustomerProofOfId customerProofOfId) {

        Long customerId =
                customerProofOfId.getId().getCustomerIdentifier();

        CustomerDetail customer =
                customerDetailRepository.findById(customerId)
                        .orElseThrow(() -> new RuntimeException("Customer not found"));

        // REQUIRED because of @MapsId
        customerProofOfId.setCustomer(customer);

        return repository.save(customerProofOfId);
    }

    @Override
    public CustomerProofOfId getById(Long customerId,
                                     String type,
                                     LocalDate effectiveDate) {

        CustomerProofOfIdId id =
                new CustomerProofOfIdId(customerId, type, effectiveDate);

        return repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Proof of ID not found"));
    }

    @Override
    public List<CustomerProofOfId> getAll() {
        return repository.findAll();
    }

    @Override
    public void delete(Long customerId,
                       String type,
                       LocalDate effectiveDate) {

        CustomerProofOfIdId id =
                new CustomerProofOfIdId(customerId, type, effectiveDate);

        repository.deleteById(id);
    }

    @Override
    public CustomerProofOfId update(Long customerId,
                                    String type,
                                    LocalDate effectiveDate,
                                    CustomerProofOfId updated) {

        CustomerProofOfIdId id =
                new CustomerProofOfIdId(customerId, type, effectiveDate);

        CustomerProofOfId existing = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Proof of ID not found"));

        existing.setCustomerProofOfIdValue(updated.getCustomerProofOfIdValue());
        existing.setStartDate(updated.getStartDate());
        existing.setEndDate(updated.getEndDate());

        return repository.save(existing);
    }
}