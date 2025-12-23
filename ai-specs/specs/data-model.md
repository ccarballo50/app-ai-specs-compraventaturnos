# Data Model – Turnos y Ofertas

## 1. Overview

This document defines the core domain entities and database schema
for the "Compraventa de turnos" application.

Main goals:
- Manage users (adjuntos and admins)
- Represent shifts in a calendar
- Allow users to create offers to sell / buy / swap shifts
- Track admin validation and status of each offer

## 2. Core entities

### 2.1 User

Represents a doctor (adjunto) or an administrator.

- `id` (UUID) – unique identifier
- `name` (string) – full name
- `email` (string, unique) – contact and login
- `role` (enum: "adjunto" | "admin")
- `createdAt` (datetime)
- `updatedAt` (datetime)

### 2.2 Shift

Represents a specific shift in the schedule.

- `id` (UUID)
- `ownerId` (UUID) – FK → User.id (who is currently assigned to this shift)
- `date` (date) – calendar day of the shift
- `type` (enum:
    "manana",           # morning shift
    "tarde",            # afternoon shift
    "festivo_manana",   # holiday morning
    "festivo_tarde"     # holiday afternoon
  )
- `service` (string, optional) – e.g. "Urgencias"
- `createdAt` (datetime)
- `updatedAt` (datetime)

### 2.3 Offer

Represents an offer to sell, buy or swap a shift.

- `id` (UUID)
- `shiftId` (UUID) – FK → Shift.id
- `ownerId` (UUID) – FK → User.id (who creates the offer)
- `mode` (enum:
    "vendo",    # I want to sell/give away this shift
    "compro",   # I want to buy/take a shift
    "cambio"    # I want to swap this shift with another one
  )
- `status` (enum:
    "pendiente",   # waiting for admin validation
    "validado",    # validated by admin and visible in marketplace
    "rechazado",   # rejected by admin
    "cerrado"      # completed / no longer available
  )
- `notes` (string, optional) – free text from the user
- `matchedUserId` (UUID, optional) – FK → User.id (who accepted the offer)
- `createdAt` (datetime)
- `updatedAt` (datetime)

## 3. Relationships

- `User` 1—* `Shift` (each shift belongs to one user)
- `Shift` 1—* `Offer` (a shift can have multiple offers over time)
- `User` 1—* `Offer` (each offer is created by one user)
- `Offer` *—1 `User` (matchedUserId: who takes the shift when the offer is accepted)

## 4. Business rules (high level)

- Morning weekday shifts (`type = "manana"` on non-holiday days)
  can only be **swapped** (`mode = "cambio"`) but not sold.
- Afternoon shifts (`"tarde"`) can be sold (handover of the shift),
  but not for direct money handling inside the system.
- Holiday shifts (`"festivo_manana"` and `"festivo_tarde"`) can be
  sold or swapped.
- Admins validate offers before they become visible to others.

These rules will be implemented in the backend service layer,
using this data model as the single source of truth.
