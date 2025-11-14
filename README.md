# ELK Stack with OpenTelemetry and Node.js Applications

This project demonstrates a complete ELK (Elasticsearch, Logstash, Kibana) stack deployment using Docker Compose, integrated with Filebeat for log shipping and an Elastic Agent for OpenTelemetry data collection. It also includes two sample Node.js applications to generate logs and traces.

## Project Overview

The project is composed of the following services:

- **Elasticsearch Cluster:** A three-node Elasticsearch cluster (`es01`, `es02`, `es03`) for storing and indexing data.
- **Kibana:** A visualization layer for Elasticsearch, allowing you to explore, visualize, and share data.
- **Logstash:** A data processing pipeline that ingests data from multiple sources, transforms it, and sends it to a "stash" like Elasticsearch.
- **Filebeat:** A lightweight shipper for forwarding and centralizing log data.
- **Elastic Agent (OpenTelemetry):** An agent to collect and send OpenTelemetry data to the Elastic Stack.
- **app-01:** A simple Node.js microservice that simulates rolling a dice and returns a random number.
- **app-02:** A Node.js client application that calls the `app-01` service to get a dice roll value.

## Prerequisites

- Docker and Docker Compose
- An environment file (`.env`) with the necessary credentials (see `.env.example` if provided, otherwise create one with the variables from `docker-compose.yml`).

## Getting Started

1.  **Clone the repository:**

    ```bash
    git clone <repository-url>
    cd <repository-name>
    ```

2.  **Create a `.env` file:**
    Create a `.env` file in the root of the project and add the following variables:

    ```
    STACK_VERSION=8.4.1
    CLUSTER_NAME=docker-cluster
    ES_PORT=9200
    KIBANA_PORT=5601
    LOGSTASH_PORT=5044
    MEM_LIMIT=1073741824
    LICENSE=basic
    ELASTIC_PASSWORD=your_elastic_password
    KIBANA_PASSWORD=your_kibana_password
    LOGSTASH_PUBLISH_KEY=your_logstash_publish_key
    LOGSTASH_MONITORING_KEY=your_logstash_monitoring_key
    LOGSTASH_MANAGEMENT_KEY=your_logstash_management_key
    ELASTIC_API_KEY=your_elastic_api_key
    ```

3.  **Start the stack:**

    ```bash
    docker-compose up -d
    ```

4.  **Access the services:**
    - **Kibana:** [https://localhost:5601](https://localhost:5601)
    - **app-01 (rolldice):** [http://localhost:8080/rolldice](http://localhost:8080/rolldice)
    - **app-02 (call-dice):** [http://localhost:8081/call-dice](http://localhost:8081/call-dice)

## Services

### `app-01`

A simple Node.js Express application that exposes a `/rolldice` endpoint. When accessed, it returns a random number between 1 and 6.

### `app-02`

A Node.js Express application that acts as a client to `app-01`. It has a `/call-dice` endpoint that, when called, makes a request to `app-01`'s `/rolldice` endpoint and returns the result.

## Configuration

- **`docker-compose.yml`:** Defines all the services, networks, and volumes for the project.
- **`kibana/kibana.yml`:** Configuration file for Kibana.
- **`logstash/pipelines/logstash.conf`:** Logstash pipeline configuration for processing data.
- **`filebeat/filebeat.yml`:** Filebeat configuration for shipping logs.
- **`otel/otel.yml`:** Configuration for the Elastic Agent with OpenTelemetry.
