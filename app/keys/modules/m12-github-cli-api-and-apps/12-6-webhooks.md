# Key points · 12.6 Webhooks

## What this lesson covers
at: webhooks as messages GitHub sends when something happens
**Webhooks** are messages GitHub sends to your address when events happen. How to set one up, how to **verify** it, how to handle failures, and when to prefer Actions or polling.

## A doorbell
at: Think of a doorbell.
**Polling** is checking the door every few minutes. A **webhook** is the bell: GitHub sends an HTTP `POST`, called a **delivery**, each time a chosen thing happens.

## Events and payloads
at: An **event** is a kind of thing that happens
An **event** (`push`, `pull_request`, `issues`...) has **actions** (`opened`, `closed`). The body is the JSON **payload**. Headers give the event name, a unique delivery ID and the signature.

## Creating a webhook
at: In a repository, open Settings, then Webhooks
Add it in the repository's or organization's Settings, Webhooks area. Set a public HTTPS **payload URL**, JSON as content type, a long random **secret**, and only the events you need.

## Why verify
at: Anyone on the internet can
Anyone can `POST` to a public address. The **secret** lets you tell GitHub from a stranger. GitHub sends `sha256=` plus the HMAC SHA-256 of the payload in `X-Hub-Signature-256`.

## The four steps
at: Keep the **raw body** exactly as it arrived
Use the **raw bytes** before parsing, compute `sha256=` plus the HMAC with your secret, compare in **constant time** (`timingSafeEqual`, same lengths first), and stop on a mismatch. The secret lives in a secret store.

## Answer fast
at: GitHub waits only a short time for an answer
Reply with a 2xx quickly and work in the background. GitHub does not retry failed deliveries by itself.

## Recent deliveries
at: The webhook's settings page lists
**Recent deliveries** show each request and response. A failed one can be **redelivered** with the same delivery ID, so your handler must ignore IDs it has already seen.

## Webhooks, Actions or polling
at: Actions when the reaction belongs next to the code
Use **Actions** when the reaction can run next to the code, a **webhook** when something outside GitHub must react at once, and **polling** when a delay is fine and you cannot run a public endpoint.

## A runbook
at: A small runbook keeps this from living in one head.
Write down the events, where the secret is stored and who rotates it, how signatures are checked and what to do after an outage.

## Why it matters
at: Real time without polling.
Real-time messages without polling, no unverified endpoints, failures handled by redelivery, and often a workflow instead of a server.

## In your repo
at: Read-only. Look first; add nothing before you ask.
List the webhooks, their events and owners. Check the recent deliveries, and whether each endpoint verifies the signature, answers fast and ignores repeats.
