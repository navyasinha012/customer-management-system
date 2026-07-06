import { Component } from '@angular/core';
import { CustomerDetailComponent } from './components/customer-detail/customer-detail.component';
import { CustomerNameComponent } from './components/customer-name/customer-name.component';
import { CustomerAddressComponent } from './components/customer-address/customer-address.component';
import { CustomerContactComponent } from './components/customer-contact/customer-contact.component';
import { CustomerIdentificationComponent } from './components/customer-identification/customer-identification.component';
import { CustomerClassificationComponent } from './components/customer-classification/customer-classification.component';
import { CustomerProofComponent } from './components/customer-proof/customer-proof.component';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-root',
    standalone: true,
    imports: [
        CommonModule,
        CustomerDetailComponent,
        CustomerNameComponent,
        CustomerAddressComponent,
        CustomerContactComponent,
        CustomerIdentificationComponent,
        CustomerClassificationComponent,
        CustomerProofComponent
    ],
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.css'],
})
export class AppComponent {
    title = 'Fintech Lab - Customer Management';
    activeTab = 'detail';

    tabs = [
        { key: 'detail', label: 'Customer Detail' },
        { key: 'name', label: 'Customer Name' },
        { key: 'address', label: 'Customer Address' },
        { key: 'contact', label: 'Customer Contact' },
        { key: 'identification', label: 'Customer Identification' },
        { key: 'classification', label: 'Customer Classification' },
        { key: 'proof', label: 'Customer Proof of ID' }
    ];

    setActiveTab(tab: string): void {
        this.activeTab = tab;
    }
}
