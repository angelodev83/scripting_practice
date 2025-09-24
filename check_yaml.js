const fs = require("fs");
const path = require("path");
const YAML = require("yaml");

// List of exercises
const exercises = [
  {
    file: "exercise.yaml",
    validate: (data) => {
      if (!data.users || !Array.isArray(data.users)) {
        throw new Error("'users' key must be an array.");
      }
    },
    format: (data) => {
      return data.users
        .map((u) => `User: ${u.name}, Role: ${u.role}`)
        .join("\n");
    },
  },
  {
    file: "docker-compose.yaml",
    validate: (data) => {
      if (!data.services || typeof data.services !== "object") {
        throw new Error("'services' key must exist and be a mapping.");
      }
    },
    format: (data) => {
      return Object.entries(data.services)
        .map(([name, svc]) => `Service: ${name}, Image: ${svc.image}`)
        .join("\n");
    },
  },
  {
    file: "github-actions.yaml",
    validate: (data) => {
      if (!data.jobs || typeof data.jobs !== "object") {
        throw new Error("'jobs' key must exist in GitHub Actions workflow.");
      }
    },
    format: (data) => {
      return Object.keys(data.jobs)
        .map((job) => `Job: ${job}, Steps: ${data.jobs[job].steps.length}`)
        .join("\n");
    },
  },
  {
    file: "Dockerfile",
    validate: () => {}, // Dockerfile checked in format
    format: () => {
      const dockerFilePath = path.join(__dirname, "Dockerfile");
      try {
        const lines = fs
          .readFileSync(dockerFilePath, "utf8")
          .split("\n")
          .map((l) => l.trim());

        const errors = [];

        const fromLine = lines.find((l) => l.toUpperCase().startsWith("FROM"));
        const workdirLine = lines.find((l) =>
          l.toUpperCase().startsWith("WORKDIR")
        );
        const cmdLine = lines.find((l) => l.toUpperCase().startsWith("CMD"));

        // Check existence
        if (!fromLine) errors.push("Missing FROM instruction");
        if (!workdirLine) errors.push("Missing WORKDIR instruction");
        if (!cmdLine) errors.push("Missing CMD instruction");

        // Check arguments
        if (fromLine && !/^FROM\s+\S+/i.test(fromLine))
          errors.push("FROM must specify a valid image");
        if (workdirLine && !/^WORKDIR\s+\S+/i.test(workdirLine))
          errors.push("WORKDIR must specify a path");
        if (cmdLine && !/^CMD\s+(\[.*\]|["'].*["'])/.test(cmdLine))
          errors.push("CMD must specify a command in [] or quotes");

        // Check order
        const fromIndex = lines.indexOf(fromLine);
        const workdirIndex = lines.indexOf(workdirLine);
        const cmdIndex = lines.indexOf(cmdLine);

        if (fromIndex > workdirIndex)
          errors.push("FROM should come before WORKDIR");
        if (workdirIndex > cmdIndex)
          errors.push("WORKDIR should come before CMD");

        if (errors.length > 0) {
          return `❌ Dockerfile errors:\n- ${errors.join("\n- ")}`;
        }

        return "✅ Dockerfile structure looks good!";
      } catch (err) {
        return `❌ Dockerfile could not be read: ${err.message}`;
      }
    },
  },
];

// Function to check YAML
function checkYAML(file, validateFn, formatFn) {
  try {
    const filePath = path.join(__dirname, file);

    // If it's a Dockerfile, just run formatFn
    if (file === "Dockerfile") {
      return formatFn();
    }

    const fileContent = fs.readFileSync(filePath, "utf8");
    const data = YAML.parse(fileContent);

    // Run validation
    validateFn(data);

    // Return formatted output
    return `✅ YAML valid for ${file}\n${formatFn(data)}\n`;
  } catch (err) {
    return `❌ Error in ${file}: ${err.message}\n`;
  }
}

// Run all exercises and write a single report
let report = "=== Student YAML & Dockerfile Report ===\n\n";

exercises.forEach((ex) => {
  report += checkYAML(ex.file, ex.validate, ex.format) + "\n";
});

fs.writeFileSync("student_report.txt", report);
console.log("✅ student_report.txt generated!");
console.log(report);
