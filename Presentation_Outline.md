# Presentation Outline: Military Logistics and Resource Management System

## Slide 1: Project Title
* **Title**: Military Logistics & Resource Management System (Pakistan Context)
* **Student Name**: [Your Name]
* **Course**: Database Systems

## Slide 2: Project Overview
* **Objective**: To streamline military operations, personnel tracking, and resource allocation across various bases in Pakistan.
* **Key Features**: Base management, real-time personnel tracking, mission logging, and supply chain inventory.

## Slide 3: List of Tables (9 Tables)
1. **Base**: ID, Name, Location, Capacity.
2. **Unit**: ID, Name, Type, Base_ID.
3. **Personnel**: ID, Name, Rank, Role, Unit_ID, Base_ID.
4. **Equipment**: ID, Name, Status, Base_ID, Unit_ID.
5. **Supply**: ID, Name, Category, Stock, Unit.
6. **Convoy**: ID, Origin, Destination, Dates, Status.
7. **Mission**: ID, Name, Dates, Unit_ID.
8. **ConvoyLog**: Audit trail for logistics.
9. **PersonnelLocation (Virtual/View)**.

## Slide 4: Enhanced ER Diagram (EERD)
* *Instruction*: Insert the EERD image here.
* Highlight parent-child relationships (Base -> Unit -> Personnel).

## Slide 5: Relationships
* **One-to-Many**: One Base houses multiple Units. One Unit has multiple Personnel.
* **Many-to-Many**: Missions and Units (though simplified to 1-M for this implementation).

## Slide 6: Data Fetching: Joins & Subqueries
* **Joins**: Used in `PersonnelLocation` view to link soldier names with their base cities.
* **Subqueries**: Used to identify bases with equipment/supplies below critical thresholds.

## Slide 7: Database Objects: Views
* **ActiveMissionLog**: Filters only ongoing operations in real-time.
* **PersonnelLocation**: A high-level view for HQ to track deployments.

## Slide 8: Database Objects: Triggers & Procedures
* **Procedure `Transfer_Personnel`**: Automates the movement of troops between units.
* **Trigger `Check_Convoy_Status`**: Automatically logs status changes for security audits.

## Slide 9: Tech Stack & System Working
* **Backend**: Node.js & Express.
* **Database**: Microsoft SQL Server.
* **Frontend**: React (Mobile Responsive Design).
* **Security**: Role-based access (Officer/Soldier logic).

## Slide 10: Conclusion & Q&A
* Summary of learning outcomes.
* Open for Viva questions.
