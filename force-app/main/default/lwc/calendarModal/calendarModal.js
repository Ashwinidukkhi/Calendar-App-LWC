import { LightningElement, api } from 'lwc';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';

export default class CalendarModal extends LightningElement {
    @api isModalOpen = false;

    @api openModal() {
        this.isModalOpen = true;
    }

    @api closeModal() {
        this.isModalOpen = false;
    }

    handleSuccess(event) {
        // Show success toast
        this.dispatchEvent(
            new ShowToastEvent({
                title: 'Success',
                message: 'Event created successfully.',
                variant: 'success',
            })
        );
        
        // Close the modal and refresh the parent view
        this.closeModal();
        this.dispatchEvent(new CustomEvent('success'));
    }

    handleError(event) {
        // Error handling if validation fails or record-edit-form encounters issues
    }
}