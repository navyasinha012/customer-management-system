import { Component, OnInit } from '@angular/core';
import { CustomerService } from '../../services/customer.service';
import { CustomerAddress } from '../../models/customer.model';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-customer-address',
    standalone: true,
    imports: [FormsModule, CommonModule],
    templateUrl: './customer-address.component.html',
    styleUrls: ['./customer-address.component.css']
})
export class CustomerAddressComponent implements OnInit {
    addresses: CustomerAddress[] = [];
    addressForm = {
        customerIdentifier: null as number | null,
        customerAddressType: '',
        effectiveDate: '',
        customerAddressValue: ''
    };
    isEditing = false;

    constructor(private customerService: CustomerService) { }

    ngOnInit(): void {
        this.loadAddresses();
    }

    loadAddresses(): void {
        this.customerService.getAllCustomerAddresses().subscribe({
            next: (data) => { this.addresses = data; },
            error: (e) => console.error('Error fetching addresses:', e)
        });
    }

    saveAddress(): void {
        const payload: any = {
            id: {
                customerIdentifier: this.addressForm.customerIdentifier,
                customerAddressType: this.addressForm.customerAddressType,
                effectiveDate: this.addressForm.effectiveDate
            },
            customer: { customerIdentifier: this.addressForm.customerIdentifier },
            customerAddressValue: this.addressForm.customerAddressValue
        };

        if (this.isEditing) {
            this.customerService.updateCustomerAddress(
                this.addressForm.customerIdentifier!,
                this.addressForm.customerAddressType,
                this.addressForm.effectiveDate,
                payload
            ).subscribe({
                next: () => { this.loadAddresses(); this.resetForm(); },
                error: (e) => console.error('Error updating address:', e)
            });
        } else {
            this.customerService.addCustomerAddress(payload).subscribe({
                next: () => { this.loadAddresses(); this.resetForm(); },
                error: (e) => console.error('Error adding address:', e)
            });
        }
    }

    editAddress(address: CustomerAddress): void {
        this.addressForm = {
            customerIdentifier: address.id?.customerIdentifier ?? null,
            customerAddressType: address.id?.customerAddressType ?? '',
            effectiveDate: address.id?.effectiveDate ?? '',
            customerAddressValue: address.customerAddressValue
        };
        this.isEditing = true;
    }

    deleteAddress(address: CustomerAddress): void {
        if (!address.id) return;
        this.customerService.deleteCustomerAddress(
            address.id.customerIdentifier,
            address.id.customerAddressType,
            address.id.effectiveDate
        ).subscribe({
            next: () => { this.loadAddresses(); },
            error: (e) => console.error('Error deleting address:', e)
        });
    }

    resetForm(): void {
        this.addressForm = {
            customerIdentifier: null,
            customerAddressType: '',
            effectiveDate: '',
            customerAddressValue: ''
        };
        this.isEditing = false;
    }
}
