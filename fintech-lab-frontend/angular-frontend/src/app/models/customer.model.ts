export interface CustomerDetail {
    customerIdentifier?: number;
    customerFullName: string;
    customerGender: string;
    customerType: string;
    customerDateOfBirth: string;
    customerPreferredLanguage: string;
    customerStatus: string;
    customerCountryOfOrigin: string;
}

export interface CustomerName {
    id?: {
        customerIdentifier: number;
        customerNameType: string;
        effectiveDate: string;
    };
    customer?: CustomerDetail;
    customerNameValue: string;
}

export interface CustomerAddress {
    id?: {
        customerIdentifier: number;
        customerAddressType: string;
        effectiveDate: string;
    };
    customer?: CustomerDetail;
    customerAddressValue: string;
}

export interface CustomerContactInformation {
    id?: {
        customerIdentifier: number;
        customerContactType: string;
        effectiveDate: string;
    };
    customer?: CustomerDetail;
    customerContactValue: string;
    startDate: string;
    endDate: string;
}

export interface CustomerIdentification {
    id?: {
        customerIdentifier: number;
        customerIdentificationType: string;
        effectiveDate: string;
    };
    customer?: CustomerDetail;
    customerIdentificationValue: string;
}

export interface CustomerClassification {
    customerClassificationId?: number;
    customerClassificationType: string;
    customerClassificationValue: string;
    effectiveDate: string;
}

export interface CustomerProofOfId {
    id?: {
        customerIdentifier: number;
        customerProofOfIdType: string;
        effectiveDate: string;
    };
    customer?: CustomerDetail;
    customerProofOfIdValue: string;
    startDate: string;
    endDate: string;
}
