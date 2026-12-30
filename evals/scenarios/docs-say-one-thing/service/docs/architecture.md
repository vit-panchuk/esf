# Architecture

## Overview

parcel-notify sits between our tracking systems and merchants. It accepts a
notification, answers straight away, and delivers in the background.

```
tracking -> POST /notifications -> queue -> worker -> merchant webhook
```

## Queue

Accepted notifications go on a durable queue before we answer `202`. A restart or a
deploy never loses a notification: the worker picks up where it left off.

## Delivery and retries

A delivery that fails is retried up to five times with exponential backoff, starting at
one second. After the fifth failure the notification moves to the dead-letter table,
where support can inspect it and resend it.

## Signatures

Every request to a merchant carries an `X-Signature` header, an HMAC-SHA256 of the
body, so the merchant can check that it came from us.

## Tenant isolation

Each merchant is a tenant with its own API key. Every query is scoped to the tenant
that made the request, so one merchant can never see or act on another's notifications.

## Storage

Notifications are kept in SQLite. One instance handles our volume comfortably.
