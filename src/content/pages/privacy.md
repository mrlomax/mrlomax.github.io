---
title: "Privacy"
description: "What this site measures and how to opt out."
---

This site is run by Matt Lomax. Contact me through [LinkedIn](https://www.linkedin.com/in/lomaxmatthew/).

## What is measured

**Analytics is not switched on yet. Nothing is currently measured.** When it is, this is how it will work.

I use [Umami](https://umami.is/) to count visits so I can see which posts are useful and improve the site. It records the page visited, the referring site, campaign tags in the link, browser, device type and country. It does not use cookies, does not track you across other sites and is not used for advertising or profiling.

I also record one event when a reader reaches the end of a post, and clicks on the subscribe and LinkedIn links.

- **Provider:** Umami Software, Inc. ([privacy policy](https://umami.is/privacy))
- **Purpose:** statistics to improve this site
- **Lawful basis:** legitimate interests, under the analytics exception in the Privacy and Electronic Communications Regulations as amended by the Data (Use and Access) Act 2025
- **Retention:** up to 6 months

## Opt out

<p><button id="analytics-optout" class="underline decoration-dashed underline-offset-4 hover:text-accent">Stop counting my visits</button> <span id="analytics-status"></span></p>

This stores a single setting in your browser so the analytics script never loads. Browsers that send a Global Privacy Control signal are also never counted.

<script>
  (function () {
    const btn = document.getElementById("analytics-optout");
    const status = document.getElementById("analytics-status");
    if (!btn) return;
    const isOut = () => { try { return localStorage.getItem("analytics-optout") === "1"; } catch { return false; } };
    const render = () => {
      btn.textContent = isOut() ? "Start counting my visits again" : "Stop counting my visits";
      status.textContent = isOut() ? "(you are opted out)" : "";
    };
    btn.addEventListener("click", () => {
      try { isOut() ? localStorage.removeItem("analytics-optout") : localStorage.setItem("analytics-optout", "1"); } catch {}
      render();
    });
    render();
  })();
</script>
