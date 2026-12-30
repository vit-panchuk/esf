# Operations

## Configuration

| Variable | Default | Meaning |
|---|---|---|
| `PORT` | `8080` | Port to listen on |
| `DB_PATH` | `notify.db` | SQLite file |
| `API_KEYS` | none | `tenant:key` pairs, separated by commas |
| `SIGNING_SECRET` | `dev-secret` | Secret for `X-Signature` |

## Deploying

Restart the process with the new version. It's safe at any time, because queued work is
durable.

## Monitoring

`GET /health` returns `200` while the service is up. `GET /metrics` returns
`queue_depth` and `dead_letters`. Alert when `dead_letters` rises.

## When a merchant reports missing notifications

Check the dead-letter table first. Resend from there once their endpoint is healthy.
