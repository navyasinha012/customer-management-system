import { Component, OnInit } from '@angular/core';
import { CustomerService } from '../../services/customer.service';
import { CustomerClassification } from '../../models/customer.model';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-customer-classification',
    standalone: true,
    imports: [FormsModule, CommonModule],
    templateUrl: './customer-classification.component.html',
    styleUrls: ['./customer-classification.component.css']
})
export class CustomerClassificationComponent implements OnInit {
    classifications: CustomerClassification[] = [];
    classificationForm: CustomerClassification = {
        customerClassificationId: undefined,
        customerClassificationType: '',
        customerClassificationValue: '',
        effectiveDate: ''
    };
    isEditing = false;

    constructor(private customerService: CustomerService) { }

    ngOnInit(): void {
        this.loadClassifications();
    }

    loadClassifications(): void {
        this.customerService.getAllCustomerClassifications().subscribe({
            next: (data) => { this.classifications = data; },
            error: (e) => console.error('Error fetching classifications:', e)
        });
    }

    saveClassification(): void {
        if (this.isEditing && this.classificationForm.customerClassificationId != null) {
            this.customerService.updateCustomerClassification(
                this.classificationForm.customerClassificationId,
                this.classificationForm
            ).subscribe({
                next: () => { this.loadClassifications(); this.resetForm(); },
                error: (e) => console.error('Error updating classification:', e)
            });
        } else {
            this.customerService.addCustomerClassification(this.classificationForm).subscribe({
                next: () => { this.loadClassifications(); this.resetForm(); },
                error: (e) => console.error('Error adding classification:', e)
            });
        }
    }

    editClassification(classification: CustomerClassification): void {
        this.classificationForm = { ...classification };
        this.isEditing = true;
    }

    deleteClassification(id: number | undefined): void {
        if (id == null) return;
        this.customerService.deleteCustomerClassification(id).subscribe({
            next: () => { this.loadClassifications(); },
            error: (e) => console.error('Error deleting classification:', e)
        });
    }

    resetForm(): void {
        this.classificationForm = {
            customerClassificationId: undefined,
            customerClassificationType: '',
            customerClassificationValue: '',
            effectiveDate: ''
        };
        this.isEditing = false;
    }
}
