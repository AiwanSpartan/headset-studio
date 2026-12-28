# Headset compatibility reports

The app works without a server. The **Compatibility** button on Home and Device shows exactly what a summary contains.
Users can copy the JSON and decide whether to post it in a public GitHub issue. **Report my device** is a separate,
more detailed manual workflow. Neither the issue text nor the technical log goes to this collector.

## Read the results

Use Node 24 from the project root. The collector uses Node's built-in SQLite module. The default database is
`compatibility.sqlite` in the working directory. Use `COMPAT_DB` to point all commands at the same private file.

- Run `npm run --silent compatibility:summary` to print the counters as JSON.
- For manual reports, put only the reviewed JSON summaries into a temporary file, one per line. In PowerShell run
  `Get-Content summaries.jsonl | node collector/server.mjs --import`. Import each once and remove the source file afterwards.
  Keep a separate database for manual reports if you want to compare the sources.
- Group by model, version, link and match type. Compare `result.reply` with `result.timeout`, `result.no-reply`
  and `result.dropped` to choose connection problems to investigate. `result.no-data` means the driver recorded
  capability checks without any other decoded fields. Check `unread.*` for explicitly failed reads.
- A `feature.*` count means the driver parsed a field in that group. A missing count can also mean the driver never
  asked. Check `eqBands.*` against the model's EQ layout. `firmwareMajor.*` and `protocol.*` describe the range of
  software and Sony protocols seen. The collector counts each metric separately, so it cannot reconstruct a full session.
- `recognized` means a model pattern matched. `selected` includes manual choices, USB and fallback guesses.
  `family` covers generic drivers. Treat these groups separately. Reports can repeat across launches and the public
  endpoint can receive fabricated reports. Counts measure submitted observations. They cannot establish unique
  user numbers, a reliable failure rate or that a command changed a setting. Verify on hardware before upgrading a support level.

## Enable optional automatic sharing

1. Deploy the collector separately from the desktop app. On the host, use a checkout of this release with Node 24.
   Run `npm run compatibility:serve` under a restricted service account with a persistent, private `COMPAT_DB` path.
   It listens on `127.0.0.1:8787` by default. Override the port with `PORT`. No client credentials are needed.
   The server accepts the package version by default. For overlapping releases, set `COMPAT_VERSIONS` to an explicit
   comma-separated list such as `0.4.3,0.4.4`, and deploy the matching catalogue before shipping new models.
2. Put an HTTPS reverse proxy you control in front of the service. Forward only `POST /v1/compatibility`.
   Disable access logs, IP forwarding, request body capture, analytics and tracing for this route, including at the hosting
   provider. Limit requests to 1 KiB and configure rate limiting at the proxy. The service has a global limit of 300
   requests per minute. Keep SQLite and all exports outside the web root. No endpoint serves the results.
3. Check that the host meets the [privacy policy](../PRIVACY.md). The receiver validates every field and increments
   counters immediately. It never writes raw payloads or addresses. It prunes months older than the current and previous
   two UTC months on startup and hourly. Apply the same retention to backups, exports and retired servers.
4. Set `HEADSET_COMPATIBILITY_ORIGIN` to your public HTTPS origin before building. Use no path, trailing slash,
   query, port, credentials or token. In PowerShell, replacing the example domain with the real one, run

   ```powershell
   $env:HEADSET_COMPATIBILITY_ORIGIN = "https://reports.example.org"
   npm run store
   ```

   For GitHub releases set the repository Actions variable of the same name. The origin and model allow-list are
   embedded in the build. An unset origin produces a manual-only build. Changing the server requires a new build.
   Check the address in the app, publish the current policy and review the Store disclosures before release.
5. Test with `npm test`. The suite sends synthetic data to a loopback receiver. To verify the deployed receiver,
   opt in on a test PC and connect a real headset. Check **Compatibility → Refresh** after 20 seconds and read the
   counters on the server. Turn sharing off again and check that another connection generates no report.

## Implementation limits

The app reads the session's existing confirmed fields. It performs no extra device probes. An opted-in connection
produces one sample after 20 seconds, or an earlier failure category. Demos, cancelled selections and short voluntary
disconnects are skipped. The app attempts each combination of model, link and result once per launch, up to 24.
It drops failed uploads without saving or retrying them. A request times out after eight seconds. Only an HTTP 204
counts as delivery. Redirects are rejected. The recipient and schema version are bound to local consent.

The schema is in [app/compatibility.cjs](../app/compatibility.cjs). Keep new fields bounded, update the panel,
native confirmation, tests and policy, and increment the schema version before changing what the app sends.
