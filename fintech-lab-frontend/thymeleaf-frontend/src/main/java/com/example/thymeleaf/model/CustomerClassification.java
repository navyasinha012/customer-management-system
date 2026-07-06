package com.example.thymeleaf.model;

public class CustomerClassification {
    private Long customerClassificationId;
    private String customerClassificationType;
    private String customerClassificationValue;
    private String effectiveDate;

    public CustomerClassification() {}

    public Long getCustomerClassificationId() { return customerClassificationId; }
    public void setCustomerClassificationId(Long customerClassificationId) { this.customerClassificationId = customerClassificationId; }

    public String getCustomerClassificationType() { return customerClassificationType; }
    public void setCustomerClassificationType(String customerClassificationType) { this.customerClassificationType = customerClassificationType; }

    public String getCustomerClassificationValue() { return customerClassificationValue; }
    public void setCustomerClassificationValue(String customerClassificationValue) { this.customerClassificationValue = customerClassificationValue; }

    public String getEffectiveDate() { return effectiveDate; }
    public void setEffectiveDate(String effectiveDate) { this.effectiveDate = effectiveDate; }
}
