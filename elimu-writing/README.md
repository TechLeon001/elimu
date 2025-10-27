# Elimu Writing

Elimu Writing is an academic writing services platform that connects skilled writers with clients seeking high-quality writing assistance. This project is built using the MERN stack (MongoDB, Express, React, Node.js) and includes separate dashboards for both admin and clients, integrated payment systems, and various core functionalities.

## Features

- **Admin Dashboard**: Manage users, view analytics, and oversee order management.
- **Client Dashboard**: Access services, place orders, and view order history.
- **Authentication**: Secure login and registration for both clients and admins.
- **Payment Integration**: Seamless payment processing for orders.
- **Responsive Design**: User-friendly interface that works on various devices.

## Project Structure

```
elimu-writing
├── client                # Client-side application
│   ├── src               # Source files for React application
│   ├── public            # Public assets
│   └── package.json      # Client dependencies and scripts
├── server                # Server-side application
│   ├── src               # Source files for Node.js application
│   └── package.json      # Server dependencies and scripts
├── .env.example          # Environment variable template
├── .gitignore            # Git ignore file
├── docker-compose.yml    # Docker configuration
└── README.md             # Project documentation
```

## Getting Started

### Prerequisites

- Node.js
- MongoDB
- Docker (optional)

### Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   cd elimu-writing
   ```

2. Install server dependencies:
   ```
   cd server
   npm install
   ```

3. Install client dependencies:
   ```
   cd client
   npm install
   ```

4. Set up environment variables:
   - Copy `.env.example` to `.env` and fill in the required values.

5. Run the application:
   - For development:
     ```
     cd server
     npm run dev
     ```
     ```
     cd client
     npm start
     ```

### Usage

- Access the client dashboard at `http://localhost:3000/client`
- Access the admin dashboard at `http://localhost:3000/admin`

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License

This project is licensed under the MIT License. See the LICENSE file for details.