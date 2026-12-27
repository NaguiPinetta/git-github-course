# Lesson 12.6 · Webhooks

**Covers:** webhooks as messages GitHub sends when something happens; events and payloads; creating a webhook (Settings area, URL, content type, secret, events); verifying the `X-Hub-Signature-256` signature with HMAC SHA-256; recent deliveries and redelivery; webhooks compared with Actions and with polling. **Does not cover:** writing a full web service, hosting an endpoint, or tunnelling to your laptop (any web framework's guide covers those), the workflow events that start Actions (Lesson [11.2](../m11-github-actions/11-2-triggers-and-scheduled-workflows.md)), calling the API (Lesson [12.4](12-4-the-github-api-rest-and-graphql.md)), or Apps in general (Lesson [12.5](12-5-github-apps-and-oauth-apps.md)).

## 1 · The idea

Think of a doorbell. You can check the front door every five minutes to see if anyone is there (that is **polling**), or you can fit a bell that rings when someone arrives. A **webhook** is the bell: you give GitHub a web address, and GitHub sends a message to it, an HTTP `POST`, each time a chosen thing happens. The message is called a **delivery**.

**Events and payloads.** An **event** is a kind of thing that happens: `push`, `pull_request`, `issues`, `issue_comment`, `release`, `workflow_run` and many more. Each event has several **actions**: a `pull_request` event can be `opened`, `closed`, `synchronize` (new commits) and so on. The body of the delivery is the **payload**, a JSON document describing what happened, who did it and in which repository. Headers carry the rest:

- `X-GitHub-Event`: the event name, for example `pull_request`.
- `X-GitHub-Delivery`: a unique ID for this delivery.
- `X-Hub-Signature-256`: the **signature**, if you set a secret.
- `Content-Type`: `application/json` is the usual choice.

**Creating one.** In a repository, open Settings, then Webhooks, and add a webhook; organizations have the same area, and a GitHub App has its own webhook address and secret in the App's settings (Lesson [12.5](12-5-github-apps-and-oauth-apps.md)). You choose:

- the **payload URL**: a public HTTPS address of your service;
- the **content type**: JSON;
- a **secret**: a long random string that only GitHub and your service know;
- the **events**: choose the ones you need, not "send me everything".

GitHub sends a first delivery called `ping` to prove the address works.

**Verifying the sender.** Anyone on the internet can `POST` to your public address. The secret lets you tell GitHub from a stranger. GitHub computes an **HMAC** (a keyed fingerprint of the message) of the payload with SHA-256, using your secret as the key, and sends it in `X-Hub-Signature-256` as `sha256=` followed by hex digits. Your service does the same sum and compares:

1. Keep the **raw body** exactly as it arrived: the bytes, before any JSON parsing. Re-formatting the JSON changes the fingerprint.
2. Compute `sha256=` + the HMAC SHA-256 of those bytes with the secret.
3. Compare the two strings with a **constant-time** function, so that the time taken does not leak how many characters matched. In Node that is `crypto.timingSafeEqual`, and it needs two buffers of the same length, so check the lengths first.
4. If they do not match, answer with an error and do nothing else.

The secret lives in your service's secret store, never in code and never in a repository.

**Answer fast, work later.** GitHub waits only a short time for an answer and treats a slow or failing one as a failed delivery. Reply with a success code (a 2xx), then do the real work in the background. GitHub does not retry failed deliveries on its own.

**Recent deliveries and redelivery.** The webhook's settings page lists **recent deliveries**: the request, the response and the status of each. If your service was down, open a failed delivery and choose to redeliver it; an API call does the same. Redelivery sends the same payload and the same `X-GitHub-Delivery` ID, so your service should remember IDs it already handled (be **idempotent**) and ignore the repeat.

**Webhooks, Actions or polling?**

- **Actions** when the reaction belongs next to the code and can run on a GitHub runner: tests, labels, reports. No server to run (Module [11](../m11-github-actions/README.md)).
- **A webhook** when something **outside GitHub** must react at once: a chat bot, a dashboard, a deploy system you run. You operate the endpoint.
- **Polling** with a scheduled script when a delay is fine and you cannot run a public endpoint. Simple, but it spends API requests (Lesson [12.4](12-4-the-github-api-rest-and-graphql.md)).

**A small runbook keeps this from living in one head.** Write down which events, where the secret is stored and who rotates it, how the signature is checked, and what to do after an outage.

## 2 · Why it matters

- **Real time without polling.** The message arrives when the event happens, and costs no requests while nothing happens.
- **An unverified webhook is an open door.** Without the signature check, anyone who finds the address can fake an event.
- **Failures are normal.** Servers restart; redelivery and idempotent handling turn an outage into a delay.
- **Choosing the right tool saves running a server.** Many jobs people build a webhook service for are one workflow file.

## 3 · Try it

Thirty minutes in `~/git-practice/gh-lab`, offline. The secret in the sample is a made-up PRACTICE value, labelled as such, and never to be used anywhere real. Step 6 is optional and only looks.

1. Look at one saved delivery: the payload, the signature header and the practice secret:

```bash
cd ~/git-practice/gh-lab
cat sample/webhook-payload.json
echo
cat sample/webhook-signature.txt
cat sample/practice-secret.txt
```

2. Write the verifier. It reads the payload file as raw bytes, the header from the command line and the secret from the environment:

```bash
cat > verify-webhook.mjs <<'EOF'
import { createHmac, timingSafeEqual } from 'node:crypto';
import { readFileSync } from 'node:fs';

const [file, header] = process.argv.slice(2);
const secret = process.env.WEBHOOK_SECRET;
if (!file || !header || !secret) {
  console.error('Usage: WEBHOOK_SECRET=<secret> node verify-webhook.mjs <payload-file> <signature-header>');
  process.exit(2);
}

const body = readFileSync(file);
const expected = 'sha256=' + createHmac('sha256', secret).update(body).digest('hex');

const a = Buffer.from(header.trim());
const b = Buffer.from(expected);
const ok = a.length === b.length && timingSafeEqual(a, b);

console.log(ok ? 'signature OK' : 'signature does NOT match');
process.exit(ok ? 0 : 1);
EOF
```

3. Verify the real delivery:

```bash
WEBHOOK_SECRET="$(cat sample/practice-secret.txt)" node verify-webhook.mjs sample/webhook-payload.json "$(cat sample/webhook-signature.txt)"
echo "exit $?"
```

4. Change one character of the payload, and try again. Then try the right payload with a wrong secret:

```bash
mkdir -p out
sed 's/"number":47/"number":48/' sample/webhook-payload.json > out/tampered.json
WEBHOOK_SECRET="$(cat sample/practice-secret.txt)" node verify-webhook.mjs out/tampered.json "$(cat sample/webhook-signature.txt)"
echo "exit $?"
WEBHOOK_SECRET="a-different-secret" node verify-webhook.mjs sample/webhook-payload.json "$(cat sample/webhook-signature.txt)"
echo "exit $?"
```

5. Send a header that is too short, which is what a stranger's request might look like, and commit the verifier:

```bash
WEBHOOK_SECRET="$(cat sample/practice-secret.txt)" node verify-webhook.mjs sample/webhook-payload.json "sha256=abc"
echo "exit $?"
git add verify-webhook.mjs
git commit -m "Add the webhook verifier"
```

6. Optional, online. In your sandbox's Settings, open Webhooks and look at the form (do not add one unless you have a test endpoint). Then write a short runbook in `notes/webhook-runbook.md`.

**Check your work:** run `node ~/git-github-course/practice/check.mjs 12.6`. It runs your `verify-webhook.mjs` on the sample files: it must accept the real signature and reject a changed payload, a wrong secret and a short header without crashing. It also looks for `createHmac` and `timingSafeEqual`, that the secret comes from the environment, and that no file holds a token. The Check it card after the runbook paragraph is a short writing task.

**What you should see:** (1) A one-line JSON payload with `"action":"opened"` and `"number":47`, then a line `sha256=` followed by 64 hex digits, then the practice secret. (2) No output. (3) `signature OK` and `exit 0`. (4) `signature does NOT match` and `exit 1`, twice. (5) `signature does NOT match` and `exit 1` with no error text from Node, then a line such as `[main a1b2c3d] Add the webhook verifier`; your code differs.

## 4 · In your repo

Read-only. Look first; add nothing before you ask.

- In the repository's and the organization's Settings, which webhooks exist, with which events and which URLs? Who created each, and is it still used?
- Open the recent deliveries of one: do they succeed? Do any show repeated failures?
- For each endpoint your team runs: does it check the signature, answer fast and ignore repeats? Where is its secret stored, and who can rotate it?

Questions to bring to the team:

- Which jobs now done by a webhook service could be a workflow instead?
- Who owns each webhook secret, and how do we replace one without losing deliveries?

## 5 · Check yourself

1. What does GitHub send in `X-Hub-Signature-256`? **`sha256=` followed by the hex HMAC SHA-256 of the raw payload, computed with your webhook secret.**
2. Why use `timingSafeEqual` and not `===`? **A constant-time compare does not leak, through its timing, how much of the signature matched.**
3. Why must you verify the raw body, not the parsed JSON? **Re-formatting the JSON changes the bytes, so the fingerprint would not match.**
4. A delivery failed during an outage. What can you do? **Open it in recent deliveries and redeliver it (or use the API); the handler should ignore a delivery ID it has seen.**
5. When is an Actions workflow better than a webhook? **When the reaction belongs next to the code and can run on a GitHub runner, with no server to operate.**

## 6 · Playbook note

In section 12 of your team Git playbook, write one line: which webhooks exist, who owns each secret, and how are signatures checked and failed deliveries handled? Mark it decided, guess (?) or open, and note who to ask if it is open.

<details>

<summary>Sources and further reading</summary>

- GitHub Docs: "Webhooks" (events and payloads, "Validating webhook deliveries", "Handling failed webhook deliveries", "Redelivering webhooks").
- Node.js documentation: `crypto.createHmac` and `crypto.timingSafeEqual`.
- RFC 2104, "HMAC: Keyed-Hashing for Message Authentication".
- roadmap.sh, "Git and GitHub": the topic name "Webhooks" (used as a topic list only).

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

Think of a doorbell. You can walk to the front door every five minutes to see if anyone is there. That's polling. Or you can fit a bell that rings when someone arrives.

A webhook is the bell. You give GitHub a web address. Each time a chosen thing happens, GitHub sends a message to it. An HTTP post, with a JSON body.

[ pause ]

Each kind of thing is an event: push, pull request, issues, release. Each event has actions: opened, closed, synchronize. The body is the payload. Headers say which event it is, give the delivery a unique ID, and carry the signature.

You create the webhook in the repository or organization settings. You choose a public HTTPS address, JSON as the content type, a long random secret, and only the events you need.

[ pause ]

Now the important part. Anyone on the internet can post to your address. The secret lets you tell GitHub from a stranger.

GitHub computes an HMAC of the payload, using SHA-256 and your secret, and sends it in the X-Hub-Signature-256 header, as sha256 equals, then hex digits.

Your service does the same sum, on the raw body, the bytes exactly as they arrived, before any JSON parsing. Then it compares the two with a constant-time function. In Node, that's timing safe equal. Check the lengths first, because it throws if they differ. If they don't match, stop.

[ pause ]

Answer fast, with a two hundred, and do the work in the background. GitHub doesn't retry failed deliveries by itself. In recent deliveries, you can see each request and response, and redeliver. A redelivery has the same delivery ID, so remember the IDs you've handled.

Webhooks, Actions or polling? If the reaction can run next to the code, use a workflow. If something outside GitHub must react at once, use a webhook. If a delay is fine, poll with a schedule.

[ pause ]

Try it on a saved delivery. Write the verifier, accept the real signature, and watch it reject a changed payload and a wrong secret.

</details>
