# Project 78 - Frontend & Backend Setup Guide

Complete setup guide for running the Project 78 application with both frontend and backend repositories.

## System Requirements

### Software

- **Node.js** v24 or higher ([Download](https://nodejs.org/))
- **Docker** & **Docker Compose** (recommended for database/infrastructure)
- **Git** (for version control)

### Hardware

- Minimum 4GB RAM (8GB+ recommended for smooth development)
- At least 2 CPU cores
- At least 30GB free disk space (for code, dependencies, and databases)

## How to Setup the Project

1. Get into your servers terminal using ssh

    ```bash
   ssh user@your-server-ip    
   ```

2. Install docker

    ```bash
   sudo apt update && sudo apt upgrade -y
   curl -fsSL [https://get.docker.com](https://get.docker.com) -o get-docker.sh
   sudo sh ./get-docker.sh
    ```

3. Install NodeJS

    ```bash
    curl -fsSL https://deb.nodesource.com/setup_24.x | sudo bash -
    sudo apt install -y nodejs
    ```

4. Clone the repositories:

   ```bash
   git clone https://gitlab.cmi.hro.nl/project_78/backend
   git clone https://gitlab.cmi.hro.nl/project_78/frontend
    ```

5. Set up the backend:

   ```bash
   cd backend
   mv .env.example .env
   ````

   Fill in the `.env` file with the appropriate environment variables

   ```bash
   docker compose up -d postgresdb influxdb mqtt
   ```

   Wait for the containers to start up.
  
   Generate the influxdb token and put it into the `.env` file

   ```bash
    docker exec influxdb influxdb3 create token --admin
   ```

   ```bash
   npm install
   npm run db:migrate
   npm run db:seed:testdata

   docker compose up -d app
   ```

6. Set up the frontend

   We already expect the backend to be running, so we can just start the frontend.

   ```bash
   cd ../frontend
   mv .env.example .env
   ```

    Fill in the `.env` file with the appropriate values
    (make sure the API URL points to your backend server).

   ```bash
   docker compose up -d
   ```

7. Login

    You are now able to login with the default credintials at `http://your-ip:port`

    `test-admin@example.com - test1234`
    `test-dev@example.com - test1234`
    `test-user@example.com - test1234`

    Now your project is running, check out the `How_to_setup_a_device.pdf` to learn how to send data to the project.