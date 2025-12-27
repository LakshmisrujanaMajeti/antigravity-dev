# Anti Gravity Web Project

This project has been set up with DevOps best practices, including Docker containerization and a CI/CD pipeline using GitHub Actions.

## Prerequisites

- [Docker](https://www.docker.com/products/docker-desktop)
- [Git](https://git-scm.com/)

## Local Development using Docker

To run the application locally in a consistent environment:

1.  **Build and Run**:
    ```bash
    docker-compose up --build
    ```

2.  **Access the App**:
    Open your browser and navigate to `http://localhost:8080`.

3.  **Stop**:
    Press `Ctrl+C` or run:
    ```bash
    docker-compose down
    ```

## CI/CD Pipeline

The project includes a GitHub Actions workflow located in `.github/workflows/ci.yml`.

- **Triggers**: Pushes and Pull Requests to `main` or `master`.
- **Jobs**:
    - **Build**: Builds the Docker image.
    - **Test**: Runs the container and checks if it responds to HTTP requests.

## Deployment

To enable automatic deployment (e.g., to Docker Hub), uncomment the "Push to Docker Hub" section in `.github/workflows/ci.yml` and add your `DOCKER_USERNAME` and `DOCKER_PASSWORD` to your repository secrets.
