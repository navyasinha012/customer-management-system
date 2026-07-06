import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import {
    CustomerDetail,
    CustomerName,
    CustomerAddress,
    CustomerContactInformation,
    CustomerIdentification,
    CustomerClassification,
    CustomerProofOfId
} from '../models/customer.model';

@Injectable({
    providedIn: 'root',
})
export class CustomerService {
    private baseUrl = 'https://fintechlab-12-hfe0exfjhvhpghcx.uaenorth-01.azurewebsites.net/api';

    constructor(private http: HttpClient) { }

    // ==================== Customer Detail ====================
    getAllCustomerDetails(): Observable<CustomerDetail[]> {
        return this.http.get<CustomerDetail[]>(`${this.baseUrl}/customer-detail`);
    }

    getCustomerDetailById(id: number): Observable<CustomerDetail> {
        return this.http.get<CustomerDetail>(`${this.baseUrl}/customer-detail/${id}`);
    }

    addCustomerDetail(detail: CustomerDetail): Observable<CustomerDetail> {
        return this.http.post<CustomerDetail>(`${this.baseUrl}/customer-detail`, detail);
    }

    updateCustomerDetail(id: number, detail: CustomerDetail): Observable<CustomerDetail> {
        return this.http.put<CustomerDetail>(`${this.baseUrl}/customer-detail/${id}`, detail);
    }

    deleteCustomerDetail(id: number): Observable<void> {
        return this.http.delete<void>(`${this.baseUrl}/customer-detail/${id}`);
    }

    // ==================== Customer Name ====================
    getAllCustomerNames(): Observable<CustomerName[]> {
        return this.http.get<CustomerName[]>(`${this.baseUrl}/customer-name`);
    }

    getCustomerNameById(customerId: number, nameType: string, effectiveDate: string): Observable<CustomerName> {
        return this.http.get<CustomerName>(`${this.baseUrl}/customer-name/${customerId}/${nameType}/${effectiveDate}`);
    }

    addCustomerName(name: CustomerName): Observable<CustomerName> {
        return this.http.post<CustomerName>(`${this.baseUrl}/customer-name`, name);
    }

    updateCustomerName(customerId: number, nameType: string, effectiveDate: string, name: CustomerName): Observable<CustomerName> {
        return this.http.put<CustomerName>(`${this.baseUrl}/customer-name/${customerId}/${nameType}/${effectiveDate}`, name);
    }

    deleteCustomerName(customerId: number, nameType: string, effectiveDate: string): Observable<void> {
        return this.http.delete<void>(`${this.baseUrl}/customer-name/${customerId}/${nameType}/${effectiveDate}`);
    }

    // ==================== Customer Address ====================
    getAllCustomerAddresses(): Observable<CustomerAddress[]> {
        return this.http.get<CustomerAddress[]>(`${this.baseUrl}/customer-address`);
    }

    addCustomerAddress(address: CustomerAddress): Observable<CustomerAddress> {
        return this.http.post<CustomerAddress>(`${this.baseUrl}/customer-address`, address);
    }

    updateCustomerAddress(customerId: number, addressType: string, effectiveDate: string, address: CustomerAddress): Observable<CustomerAddress> {
        return this.http.put<CustomerAddress>(`${this.baseUrl}/customer-address/${customerId}/${addressType}/${effectiveDate}`, address);
    }

    deleteCustomerAddress(customerId: number, addressType: string, effectiveDate: string): Observable<void> {
        return this.http.delete<void>(`${this.baseUrl}/customer-address/${customerId}/${addressType}/${effectiveDate}`);
    }

    // ==================== Customer Contact ====================
    getAllCustomerContacts(): Observable<CustomerContactInformation[]> {
        return this.http.get<CustomerContactInformation[]>(`${this.baseUrl}/customer-contact`);
    }

    addCustomerContact(contact: CustomerContactInformation): Observable<CustomerContactInformation> {
        return this.http.post<CustomerContactInformation>(`${this.baseUrl}/customer-contact`, contact);
    }

    updateCustomerContact(customerId: number, contactType: string, effectiveDate: string, contact: CustomerContactInformation): Observable<CustomerContactInformation> {
        return this.http.put<CustomerContactInformation>(`${this.baseUrl}/customer-contact/${customerId}/${contactType}/${effectiveDate}`, contact);
    }

    deleteCustomerContact(customerId: number, contactType: string, effectiveDate: string): Observable<void> {
        return this.http.delete<void>(`${this.baseUrl}/customer-contact/${customerId}/${contactType}/${effectiveDate}`);
    }

    // ==================== Customer Identification ====================
    getAllCustomerIdentifications(): Observable<CustomerIdentification[]> {
        return this.http.get<CustomerIdentification[]>(`${this.baseUrl}/customer-identification`);
    }

    addCustomerIdentification(identification: CustomerIdentification): Observable<CustomerIdentification> {
        return this.http.post<CustomerIdentification>(`${this.baseUrl}/customer-identification`, identification);
    }

    updateCustomerIdentification(customerId: number, type: string, effectiveDate: string, identification: CustomerIdentification): Observable<CustomerIdentification> {
        return this.http.put<CustomerIdentification>(`${this.baseUrl}/customer-identification/${customerId}/${type}/${effectiveDate}`, identification);
    }

    deleteCustomerIdentification(customerId: number, type: string, effectiveDate: string): Observable<void> {
        return this.http.delete<void>(`${this.baseUrl}/customer-identification/${customerId}/${type}/${effectiveDate}`);
    }

    // ==================== Customer Classification ====================
    getAllCustomerClassifications(): Observable<CustomerClassification[]> {
        return this.http.get<CustomerClassification[]>(`${this.baseUrl}/customer-classification`);
    }

    addCustomerClassification(classification: CustomerClassification): Observable<CustomerClassification> {
        return this.http.post<CustomerClassification>(`${this.baseUrl}/customer-classification`, classification);
    }

    updateCustomerClassification(id: number, classification: CustomerClassification): Observable<CustomerClassification> {
        return this.http.put<CustomerClassification>(`${this.baseUrl}/customer-classification/${id}`, classification);
    }

    deleteCustomerClassification(id: number): Observable<void> {
        return this.http.delete<void>(`${this.baseUrl}/customer-classification/${id}`);
    }

    // ==================== Customer Proof of ID ====================
    getAllCustomerProofs(): Observable<CustomerProofOfId[]> {
        return this.http.get<CustomerProofOfId[]>(`${this.baseUrl}/customer-proof`);
    }

    addCustomerProof(proof: CustomerProofOfId): Observable<CustomerProofOfId> {
        return this.http.post<CustomerProofOfId>(`${this.baseUrl}/customer-proof`, proof);
    }

    updateCustomerProof(customerId: number, type: string, effectiveDate: string, proof: CustomerProofOfId): Observable<CustomerProofOfId> {
        return this.http.put<CustomerProofOfId>(`${this.baseUrl}/customer-proof/${customerId}/${type}/${effectiveDate}`, proof);
    }

    deleteCustomerProof(customerId: number, type: string, effectiveDate: string): Observable<void> {
        return this.http.delete<void>(`${this.baseUrl}/customer-proof/${customerId}/${type}/${effectiveDate}`);
    }
}
