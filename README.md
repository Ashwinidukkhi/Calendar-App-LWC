
# 📅 Salesforce Calendar Event App

## 📌 Project Overview

The Salesforce Calendar Event App is a custom event management application developed using the Salesforce Lightning Platform.

It helps users schedule and manage events, coordinate participants, book resources, and track upcoming activities. The application uses Salesforce automation and Apex programming to improve event management and productivity.

## 🎯 Project Objectives

- Manage and schedule events.
- Maintain event participants and their responses.
- Manage resource bookings.
- Detect scheduling conflicts.
- Automate event reminders and approvals.
- Maintain secure access to event records.
- Track events through reports.

## 🛠️ Technologies Used

- Salesforce CRM
- Salesforce Lightning Platform
- Apex Programming
- SOQL
- Lightning Web Components (LWC)
- Salesforce Flow
- Apex Triggers
- Batch Apex
- Queueable Apex
- FullCalendar
- Salesforce Reports and Dashboards

## ✨ Key Features

### 1. Event Management
- Create and manage events.
- Maintain event start and end dates.
- Track event status and type.
- Assign event organizers.

### 2. Participant Management
- Add participants to events.
- Track participant responses.
- Manage Pending, Accepted, and Declined statuses.

### 3. Resource Booking
- Manage resources such as rooms, laptops, and projectors.
- Associate resources with scheduled events.

### 4. Conflict Detection
- Validate event start and end times.
- Detect overlapping event schedules.
- Prevent invalid event scheduling.

### 5. Calendar Interface
- Display scheduled events in calendar view.
- View events by date and time.
- Provide weekly and monthly calendar views.

### 6. Automation
- Send event reminders using Scheduled Flow.
- Automate approval requests for client meetings.
- Process upcoming event reminders using Batch Apex.

### 7. Security
- Organization-Wide Defaults (OWD).
- Sharing Rules.
- Profiles and Permission Sets.
- Secure record access.

### 8. Reports
- Upcoming Events.
- Completed Events.
- Resource Usage.

## 🏗️ Salesforce Data Model

| Custom Object | Description |
|---|---|
| Event__c | Stores event details |
| Event_Participant__c | Stores participant information |
| Resource__c | Stores available resources |
| Event_Resource__c | Connects events with resources |

### Important Fields

**Event__c**
- Start_DateTime__c
- End_DateTime__c
- Status__c
- Type__c
- Organizer__c

**Event_Participant__c**
- Event__c
- User__c
- Response__c

**Resource__c**
- Name
- Type__c

**Event_Resource__c**
- Event__c
- Resource__c

## 📸 Project Screenshots

### 1. Calendar Week View

Displays scheduled events in a weekly calendar interface with dates and time slots.

<img width="1919" height="1034" alt="Screenshot 2026-12-17 172120" src="https://github.com/user-attachments/assets/b9ed0f6e-5eda-4af9-88c9-c15e6f495f21" />

### 2. Events Management

Displays created event records in Salesforce.

<img width="1919" height="996" alt="Screenshot 2026-12-17 172225" src="https://github.com/user-attachments/assets/e7e15f40-b5a1-4efb-9955-5277883a7190" />

## ⚙️ Salesforce Components

| Component | Purpose |
|---|---|
| Apex Controller | Event data retrieval and management |
| Apex Trigger | Event date validation |
| Lightning Web Components | Calendar user interface |
| Salesforce Flow | Event reminders and approvals |
| Queueable Apex | Asynchronous processing |
| Batch Apex | Bulk event reminder processing |
| Apex Scheduler | Schedule batch jobs |
| Reports | Event tracking and analysis |

## 🚀 Installation and Setup

### Prerequisites

- Salesforce Developer Edition Org
- Visual Studio Code
- Salesforce CLI
- Salesforce Extension Pack

### Setup Steps

1. Clone this repository.
2. Open the project in VS Code.
3. Authorize your Salesforce Developer Org.
4. Deploy the project source code.

### Deploy to Salesforce

```bash
sf project deploy start
```

### Open Salesforce Org

```bash
sf org open
```

## 🔮 Future Enhancements

- Drag-and-drop calendar functionality.
- Calendar color coding.
- Advanced user filtering.
- Mobile-friendly interface.
- Real-time calendar refresh using Platform Events.

