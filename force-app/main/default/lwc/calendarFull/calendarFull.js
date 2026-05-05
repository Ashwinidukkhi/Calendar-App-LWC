import { LightningElement, track } from 'lwc';
import { loadStyle, loadScript } from 'lightning/platformResourceLoader';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import FULL_CALENDAR from '@salesforce/resourceUrl/fullcalendar';
import getEvents from '@salesforce/apex/CalendarController.getEvents';

export default class CalendarFull extends LightningElement {
    
    calendar;
    isLibraryInitialized = false;

    renderedCallback() {
        if (this.isLibraryInitialized) {
            return;
        }
        this.isLibraryInitialized = true;

        Promise.all([
            loadStyle(this, FULL_CALENDAR + '/lib/main.css'), // Adjust path based on your zip directory structure
            loadScript(this, FULL_CALENDAR + '/lib/main.js')
        ])
        .then(() => {
            this.fetchDataAndRenderCalendar();
        })
        .catch(error => {
            this.dispatchEvent(
                new ShowToastEvent({
                    title: 'Error loading FullCalendar',
                    message: error.message,
                    variant: 'error',
                })
            );
        });
    }

    fetchDataAndRenderCalendar() {
        getEvents()
            .then(result => {
                const events = result.map(event => ({
                    title: event.Name,
                    start: event.Start_DateTime__c,
                    end: event.End_DateTime__c,
                    allDay: false
                }));

                const container = this.template.querySelector('.full-calendar-container');
                this.calendar = new FullCalendar.Calendar(container, {
                    initialView: 'dayGridMonth',
                    headerToolbar: {
                        left: 'prev,next today',
                        center: 'title',
                        right: 'dayGridMonth,timeGridWeek,timeGridDay'
                    },
                    events: events
                });

                this.calendar.render();
            })
            .catch(error => {
                console.error('Error loading events for calendar', error);
            });
    }
}