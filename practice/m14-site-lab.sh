#!/usr/bin/env bash
# Builds ~/git-practice/site-lab: a tiny static website in site/ (index.html and style.css) with a README.
# You add a devcontainer (14.3), a Dockerfile and a publish workflow (14.4), and a Pages workflow (14.5).
# Used in Lessons 14.3, 14.4 and 14.5.
. "$(dirname "$0")/lib.sh"

new_practice_repo site-lab

mkdir -p site
cat > site/index.html <<'HTML'
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Site lab</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Site lab</h1>
  <p>A tiny site for the Git and GitHub course.</p>
</body>
</html>
HTML
cat > site/style.css <<'CSS'
body {
  font-family: system-ui, sans-serif;
  max-width: 40rem;
  margin: 2rem auto;
  padding: 0 1rem;
  color: #1b2a41;
}
CSS
cat > package.json <<'JSON'
{
  "name": "site-lab",
  "version": "1.0.0",
  "private": true,
  "description": "A tiny static site for the Module 14 exercises.",
  "scripts": {
    "start": "python3 -m http.server 8000 --directory site"
  }
}
JSON
cat > README.md <<'EOF2'
# site-lab

A tiny static website in the site/ folder. Open site/index.html in a browser to see it.
EOF2
git add -A
git commit -q -m "Start site-lab"

done_msg
