# API Documentation

Base URL: `http://localhost:3000`

## Endpoints

### `GET /`
Returns a welcome message.

**Response**
```json
{ "message": "Welcome to temp-repo API" }
```

### `GET /health`
Health check endpoint.

**Response**
```json
{ "status": "ok" }
```

### `GET /items`
Returns a list of items.

**Query parameters**
| Param   | Type   | Description        |
|---------|--------|--------------------|
| `limit` | number | Max items to return |

**Response**
```json
{ "items": [] }
```
