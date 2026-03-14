const fs = require("fs/promises");
const path = require("path");

const DEFAULT_CONTENT_PATH = "data/portfolio-content.json";
const DEFAULT_COMMIT_MESSAGE = "Update portfolio content from admin dashboard";

function getRepoConfig() {
  return {
    token: process.env.GITHUB_TOKEN || "",
    owner: process.env.GITHUB_REPO_OWNER || "",
    repo: process.env.GITHUB_REPO_NAME || "",
    branch: process.env.GITHUB_REPO_BRANCH || "main",
    contentPath: process.env.GITHUB_CONTENT_PATH || DEFAULT_CONTENT_PATH,
    adminSecret: process.env.PORTFOLIO_ADMIN_SECRET || ""
  };
}

function hasGitHubConfig(config) {
  return Boolean(config.token && config.owner && config.repo);
}

function createGitHubUrl(config) {
  const encodedPath = config.contentPath.split("/").map(encodeURIComponent).join("/");
  return "https://api.github.com/repos/" + config.owner + "/" + config.repo + "/contents/" + encodedPath;
}

function createHeaders(config) {
  return {
    "Accept": "application/vnd.github+json",
    "Authorization": "Bearer " + config.token,
    "User-Agent": "ag-portfolio-vercel-admin"
  };
}

function decodeGitHubContent(content) {
  return Buffer.from(String(content || "").replace(/\n/g, ""), "base64").toString("utf8");
}

async function readRequestBody(req) {
  if (req.body && typeof req.body === "object") {
    return req.body;
  }

  if (typeof req.body === "string" && req.body.length) {
    return JSON.parse(req.body);
  }

  const chunks = [];
  for await (const chunk of req) {
    chunks.push(chunk);
  }

  const raw = Buffer.concat(chunks).toString("utf8");
  return raw ? JSON.parse(raw) : {};
}

async function readLocalContent(config) {
  const filePath = path.join(process.cwd(), config.contentPath || DEFAULT_CONTENT_PATH);
  const raw = await fs.readFile(filePath, "utf8");
  return JSON.parse(raw);
}

async function fetchGitHubContent(config) {
  const response = await fetch(createGitHubUrl(config) + "?ref=" + encodeURIComponent(config.branch), {
    headers: createHeaders(config),
    method: "GET"
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error("GitHub read failed: " + response.status + " " + text);
  }

  const payload = await response.json();
  return {
    sha: payload.sha,
    content: JSON.parse(decodeGitHubContent(payload.content))
  };
}

async function saveGitHubContent(config, content, commitMessage) {
  const existing = await fetchGitHubContent(config);
  const serialized = JSON.stringify(content, null, 2) + "\n";
  const response = await fetch(createGitHubUrl(config), {
    method: "PUT",
    headers: {
      ...createHeaders(config),
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      message: commitMessage || DEFAULT_COMMIT_MESSAGE,
      content: Buffer.from(serialized, "utf8").toString("base64"),
      sha: existing.sha,
      branch: config.branch
    })
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error("GitHub write failed: " + response.status + " " + text);
  }

  return response.json();
}

function sendJson(res, statusCode, payload) {
  res.statusCode = statusCode;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store, max-age=0");
  res.end(JSON.stringify(payload));
}

module.exports = async (req, res) => {
  const config = getRepoConfig();

  if (req.method === "GET") {
    try {
      const source = hasGitHubConfig(config) ? "github" : "local";
      const content = hasGitHubConfig(config)
        ? (await fetchGitHubContent(config)).content
        : await readLocalContent(config);
      return sendJson(res, 200, { content, source });
    } catch (error) {
      console.error(error);
      return sendJson(res, 500, { error: "Unable to load portfolio content." });
    }
  }

  if (req.method === "POST") {
    if (!config.adminSecret) {
      return sendJson(res, 500, { error: "PORTFOLIO_ADMIN_SECRET is not configured." });
    }

    const suppliedSecret = req.headers["x-admin-secret"] || req.headers["authorization"]?.replace(/^Bearer\s+/i, "") || "";
    if (suppliedSecret !== config.adminSecret) {
      return sendJson(res, 401, { error: "Unauthorized." });
    }

    if (!hasGitHubConfig(config)) {
      return sendJson(res, 500, { error: "GitHub repository settings are incomplete." });
    }

    try {
      const body = await readRequestBody(req);
      if (!body || typeof body !== "object" || !body.content) {
        return sendJson(res, 400, { error: "Request must include a content object." });
      }

      const result = await saveGitHubContent(config, body.content, body.commitMessage);
      return sendJson(res, 200, {
        ok: true,
        commitSha: result.commit && result.commit.sha ? result.commit.sha : null,
        message: "Portfolio content committed to GitHub."
      });
    } catch (error) {
      console.error(error);
      return sendJson(res, 500, { error: error.message || "Unable to save portfolio content." });
    }
  }

  sendJson(res, 405, { error: "Method not allowed." });
};