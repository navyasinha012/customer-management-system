import { Component, OnInit } from '@angular/core';
import { CustomerService } from '../../services/customer.service';
import { CustomerContactInformation } from '../../models/customer.model';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-customer-contact',
    standalone: true,
    imports: [FormsModule, CommonModule],
    templateUrl: './customer-contact.component.html',
    styleUrls: ['./customer-contact.component.css']
})
export class CustomerContactComponent implements OnInit {
    contacts: CustomerContactInformation[] = [];
    contactForm = {
        customerIdentifier: null as number | null,
        customerContactType: '',
        effectiveDate: '',
        customerContactValue: '',
        startDate: '',
        endDate: ''
    };
    isEditing = false;

    constructor(private customerService: CustomerService) { }

    ngOnInit(): void {
        this.loadContacts();
    }

    loadContacts(): void {
        this.customerService.getAllCustomerContacts().subscribe({
            next: (data) => { this.contacts = data; },
            error: (e) => console.error('Error fetching contacts:', e)
        });
    }

    saveContact(): void {
        const payload: any = {
            id: {
                customerIdentifier: this.contactForm.customerIdentifier,
                customerContactType: this.contactForm.customerContactType,
                effectiveDate: this.contactForm.effectiveDate
            },
            customer: { customerIdentifier: this.contactForm.customerIdentifier },
            customerContactValue: this.contactForm.customerContactValue,
            startDate: this.contactForm.startDate,
            endDate: this.contactForm.endDate
        };

        if (this.isEditing) {
            this.customerService.updateCustomerContact(
                this.contactForm.customerIdentifier!,
                this.contactForm.customerContactType,
                this.contactForm.effectiveDate,
                payload
            ).subscribe({
                next: () => { this.loadContacts(); this.resetForm(); },
                error: (e) => console.error('Error updating contact:', e)
            });
        } else {
            this.customerService.addCustomerContact(payload).subscribe({
                next: () => { this.loadContacts(); this.resetForm(); },
                error: (e) => console.error('Error adding contact:', e)
            });
        }
    }

    editContact(contact: CustomerContactInformation): void {
        this.contactForm = {
            customerIdentifier: contact.id?.customerIdentifier ?? null,
            customerContactType: contact.id?.customerContactType ?? '',
            effectiveDate: contact.id?.effectiveDate ?? '',
            customerContactValue: contact.customerContactValue,
            startDate: contact.startDate,
            endDate: contact.endDate
        };
        this.isEditing = true;
    }

    deleteContact(contact: CustomerContactInformation): void {
        if (!contact.id) return;
        this.customerService.deleteCustomerContact(
            contact.id.customerIdentifier,
            contact.id.customerContactType,
            contact.id.effectiveDate
        ).subscribe({
            next: () => { this.loadContacts(); },
            error: (e) => console.error('Error deleting contact:', e)
        });
    }

    resetForm(): void {
        this.contactForm = {
            customerIdentifier: null,
            customerContactType: '',
            effectiveDate: '',
            customerContactValue: '',
            startDate: '',
            endDate: ''
        };
        this.isEditing = false;
    }
}
