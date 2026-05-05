public with sharing class EventReportController {

    @AuraEnabled(cacheable=true)
    public static List<Event__c> getEvents(String userId, String category) {
        String query = 'SELECT Id, Name,  Start_Date_Time__c,End_Date_Time__c, Type__c, Status__c, Assigned_To__c, Color_Code__c FROM Event__c WHERE 1=1';
        
        if (String.isNotBlank(userId)) {
            query += ' AND Assigned_To__c = :userId';
        }
        if (String.isNotBlank(category)) {
            query += ' AND Type__c = :category';
        }
        
        return Database.query(query);
    }

    @AuraEnabled
    public static void updateEventDate(String eventId, DateTime newStart, DateTime newEnd) {
        Event__c evt = [SELECT Id,  Start_Date_Time__c, End_Date_Time__c FROM Event__c WHERE Id = :eventId LIMIT 1];
        evt.Start_Date_Time__c = newStart;
        evt.End_Date_Time__c= newEnd;
        update evt;

        // Publish Platform Event for Real-time Refresh
        List<Community_Event_Refresh__e> eventsToPublish = new List<Community_Event_Refresh__e>();
        eventsToPublish.add(new Community_Event_Refresh__e(Event_Action__c = 'Update'));
        EventBus.publish(eventsToPublish);
    }
}