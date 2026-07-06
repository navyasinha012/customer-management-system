import { Component, OnInit } from '@angular/core';
import { CustomerService } from '../../services/customer.service';
import { CustomerIdentification } from '../../models/customer.model';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-customer-identification',
    standalone: true,
    imports: [FormsModule, CommonModule],
    templateUrl: './customer-identification.component.html',
    styleUrls: ['./customer-identification.component.css']
})
export class CustomerIdentificationComponent implements OnInit {
    identifications: CustomerIdentification[] = [];
    identificationForm = {
        customerIdentifier: null as number | null,
        customerIdentificationType: '',
        effectiveDate: '',
        customerIdentificationValue: ''
    };
    isEditing = false;

    constructor(private customerService: CustomerService) { }

    ngOnInit(): void {
        this.loadIdentifications();
    }

    loadIdentifications(): void {
        this.customerService.getAllCustomerIdentifications().subscribe({
            next: (data) => { this.identifications = data; },
            error: (e) => console.error('Error fetching identifications:', e)
        });
    }

    saveIdentification(): void {
        const payload: any = {
            id: {
                customerIdentifier: this.identificationForm.customerIdentifier,
                customerIdentificationType: this.identificationForm.customerIdentificationType,
                effectiveDate: this.identificationForm.effectiveDate
            },
            customer: { customerIdentifier: this.identificationForm.customerIdentifier },
            customerIdentificationValue: this.identificationForm.customerIdentificationValue
        };

        if (this.isEditing) {
            this.customerService.updateCustomerIdentification(
                this.identificationForm.customerIdentifier!,
                this.identificationForm.customerIdentificationType,
                this.identificationForm.effectiveDate,
                payload
            ).subscribe({
                next: () => { this.loadIdentifications(); this.resetForm(); },
                error: (e) => console.error('Error updating identification:', e)
            });
        } else {
            this.customerService.addCustomerIdentification(payload).subscribe({
                next: () => { this.loadIdentifications(); this.resetForm(); },
                error: (e) => console.error('Error adding identification:', e)
            });
        }
    }

    editIdentification(identification: CustomerIdentification): void {
        this.identificationForm = {
            customerIdentifier: identification.id?.customerIdentifier ?? null,
            customerIdentificationType: identification.id?.customerIdentificationType ?? '',
            effectiveDate: identification.id?.effectiveDate ?? '',
            customerIdentificationValue: identification.customerIdentificationValue
        };
        this.isEditing = true;
    }

    deleteIdentification(identification: CustomerIdentification): void {
        if (!identification.id) return;
        this.customerService.deleteCustomerIdentification(
            identification.id.customerIdentifier,
            identification.id.customerIdentificationType,
            identification.id.effectiveDate
        ).subscribe({
            next: () => { this.loadIdentifications(); },
            error: (e) => console.error('Error deleting identification:', e)
        });
    }

    resetForm(): void {
        this.identificationForm = {
            customerIdentifier: null,
            customerIdentificationType: '',
            effectiveDate: '',
            customerIdentificationValue: ''
        };
        this.isEditing = false;
    }
}
