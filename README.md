# Hello World Web App

## Description
This is a simple Node.js/Express web application that serves a "Hello, World!" page.

## Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/helloworld-app.git
   cd helloworld-app
   ```
2. Install dependencies:
   ```bash
   npm install
   ```

## Running the App
Start the server:
```bash
npm start
```
Open your browser and navigate to `http://localhost:3000` to see the app.

## Testing
Run the tests:
```bash
npm test
```

## Docker
To build and run the Docker container:
```bash
docker build -t helloworld-app .
docker run -p 3000:3000 helloworld-app
```