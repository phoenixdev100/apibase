# TODO

Living task list for the project. Items move from here to
[docs/roadmap.md](docs/roadmap.md) milestones when scheduled.

## High Priority

- [ ] Input validation for all endpoints
- [ ] CORS middleware for browser clients
- [ ] Rate limiting on public endpoints
- [ ] Structured logging (JSON format)

## Medium Priority

- [ ] Request body parsing (`POST`/`PUT` support)
- [ ] Health check with uptime/metrics
- [ ] Graceful shutdown on `SIGTERM`/`SIGINT`
- [ ] API versioning strategy (`/v1/` prefix)

## Low Priority / Nice to Have

- [ ] WebSocket support for real-time features
- [ ] SQLite persistence layer
- [ ] OpenAPI/Swagger spec generation
- [ ] CLI tool for common operations
- [ ] Docker image on Docker Hub
- [ ] GitHub Sponsors setup

## Completed

- [x] HTTP server with routing
- [x] Middleware pipeline (logging, errors)
- [x] Environment-based configuration
- [x] Unit test suite
- [x] Complete documentation suite
- [x] GitHub community health files
- [x] CI/CD pipeline
