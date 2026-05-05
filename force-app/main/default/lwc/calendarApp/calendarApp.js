import { LightningElement, wire } from 'lwc'; 
import getEvents from '@salesforce/apex/CalendarController.getEvents'; 
import deleteEvent from '@salesforce/apex/CalendarController.deleteEvent'; 
import { refreshApex } from '@salesforce/apex';
 
export default class CalendarApp extends LightningElement { 
 
    events;
    wiredEventsResult;
 
    @wire(getEvents) 
    wiredEvents(result) { 
        this.wiredEventsResult = result;
        if(result.data) { 
            this.events = result.data; 
        } 
    } 
 
    handleDelete(event) { 
        deleteEvent({eventId: event.target.dataset.id}) 
            .then(() => {
                // Refresh the list after deletion
                return refreshApex(this.wiredEventsResult);
            })
            .catch(error => {
                console.error('Error deleting event:', error);
            });
    } 
 
    handleNew() { 
        // Access the modal component and invoke the openModal method
        const modal = this.template.querySelector('c-calendar-modal');
        if (modal) {
            modal.openModal();
        }
    } 

    handleModalSuccess() {
        // Refresh the events automatically when the modal creates a new event
        refreshApex(this.wiredEventsResult);
    }
}