# Backend Structure Document for quasar-kapital-profile

This document outlines the backend design and infrastructure for the quasar-kapital-profile project. It explains how the system is built, hosted, secured, and maintained in clear, everyday language.

## 1. Backend Architecture

### Overall Design
- We follow a layered, modular approach: 
  • **Controllers** handle incoming requests and return responses.  
  • **Services** contain business logic (rules for how profiles are read, updated, or validated).  
  • **Repositories** (data access layer) talk directly to the database.  
  • **Utilities** provide shared helpers (such as date formatting or input validation).

### Frameworks and Patterns
- **Node.js with Express**: A popular, fast web server framework that lets us define routes and middleware in a straightforward way.  
- **TypeScript**: Adds type safety to JavaScript, so we catch errors early and benefit from clearer code.  
- **Prisma ORM**: Simplifies database queries with a type-safe API. It generates TypeScript types from your database schema.

### Scalability, Maintainability, Performance
- **Modularity**: Each layer (controllers, services, repositories) has a clear responsibility, so we can update one part of the system without affecting others.  
- **Horizontal Scaling**: We package the app in Docker containers, which can be replicated across multiple servers.  
- **Caching**: We use Redis to cache frequently accessed profile data, reducing load on the database and speeding up responses.

## 2. Database Management

### Database Technologies
- **Primary Database**: PostgreSQL (an SQL database) for storing user profiles and related information.  
- **Cache**: Redis (an in-memory key-value store) for session data and caching read-heavy queries.  
- **Optional Logging Store**: MongoDB or an ELK stack for application logs and audit trails (not strictly required for core functionality).

### Data Structure and Access
- We use **Prisma** to map TypeScript objects to database tables.  
- Read and write operations go through the repository layer, which uses parameterized queries to prevent SQL injection.  
- Backups: Automated daily snapshots of the PostgreSQL database, retained for 30 days.

## 3. Database Schema

Below is a human-friendly overview and SQL definition for the main PostgreSQL tables.

### Human-Readable Schema
- **Users**: Stores login credentials, email, password hash, creation date.  
- **Profiles**: Contains personal details like name, bio, avatar URL, and preferences. Linked to a user.  
- **ProfileUpdates**: A history table that logs each time a profile field changes (old value, new value, timestamp).  
- **Sessions**: Tracks active user sessions, storing a session token and expiry.  
- **AuditLogs** (optional): Records events like login attempts and profile access for security monitoring.

### SQL Schema (PostgreSQL)
```sql
CREATE TABLE Users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE Profiles (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES Users(id) ON DELETE CASCADE,
  display_name VARCHAR(100),
  bio TEXT,
  avatar_url TEXT,
  preferences JSONB,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE ProfileUpdates (
  id SERIAL PRIMARY KEY,
  profile_id INTEGER NOT NULL REFERENCES Profiles(id) ON DELETE CASCADE,
  field_name VARCHAR(100) NOT NULL,
  old_value TEXT,
  new_value TEXT,
  changed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE Sessions (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES Users(id) ON DELETE CASCADE,
  session_token VARCHAR(255) UNIQUE NOT NULL,
  expires_at TIMESTAMP WITH TIME ZONE NOT NULL
);

-- Optional
CREATE TABLE AuditLogs (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES Users(id),
  action VARCHAR(100) NOT NULL,
  metadata JSONB,
  logged_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```  

## 4. API Design and Endpoints

### Approach
- We use **RESTful** design: clear URLs, standard HTTP methods (GET, POST, PUT, DELETE), and proper status codes.  
- JSON is used for request and response bodies.

### Key Endpoints
- **Authentication**
  • `POST /api/auth/register` – Create a new user account.  
  • `POST /api/auth/login` – Check credentials and return a JWT token.  
  • `POST /api/auth/logout` – Invalidate the current session.

- **Profile Management**
  • `GET /api/profiles/:userId` – Retrieve profile data for the given user.  
  • `PUT /api/profiles/:userId` – Update profile fields (display name, bio, avatar).  
  • `GET /api/profiles/:userId/history` – List past profile updates from the ProfileUpdates table.

- **Session Handling**
  • `GET /api/sessions` – List active sessions for the logged-in user.  
  • `DELETE /api/sessions/:sessionId` – Log out a specific session.

- **Audit and Logs** (if used)
  • `GET /api/audit-logs` – Admin-only endpoint to review system events.

### Communication with Frontend
- The frontend sends the JWT token in the `Authorization: Bearer <token>` header.  
- Successful responses include data and a status code of 200. Errors return meaningful messages and appropriate status codes (e.g., 400 for bad input, 401 for unauthorized).

## 5. Hosting Solutions

### Cloud Environment
- **Provider**: Amazon Web Services (AWS).
- **Compute**: Docker containers running in **AWS ECS Fargate** for easy scaling and management without server upkeep.  
- **Database**: **AWS RDS** for PostgreSQL, with automated backups and multi-AZ deployment for high availability.  
- **Cache**: **Amazon ElastiCache** for Redis, providing in-memory caching and session storage.

### Benefits
- **Reliability**: Managed services (RDS, ElastiCache) reduce operational overhead and increase uptime.  
- **Scalability**: ECS Fargate can automatically add more containers as traffic grows.  
- **Cost-effectiveness**: Pay-as-you-go pricing means you only pay for what you use.

## 6. Infrastructure Components

- **Load Balancer**: AWS Application Load Balancer (ALB) distributes incoming HTTP(S) requests across Fargate tasks.  
- **Caching**: Redis cache layer speeds up reads by keeping frequent queries in memory.  
- **CDN**: Amazon CloudFront serves static front-end assets (images, JS bundles) close to users around the world.  
- **Container Registry**: Amazon ECR securely stores Docker images.  
- **CI/CD Pipeline**: GitHub Actions (or AWS CodePipeline) builds, tests, and deploys Docker images on every merge to the main branch.

## 7. Security Measures

- **Authentication & Authorization**  
  • **JWT Tokens** for stateless authentication.  
  • Role-based access (e.g., user vs. admin) enforced in middleware.  
- **Data Encryption**  
  • **TLS** for all HTTP traffic (HTTPS).  
  • **Encryption at rest** for RDS and ElastiCache.  
- **Input Validation & Sanitization** to prevent injection attacks.  
- **Rate Limiting** (via ALB or middleware) to block abusive request patterns.  
- **Secret Management** using AWS Secrets Manager for database credentials and API keys.

## 8. Monitoring and Maintenance

- **Logging**: All requests, errors, and key events are logged to **AWS CloudWatch Logs** or an ELK stack.  
- **Metrics**: CPU, memory, container health, and database performance monitored with **CloudWatch** and **Prometheus/Grafana** dashboards.  
- **Alerts**: Set thresholds on error rates, latency, and resource utilization to trigger notifications (email or Slack).  
- **Maintenance**  
  • Regular OS and dependency updates on containers.  
  • Automated database patching and minor version upgrades in RDS.  
  • Quarterly security reviews and penetration tests.

## 9. Conclusion and Overall Backend Summary

The backend for quasar-kapital-profile uses a clear, layered architecture with Node.js, Express, and TypeScript to ensure maintainability and fast developer onboarding. PostgreSQL is our reliable data store, complemented by Redis for caching. AWS provides managed services (ECS, RDS, ElastiCache, CloudFront) for high reliability and scalability. Security practices like JWT authentication, TLS encryption, and input validation protect user data. Finally, monitoring and automated maintenance keep the system healthy and performant. Together, these components support a seamless frontend experience for viewing and updating user profiles while enabling easy growth as usage increases.