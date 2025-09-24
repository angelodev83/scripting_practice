Dockerfile Exercises: Zero to Hero Exercise 1 – Basic Node.js App

Objective: Learn the minimal Dockerfile structure (FROM, WORKDIR, CMD)

Instructions:

verify index.js is in the root of project

Create a Dockerfile for a Node.js app (index.js) that prints “Hello Docker”.

Use node:20-alpine as base image.

Set working directory to /app.

Copy index.js to container.

Set default command to run the app.

Exercise 2 – Environment Variables & Dependencies

Objective: Add environment variables and install dependencies

Instructions:

verify there is a script called "package.json" with a dependency (e.g., lodash).

Dockerfile should:

Copy package*.json and run npm install.

Copy the rest of the files.

Use ENV to define an environment variable (e.g., GREETING=Hello Docker).

Run index.js that prints the greeting.

#hint : modfy index.js with this line of code:

const greeting = process.env.GREETING || "Hi";

Exercise 3 – Multi-stage Build

Objective: Learn multi-stage builds for smaller images

Instructions:

Create a simple Node.js build with dependencies.

Use a builder stage to install dependencies.

Copy only necessary files to the final stage (slimmer image).

HINT for the script: #define a builder stage #define a final stage

Exercise 4 – Web App with Exposed Port

Objective: Add networking and expose ports

Instructions:

Create a simple Express app on port 3000.

Dockerfile should:

Install dependencies

Copy files

Expose port 3000

Run the app

#HINT: verify there is an index.js with the following code:

const express = require("express"); const app = express(); const PORT = 3000;

app.get("/", (req, res) => res.send("Hello Docker Web!")); app.listen(PORT, () => console.log(Server running on port ${PORT}));

#after creating this file or updating it, create docker file. Rememer to use EXPOSE for port.

Exercise 5 – Advanced: Dockerfile Optimization

Objective: Combine layers, reduce image size, add caching

Instructions:

Create a Node.js app with multiple files and dependencies.

Dockerfile should:

Use multi-stage builds

Copy only required files

Minimize layers

Set environment variables

Expose port

Include a healthcheck

#HINT! you must include:

builder part, final part.

also: EXPOSE HEALTHCHECK --interval=30s