Exercise 1 – Simple Node.js CI

Objective: Learn a basic workflow that runs tests on Node.js

in this exercise we will focus on writing code, we can check syntax running: code check_yaml.js

If you want you can run the workflows in your environment.

Instructions:

Starter files:

Create a package.json with a test script:

{ "scripts": { "test": "echo "Running tests..." && exit 0" } }

Now write yaml script file in github-actions.yaml

it must contain name, trigger, jobs steps (include action) if using node specify node version. run steps using npm.

to create real workflow : Create .github/workflows/github-actions.yaml.

Exercise 2 – Lint & Test Workflow

Objective: Add linting and multiple steps

Instructions:

Extend Exercise 1.

Add lint step using ESLint before tests.

Ensure workflow fails if linting fails.

Starter files:

edit or create a package.json:

{ "scripts": { "lint": "echo "Linting..." && exit 0", "test": "echo "Running tests..." && exit 0" } }

now write github-actions.yaml

using:

name, triggers, jobs, build, runs-on (operative system), steps (use action, name if step, if node js node version, run: (type commands the flow will run))

Exercise 3 – Advanced: Multi-job Workflow with Deployment

Objective: Learn multiple jobs, dependencies, and deployment

Instructions:

Create a workflow triggered on push to main.

this is the starting structure:

Jobs:

build: runs-on: ( Operative system) steps: - uses: actions(checkout@v3)

lint: (Run linter.)

deploy: Runs only if build and lint succeed.

Use job dependencies with needs.

Deployment can be a dummy command (echo "Deploying...").

now write a github-actions.yaml!