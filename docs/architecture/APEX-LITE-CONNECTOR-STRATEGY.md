# APEX Lite Connector Strategy & Architecture

**Document Version:** 1.0  
**Date:** December 19, 2025  
**Author:** Lead Architect  
**Status:** Approved for Implementation

---

## 1. Strategic Position: Connector-First Architecture

Connectors are core, not peripheral. Integration velocity is the primary competitive differentiator.

---

## 2. Per-Vertical Connector Sets (v1)

### Maritime (8 connectors)
- AIS Generic Adapter (Spire/MarineTraffic)
- INTTRA Webhook Receiver
- Maersk Track & Trace API
- EDI X12 315/301 Parser
- Generic Ship Management DB Connector
- File Import (CSV/Excel)
- Email Parser
- Generic Webhook Receiver

### Logistics (8 connectors)
- FedEx/UPS/DHL Unified Tracker
- project44 Integration
- SAP OData Connector
- Microsoft Dynamics 365
- EDI X12 Parser (856, 940, 945)
- Shopify/WooCommerce Webhook
- Generic TMS REST Adapter
- File Import

### Manufacturing (8 connectors)
- OPC-UA Connector
- SAP PP OData
- Microsoft Dynamics 365 SCM
- Azure IoT Hub
- MQTT Generic Subscriber
- Ignition REST Connector
- Generic MES Database CDC
- File Import

### Energy & Utilities (8 connectors)
- OPC-UA (reuse)
- MQTT (reuse)
- OSIsoft PI Connector
- Weather API
- Generic MDM File Import
- IBM Maximo
- SCADA Database CDC
- File Import

### Financial Services (8 connectors)
- Salesforce
- HubSpot
- Stripe Webhook
- Plaid
- QuickBooks/Xero
- Generic Core Banking CDC
- ISO 20022 XML Parser
- Generic Webhook

---

## 3. Connector Framework Architecture
```
External Systems → Protocol Adapters → Raw Event Buffer → Normalization → Event Bus → Core Services
```

### Protocol Adapters
- REST Poller, Webhook, MQTT, OPC-UA, Database CDC, File Watch, Email, EDI, Kafka

---

## 4. Implementation Phases

| Phase | Weeks | Focus |
|-------|-------|-------|
| 1 | 1-8 | Maritime-first, prove framework |
| 2 | 9-16 | Logistics vertical, scale |
| 3 | 17-24 | All verticals, AI features |

---

*End of Document*
