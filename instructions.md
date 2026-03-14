# GitHub Storage Setup

This portfolio now uses GitHub as the content store and a Vercel serverless function to read and update the content file.

## How it works

The published portfolio content lives in [data/portfolio-content.json](data/portfolio-content.json).

The public pages fetch content through [api/portfolio-content.js](api/portfolio-content.js), which reads the latest JSON from GitHub.

The admin page at [admin.html](admin.html) sends updates to the same API route. The API route commits the updated JSON file back into your GitHub repository.

## What you need in GitHub

1. A GitHub personal access token.
2. The token must be able to read and write repository contents.

If you use a classic token:

1. Enable `repo` for a private repo.
2. Enable `public_repo` for a public repo.

If you use a fine-grained token:

1. Give it access to this repository only.
2. Set `Contents` to `Read and write`.

## What you need in Vercel

Add these environment variables in the Vercel project settings.

1. `GITHUB_TOKEN`
2. `GITHUB_REPO_OWNER`
3. `GITHUB_REPO_NAME`
4. `GITHUB_REPO_BRANCH`
5. `GITHUB_CONTENT_PATH`
6. `PORTFOLIO_ADMIN_SECRET`

Recommended values for this project:

1. `GITHUB_REPO_OWNER=Thatoe98`
2. `GITHUB_REPO_NAME=AG_portfolio_version_2`
3. `GITHUB_REPO_BRANCH=main`
4. `GITHUB_CONTENT_PATH=data/portfolio-content.json`
5. `PORTFOLIO_ADMIN_SECRET=079135AG`

If your default branch is not `main`, set `GITHUB_REPO_BRANCH` to the correct branch.

## Deploy steps

1. Push this project to GitHub.
2. Import the repository into Vercel.
3. Add the environment variables above.
4. Redeploy the project.

## How to use the admin page

1. Open `/admin.html` on the deployed site.
2. Enter the admin secret you set in Vercel.
3. Edit the portfolio content.
4. Click `Publish to GitHub`.

After a successful save, the JSON file in the repo is updated by commit.

## Notes about images

There are two supported image approaches.

1. Use existing image paths like `assets/img/my-profile-img.jpg`.
2. Upload an image in the admin page.

Admin uploads are stored as data URLs inside the JSON file. That makes them easy to publish without a database, but the JSON file can grow quickly if images are large.

Keep admin-uploaded images small, ideally under 1 MB each.

## Local development behavior

If the GitHub environment variables are not configured, the GET API route falls back to [data/portfolio-content.json](data/portfolio-content.json).

POST saving will not work locally until the GitHub and admin secret environment variables are configured.

## Security note

Do not expose `GITHUB_TOKEN` in frontend code.

Only [api/portfolio-content.js](api/portfolio-content.js) should use the token.

The admin secret is only used to authorize the save request to the serverless function.