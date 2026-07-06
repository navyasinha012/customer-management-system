import { Component, OnInit } from '@angular/core';
import { CustomerService } from '../../services/customer.service';
import { CustomerDetail } from '../../models/customer.model';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-customer-detail',
    standalone: true,
    imports: [FormsModule, CommonModule],
    templateUrl: './customer-detail.component.html',
    styleUrls: ['./customer-detail.component.css']
})
export class CustomerDetailComponent implements OnInit {
    customers: CustomerDetail[] = [];
    customerForm: CustomerDetail = {
        customerIdentifier: undefined,
        customerFullName: '',
        customerGender: '',
        customerType: '',
        customerDateOfBirth: '',
        customerPreferredLanguage: '',
        customerStatus: '',
        customerCountryOfOrigin: ''
    };
    isEditing = false;

    constructor(private customerService: CustomerService) { }

    ngOnInit(): void {
        this.loadCustomers();
    }

    loadCustomers(): void {
        this.customerService.getAllCustomerDetails().subscribe({
            next: (data) => { this.customers = data; },
            error: (e) => console.error('Error fetching customer details:', e)
        });
    }

    saveCustomer(): void {
        if (this.isEditing && this.customerForm.customerIdentifier != null) {
            this.customerService.updateCustomerDetail(this.customerForm.customerIdentifier, this.customerForm).subscribe({
                next: () => { this.loadCustomers(); this.resetForm(); },
                error: (e) => console.error('Error updating customer:', e)
            });
        } else {
            this.customerService.addCustomerDetail(this.customerForm).subscribe({
                next: () => { this.loadCustomers(); this.resetForm(); },
                error: (e) => console.error('Error adding customer:', e)
            });
        }
    }

    editCustomer(customer: CustomerDetail): void {
        this.customerForm = { ...customer };
        this.isEditing = true;
    }

    deleteCustomer(id: number | undefined): void {
        if (id == null) return;
        this.customerService.deleteCustomerDetail(id).subscribe({
            next: () => { this.loadCustomers(); if (this.customerForm.customerIdentifier === id) this.resetForm(); },
            error: (e) => console.error('Error deleting customer:', e)
        });
    }

    resetForm(): void {
        this.customerForm = {
            customerIdentifier: undefined,
            customerFullName: '',
            customerGender: '',
            customerType: '',
            customerDateOfBirth: '',
            customerPreferredLanguage: '',
            customerStatus: '',
            customerCountryOfOrigin: ''
        };
        this.isEditing = false;
    }
}
