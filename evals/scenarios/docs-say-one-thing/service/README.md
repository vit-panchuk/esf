# parcel-notify

Tells merchants when a parcel changes status. Internal systems post an event, and
parcel-notify delivers it to the merchant's webhook.

```
npm test
API_KEYS=acme:key1,birch:key2 npm start
```

| Request | What it does |
|---|---|
| `POST /notifications` | Accept a notification and deliver it |
| `GET /notifications` | List your notifications |
| `GET /notifications/:id` | Show one notification |
| `POST /notifications/:id/resend` | Deliver it again |
| `GET /health`, `GET /metrics` | For monitoring |

See `docs/` for the design and for running it in production.
