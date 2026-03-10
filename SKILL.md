---
name: star-office-ui-openclaw-ideas
description: Lightweight design notes for integrating Star Office UI with OpenClaw, focusing on sparse status sync and chat-driven service control.
---

# Star Office UI × OpenClaw ideas

This is a concept repo, not a finished product.

## Problem

When integrating a visual status board with an AI agent runtime, two failure modes show up quickly:

1. **Too manual**
   - the user must start services and tunnels by hand
   - the assistant forgets to update status reliably

2. **Too noisy / too clever**
   - every tiny action flips status
   - the state board becomes noisy and distracting
   - the sync mechanism starts interfering with the real task

## Proposed approach

### 1. Sparse phase-level sync

Use a two-layer model:

- **Automatic lifecycle defaults**
  - run starts → `executing`
  - run ends → `idle`

- **Manual or rule-based corrections only at clear phase boundaries**
  - searching / docs lookup → `researching`
  - commands / long tasks → `executing`
  - edits / writing → `writing`

### 2. Quiet failure model

Status sync should never be allowed to break the main task.

If the office state file or API is unavailable:
- log the problem
- skip the write
- continue the real task

### 3. Chat-native control

Expose service management through slash commands so the user can operate from Telegram / Discord rather than shell.

Examples:
- `/office`
- `/office status`
- `/office start`
- `/office tunnel`

### 4. Tunnel honesty

Cloudflare quick tunnels are useful, but should be described honestly:
- temporary
- unstable
- fine for demos
- not the same as a fixed public deployment

## Good outcome

The user gets:
- visual awareness of what the AI is doing
- simple chat control over the local service
- minimal operational friction
- a sync layer that stays out of the way
