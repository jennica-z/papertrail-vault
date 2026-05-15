
# Papertrail Vault

A lightweight backend service for structured content storage, review, and user collaboration.

## Overview

Papertrail Vault provides a secure API for managing user-generated records with controlled publishing workflows and role-based access control.

## Core Capabilities

- User authentication and session management
- Structured content submission and storage
- Review workflow for submitted entries
- Role-based access (standard users & administrators)
- Hierarchical categorization system
- Commenting system with moderation support
- Secure API key access layer

## Technology Stack

- Node.js (Express)
- Prisma ORM
- PostgreSQL compatible database layer
- JWT-based authentication
- File upload support (optional via external provider)

## Local Run (Docker)

### Build image
docker build -t papertrail-vault .

### Run container
docker run -p 4000:4000 papertrail-vault

## API Base URL

http://localhost:4000/api/v1

## Health Check

http://localhost:4000//api/v1/healthCheck

## Notes

This service is designed for local deployment and lightweight backend usage. External integrations (file storage, email, etc.) are optional and can be disabled via environment configuration.