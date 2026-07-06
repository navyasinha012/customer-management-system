import { Component, OnInit } from '@angular/core';
import { CustomerService } from '../../services/customer.service';
import { CustomerName } from '../../models/customer.model';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-customer-name',
    standalone: true,
    imports: [FormsModule, CommonModule],
    templateUrl: './customer-name.component.html',
    styleUrls: ['./customer-name.component.css']
})
export class CustomerNameComponent implements OnInit {
    names: CustomerName[] = [];
    nameForm = {
        customerIdentifier: null as number | null,
        customerNameType: '',
        effectiveDate: '',
        customerNameValue: ''
    };
    isEditing = false;

    constructor(private customerService: CustomerService) { }

    ngOnInit(): void {
        this.loadNames();
    }

    loadNames(): void {
        this.customerService.getAllCustomerNames().subscribe({
            next: (data) => { this.names = data; },
            error: (e) => console.error('Error fetching customer names:', e)
        });
    }

    saveName(): void {
        const payload: any = {
            id: {
                customerIdentifier: this.nameForm.customerIdentifier,
                customerNameType: this.nameForm.customerNameType,
                effectiveDate: this.nameForm.effectiveDate
            },
            customer: { customerIdentifier: this.nameForm.customerIdentifier },
            customerNameValue: this.nameForm.customerNameValue
        };

        if (this.isEditing) {
            this.customerService.updateCustomerName(
                this.nameForm.customerIdentifier!,
                this.nameForm.customerNameType,
                this.nameForm.effectiveDate,
                payload
            ).subscribe({
                next: () => { this.loadNames(); this.resetForm(); },
                error: (e) => console.error('Error updating name:', e)
            });
        } else {
            this.customerService.addCustomerName(payload).subscribe({
                next: () => { this.loadNames(); this.resetForm(); },
                error: (e) => console.error('Error adding name:', e)
            });
        }
    }

    editName(name: CustomerName): void {
        this.nameForm = {
            customerIdentifier: name.id?.customerIdentifier ?? null,
            customerNameType: name.id?.customerNameType ?? '',
            effectiveDate: name.id?.effectiveDate ?? '',
            customerNameValue: name.customerNameValue
        };
        this.isEditing = true;
    }

    deleteName(name: CustomerName): void {
        if (!name.id) return;
        this.customerService.deleteCustomerName(
            name.id.customerIdentifier,
            name.id.customerNameType,
            name.id.effectiveDate
        ).subscribe({
            next: () => { this.loadNames(); },
            error: (e) => console.error('Error deleting name:', e)
        });
    }

    resetForm(): void {
        this.nameForm = {
            customerIdentifier: null,
            customerNameType: '',
            effectiveDate: '',
            customerNameValue: ''
        };
        this.isEditing = false;
    }
}
