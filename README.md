# APEX Lite

**Advanced Platform for Enterprise Excellence**

A comprehensive business intelligence and event processing platform designed for multiple industry verticals.

## 🏗️ Architecture

```
apex-lite/
├── apps/
│   ├── api/              # NestJS API Gateway
│   ├── web/              # React Frontend (coming soon)
│   └── event-processor/  # Kafka Event Processor (coming soon)
├── packages/
│   ├── shared/           # Shared types, utilities, constants
│   ├── database/         # Database models, migrations (coming soon)
│   └── ui/               # Shared UI components (coming soon)
└── docker-compose.yml    # Development infrastructure
```

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- pnpm 8+
- Docker & Docker Compose
- Git

### Installation

```bash
# Clone the repository
git clone git@github.com:prabhusv-sys/apex-lite.git
cd apex-lite

# Install dependencies
pnpm install

# Copy environment file
cp .env.example .env

# Start infrastructure (databases, message brokers)
pnpm docker:up

# Start development servers
pnpm dev
```

### Access Points

| Service | URL |
|---------|-----|
| API Gateway | http://localhost:3000 |
| API Documentation | http://localhost:3000/docs |
| Portainer | http://localhost:9000 |

## 🛠️ Development

### Commands

```bash
# Development
pnpm dev              # Start all services in development mode
pnpm build            # Build all packages
pnpm lint             # Run linting
pnpm test             # Run tests

# Database
pnpm db:generate      # Generate migrations
pnpm db:migrate       # Run migrations
pnpm db:seed          # Seed database

# Docker
pnpm docker:up        # Start infrastructure
pnpm docker:down      # Stop infrastructure
pnpm docker:logs      # View logs
```

### Project Structure

- **apps/api** - NestJS API Gateway (port 3000)
- **apps/event-processor** - Kafka event consumer
- **packages/shared** - Shared TypeScript types and utilities
- **packages/database** - TypeORM entities and migrations

## 📚 Documentation

- [Knowledge Hub](https://hub.apex-lite.dev)
- [API Documentation](http://localhost:3000/docs) (when running)
- [Technical Specifications](./docs/specs/)

## 🎯 Target Industries

1. **Maritime Operations** - Vessel tracking, voyage management
2. **Logistics & Supply Chain** - Order tracking, delivery management
3. **Manufacturing** - Production monitoring, quality control
4. **Energy & Utilities** - Grid monitoring, outage management
5. **Financial Services** - Transaction monitoring, compliance

## 🔧 Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React 18, TypeScript, Material-UI |
| Backend | NestJS, TypeORM |
| Analytics | FastAPI (Python) |
| Database | PostgreSQL 16, MongoDB 7 |
| Cache | Redis 7 |
| Search | Elasticsearch 8 |
| Messaging | Apache Kafka, RabbitMQ |
| Infrastructure | Docker, Turborepo |

## 👥 Team

- **Lead Developer** - Prabhu
- **Lead Architect** - Claude (AI)
- **Support Partner** - ChatGPT (AI)
- **Research Lead** - Perplexity (AI)

## 📄 License

Private - All rights reserved.
