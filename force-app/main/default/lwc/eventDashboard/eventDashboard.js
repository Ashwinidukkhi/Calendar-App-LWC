import { LightningElement, track, wire } from 'lwc';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import { subscribe, unsubscribe, onError } from 'lightning/empApi';
import getEvents from '@salesforce/apex/EventReportController.getEvents';
import updateEventDate from '@salesforce/apex/EventReportController.updateEventDate';

export default class EventDashboard extends LightningElement {
    @track selectedUser = '';
    @track selectedType = '';
    
    @wire(getEvents, { userId: '$selectedUser', category: '$selectedType' })
    events;

    subscription = {};
    channelName = '/event/Community_Event_Refresh__e';

    connectedCallback() {
        this.handleSubscribe();
    }

    // Handles real-time updates via Platform Events
    handleSubscribe() {
        const messageCallback = (response) => {
            console.log('New message received: ', JSON.stringify(response));
            // Refresh wire service
            return refreshApex(this.events);
        };

        subscribe(this.channelName, -1, messageCallback).then((response) => {
            this.subscription = response;
        });
        
        onError((error) => {
            console.error('EMP API Error: ', JSON.stringify(error));
        });
    }

    handleUserChange(event) {
        this.selectedUser = event.detail.value;
    }

    handleTypeChange(event) {
        this.selectedType = event.detail.value;
    }

    // Example Drag & Drop Drop Handler (HTML5 / touch support)
    handleDrop(event) {
        event.preventDefault();
        const eventId = event.dataTransfer.getData("eventId");
        // Convert the dropped coordinates/date and call Apex update
        updateEventDate({ eventId: eventId, newStart: new Date(), newEnd: new Date() })
            .then(() => {
                this.showToast('Success', 'Event schedule updated.', 'success');
            })
            .catch((error) => {
                this.showToast('Error', error.body.message, 'error');
            });
    }

    showToast(title, message, variant) {
        this.dispatchEvent(new ShowToastEvent({ title, message, variant }));
    }
}