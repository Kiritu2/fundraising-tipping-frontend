# Core App Architecture

This project is a simple full-stack Node.js web application that provides two services:

- Fundraising Service – Admin creates a fundraiser and shares a link for public contributions.

- Tipping Service – Workers get a personal QR code that customers can scan to send tips.

Although there are two “apps,” everything runs inside one Node/Express backend, one database, and one main website.


```mermaid
flowchart TD
    A[Website Homepage] --> B[Fundraising Service]
    A --> C[Tipping Service]

    B --> B1[Admin Dashboard]
    B --> B2[Public Fundraiser Page]

    C --> C1[Worker Dashboard]
    C --> C2[QR Code Public Tip Page]

    B1 --> API[(Backend)]
    B2 --> API
    C1 --> API
    C2 --> API

    API --> DB[(Database)]
    API --> Paystack[(Paystack Payment Gateway)]

```

### Stage 1: Website Entry Point → Choose a Service

```mermaid
flowchart TD
    A[Landing Page] --> B[Fundraising Portal]
    A --> C[Tipping Portal]
```

### Stage 2: Fundraising Service (Admin + Users)

```mermaid
flowchart TD
    Admin[Admin Login] --> API[Backend API]
    API --> DB[(Database)]
    Admin -->|Create Fundraiser| API
    API --> DB

    User[Public Contributor] -->|Open Fundraiser Link| API
    API --> User

    User -->|Pay via Paystack| Paystack((Paystack))
    Paystack -->|Webhook Success| API
    API --> DB
    API -->|Update Admin| Admin

```

### Stage 3: Tipping Service (Worker + Customers)

```mermaid
flowchart TD
    W[Worker Registers] --> API[Node/Express API]
    API --> DB[(Database)]
    API -->|Generate QR Code| W

    C[Customer] -->|Scan QR Code| API
    API -->|Show Tip Options| C

    C -->|Pay| Paystack((Paystack))
    Paystack -->|Webhook| API
    API --> DB
    API -->|Notify Worker| W
```