# NGINX API Gateway

A microservices architecture using NGINX as an API gateway to route requests to multiple backend services.

## Architecture

```
                                    +------------------+
                                    |   user-service   |
                                    |     :3001        |
                                    +------------------+
                                              ^
                                              |
+--------+       +------------------+         |
|        |       |                  |---------+
| Client |------>|  NGINX Gateway   |
|        |       |      :8080       |---------+
+--------+       |                  |         |
                 +------------------+         |
                          |                   v
                          |         +------------------+
                          |         | payment-service  |
                          |         |     :3002        |
                          |         +------------------+
                          |
                          |         +------------------+
                          +-------->|  order-service   |
                          |         |     :3003        |
                          |         +------------------+
                          |
                          |         +------------------+
                          +-------->|logistics-service |
                                    |     :3004        |
                                    +------------------+
```

## Services

| Service           | Port | Endpoint             |
|-------------------|------|----------------------|
| NGINX Gateway     | 8080 | -                    |
| user-service      | 3001 | /userService/        |
| payment-service   | 3002 | /paymentService/     |
| order-service     | 3003 | /orderService/       |
| logistics-service | 3004 | /logisticsService/   |

## Project Structure

```
.
├── docker-compose.yml
├── infra/
│   └── api-gateway/
│       ├── Dockerfile
│       └── nginx.conf
├── user-service/
├── payment-service/
├── order-service/
└── logistics-service/
```

## How It Works

NGINX acts as a reverse proxy and routes incoming requests based on URL path:

- `/userService/*` -> user-service:3001
- `/paymentService/*` -> payment-service:3002
- `/orderService/*` -> order-service:3003
- `/logisticsService/*` -> logistics-service:3004

Each service is a simple Express.js application running in its own Docker container.

## Running the Application

Build and start all services:

```bash
docker-compose up --build
```

Stop all services:

```bash
docker-compose down
```

## Testing the Endpoints

```bash
curl http://localhost:8080/userService/
curl http://localhost:8080/paymentService/
curl http://localhost:8080/orderService/
curl http://localhost:8080/logisticsService/
```

## Configuration

The NGINX configuration is located at `infra/api-gateway/nginx.conf`. It defines upstream servers for each backend service and configures location-based routing.
