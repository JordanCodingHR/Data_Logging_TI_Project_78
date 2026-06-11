# Project 7/8 - Data Logging

This project contains an end-to-end IoT-dataplatform designed for collecting, storing, and visualising experimental data.
The architecture supports data-digestion through multiple communication protocols, including:

- LoRa
- MQTT
- RESTS API (HTTP)

Incomming data is processed through a centralized ingestion layer and stored in dedicated databases for both time-series measurements and application metadata. Users can access and analyze data through a web-based dashboard.

------------------------------------------------------------------------------------------

## Table of Contents

- Overview
- Related Repositories
- Getting started
- Recommended Reading by Role
- System Architecture
- Data Ingestion Methods

------------------------------------------------------------------------------------------

## Related Repositories & Documents

### Documentation & Designs

Repository:
<https://gitlab.cmi.hro.nl/project_78/opleverset_poject_78.git/>

Contains:

- Designs
   > Architecture diagrams, System designs, Data pipeline
- Documentation
   > Technical documentation, Research reports, Risk analysis, Advice
- Manage&Control
   > Cooperation agreement
- Prototype_Dashboard
   > Early prototypes
- SprintReviews
   > Powerpoints for sprint reviews

### Fronted

Repository:
<https://gitlab.cmi.hro.nl/project_78/frontend.git/>

Contains:

- Next.js frontend application
- Component documentation
- Frontend setup instructions

### Backend

Repository:
<https://gitlab.cmi.hro.nl/project_78/backend.git/>

Contains:

- Api services
- Data ingestion services
- Database integrations
- Backend setup instructions

### Quick Setup

The SETUP.md file, contains a quick setup guide for the platform. For a more detailed explanation, see the README.md files inside of the backend and frontend repositories.

------------------------------------------------------------------------------------------

## Getting Started

If this is your first time exploring the platform, it is recommended to follow the resources below in order. This will provide a high-level understanding of the system before diving into implementation details.

### 1. Review the System Architecture

Start with the architecture diagrams located in the `Designs` directory.

Focus on understanding:

- System components
- Data flow through the platform
- Communication protocols
- Database responsibilities
- Relationships between services

Understanding the architecture first will make the remaining documentation and source code significantly easier to follow.

------------------------------------------------------------------------------------------

### 2. Review the Data Flow Design

After understanding the overall architecture, review the data flow documentation.

Key questions to answer:

- How does data enter the system?
- How is data validated?
- Where is data stored?
- How does data reach the dashboard?

This provides a complete picture of how measurements move through the platform from device to user.

------------------------------------------------------------------------------------------

### 3. Review Technical Documentation

Next, read the documentation describing:

- Design decisions (Requirement Specifications)
- System requirements (Requirement Specifications/Productbacklog)
- Protocol implementations
- Database design (ERD)

These documents explain why specific technologies and architectural patterns were chosen.

------------------------------------------------------------------------------------------

### 4. Explore the Backend

Once familiar with the architecture and documentation, review the backend implementation.

Suggested areas:

1. API layer
2. Data ingestion services
3. Database integrations
4. Business logic

By this point, the purpose of each service should be clear from the earlier documentation.

------------------------------------------------------------------------------------------

### 5. Explore the Frontend

Finally, review the dashboard implementation.

Focus on:

- Application structure
- User interface components
- Data visualization
- API integration

The frontend is easier to understand after knowing how data is generated, processed, and exposed by the backend.

------------------------------------------------------------------------------------------

## Recommended Reading by Role

### First-Time Visitors

Recommended order:

1. Architecture diagrams
2. Data flow diagrams
3. Technical documentation
4. Backend repository
5. Frontend repository

This path provides the fastest understanding of the complete platform.

------------------------------------------------------------------------------------------

### Assessors / Reviewers

Review all repositories and documentation.

Recommended order:

1. Architecture documentation
2. Technical documentation
3. Backend repository
4. Frontend repository
5. Project deliverables and sprint reviews

This provides a complete overview of the system design, implementation, and development process.

------------------------------------------------------------------------------------------

### Developers

Recommended order:

1. Architecture diagrams
2. Technical documentation
3. Backend repository
4. Frontend repository

Developers should understand the system architecture before reviewing implementation details.

------------------------------------------------------------------------------------------

### Product Owners

Recommended order:

1. System overview
2. Architecture diagrams
3. Functional documentation
4. Design documentation

These resources focus on platform capabilities, design decisions, and business requirements rather than implementation details.

------------------------------------------------------------------------------------------

### Future Maintainers

Recommended order:

1. Architecture documentation
2. Deployment documentation
3. Backend repository
4. Infrastructure configuration
5. Frontend repository

This path provides the information necessary to maintain, troubleshoot, and extend the platform.

------------------------------------------------------------------------------------------

## System Architecture

The platform follows a linear data pipeline from data generation to user visualization.

### 1. Devices & Sensors

Physical devices or simulators generate measurement data and experimental results.
Supported communication methods:

- HTTP REST API
- MQTT
- LoRaWAN

### 2. Data Ingestion Layer

The ingestion API acts as the central entry point for all incoming data streams.
Responsibilities:

- Payload validation
- Device identification
- Data routing
- Error handling

### 3. Data Storage

#### InfluxDB

Time-series database used for:

- Sensor measurements
- Historical telemetry
- Real-time monitoring data

#### PostgreSQL

Relational database used for:

- User management
- Experiment metadata
- Device configuration
- System administration data

### 4. Dashboard Application

A web application built with Next.js that allows users to:

- Manage experiments
- View historical data
- Monitor real-time measurements
- Analyze experiment results

------------------------------------------------------------------------------------------

## Supported Data Ingestion Methods

### HTTP REST API

Recommended for directly connected devices and external integrations.

#### Endpoint

`POST /api/v1/data/{deviceId}/add`

#### Request Body

```JSON
{
   "example": "payload"
}
```

### MQTT

Recommended for efficient real-time data transmission.

#### Topic Structure

`devices/+/data`

Where '+' represents the device ID.

### LoRaWAN (The Things Network)

The platofrm supports data ingestion through The Things Network for long range small data packets.

Incoming webhook payloads are:

1. Received by backend
2. Decoded from hexadecimal format
3. Converted into the internal JSON structure
4. Stored in the apporpriate database

------------------------------------------------------------------------------------------
