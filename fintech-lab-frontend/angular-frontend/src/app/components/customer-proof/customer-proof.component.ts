import { Component, OnInit } from '@angular/core';
import { CustomerService } from '../../services/customer.service';
import { CustomerProofOfId } from '../../models/customer.model';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-customer-proof',
    standalone: true,
    imports: [FormsModule, CommonModule],
    templateUrl: './customer-proof.component.html',
    styleUrls: ['./customer-proof.component.css']
})
export class CustomerProofComponent implements OnInit {
    proofs: CustomerProofOfId[] = [];
    proofForm = {
        customerIdentifier: null as number | null,
        customerProofOfIdType: '',
        effectiveDate: '',
        customerProofOfIdValue: '',
        startDate: '',
        endDate: ''
    };
    isEditing = false;

    constructor(private customerService: CustomerService) { }

    ngOnInit(): void {
        this.loadProofs();
    }

    loadProofs(): void {
        this.customerService.getAllCustomerProofs().subscribe({
            next: (data) => { this.proofs = data; },
            error: (e) => console.error('Error fetching proofs:', e)
        });
    }

    saveProof(): void {
        const payload: any = {
            id: {
                customerIdentifier: this.proofForm.customerIdentifier,
                customerProofOfIdType: this.proofForm.customerProofOfIdType,
                effectiveDate: this.proofForm.effectiveDate
            },
            customer: { customerIdentifier: this.proofForm.customerIdentifier },
            customerProofOfIdValue: this.proofForm.customerProofOfIdValue,
            startDate: this.proofForm.startDate,
            endDate: this.proofForm.endDate
        };

        if (this.isEditing) {
            this.customerService.updateCustomerProof(
                this.proofForm.customerIdentifier!,
                this.proofForm.customerProofOfIdType,
                this.proofForm.effectiveDate,
                payload
            ).subscribe({
                next: () => { this.loadProofs(); this.resetForm(); },
                error: (e) => console.error('Error updating proof:', e)
            });
        } else {
            this.customerService.addCustomerProof(payload).subscribe({
                next: () => { this.loadProofs(); this.resetForm(); },
                error: (e) => console.error('Error adding proof:', e)
            });
        }
    }

    editProof(proof: CustomerProofOfId): void {
        this.proofForm = {
            customerIdentifier: proof.id?.customerIdentifier ?? null,
            customerProofOfIdType: proof.id?.customerProofOfIdType ?? '',
            effectiveDate: proof.id?.effectiveDate ?? '',
            customerProofOfIdValue: proof.customerProofOfIdValue,
            startDate: proof.startDate,
            endDate: proof.endDate
        };
        this.isEditing = true;
    }

    deleteProof(proof: CustomerProofOfId): void {
        if (!proof.id) return;
        this.customerService.deleteCustomerProof(
            proof.id.customerIdentifier,
            proof.id.customerProofOfIdType,
            proof.id.effectiveDate
        ).subscribe({
            next: () => { this.loadProofs(); },
            error: (e) => console.error('Error deleting proof:', e)
        });
    }

    resetForm(): void {
        this.proofForm = {
            customerIdentifier: null,
            customerProofOfIdType: '',
            effectiveDate: '',
            customerProofOfIdValue: '',
            startDate: '',
            endDate: ''
        };
        this.isEditing = false;
    }
}
