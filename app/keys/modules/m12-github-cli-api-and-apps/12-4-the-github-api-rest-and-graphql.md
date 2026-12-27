# Key points · 12.4 The GitHub API: REST and GraphQL

## What this lesson covers
at: what the GitHub API is
The **GitHub API** has two forms, **REST** and **GraphQL**. This lesson covers how each works, how to page and respect limits, how to choose, and how to call both with `gh api`.

## Two desks in one library
at: Think of a library with two ways to ask for books.
**REST** is the catalogue desk: one thing by its exact name. **GraphQL** is the research desk: you list the exact fields you want and get one parcel. The website and `gh` use the same library.

## REST resources and verbs
at: The REST API has a
Each kind of thing has a **path** under `api.github.com`. The verb says what to do: `GET` reads, `POST` creates, `PATCH` changes part, `PUT` sets, `DELETE` removes.

## Headers and status codes
at: The answer is JSON.
The answer is JSON. The token goes in the `Authorization` header. Status codes say how it went: 200, 201, 401 (no valid token), 403 (not allowed or a limit), 404, 422.

## Pages
at: Lists come in pages.
Lists come in pages (`per_page`, `page`). The **`Link`** header names the next page; keep following `rel="next"` until it is gone.

## Rate limits
at: GitHub limits how much one token may ask for
There is a main limit per hour and **secondary limits** against bursts. Headers `x-ratelimit-remaining` and `-reset` show where you stand. Over the limit: wait for the reset, never retry in a tight loop.

## Conditional requests
at: The answer to a
Send the **ETag** back as `If-None-Match`. If nothing changed you get `304 Not Modified` with no body, which is cheap. Use it when polling.

## GraphQL
at: that describes the data you want
GraphQL has **one address**, `POST /graphql`. You send a **query** that describes the data you want.

## Shape of the answer
at: The answer has the same shape as the question
The answer mirrors the question. **Variables** keep values out of the text. A **mutation** changes data. Paging uses a **cursor** (`endCursor`), and every object has a global **node ID**.

## Choosing
at: REST is the better start when you need one thing
**REST** for one thing, a simple action or easy caching. **GraphQL** for related data in one trip or a field REST lacks. Some features came to one API first, so check the docs. You may mix them.

## gh api
at: handles the token, the headers and the paging
`gh api` adds the token, headers and paging. `{owner}` and `{repo}` fill from the current repository.

## Fields and methods
at: are filled from the current repository
`-f` sends text, `-F` a typed value or `@file`. Adding a field turns `GET` into `POST`. For GraphQL paging use `$endCursor: String` and `pageInfo`.

## Why it matters
at: The API is the real interface.
The API is the **real interface**. Pages and limits decide whether a script is correct, good choices save requests, and `gh api` keeps the token off your command line.

## In your repo
at: Read-only, and only if you are signed in:
Check the rate limit and one repository with `gh api`. Look for scripts that read only page 1 or retry in a loop.
