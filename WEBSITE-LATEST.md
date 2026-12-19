# Website status — 20 December 2026

## Progress
- Started from main a79ce5c; the GitHub API confirmed that remote main matches this commit. Direct Git network access was unavailable.
- Reviewed the illustrated Android phone, tablet and TV guide. It contains sample device views and identifies the actual Chromecast settings capture; images link to full-size versions. Added a link to the beta installation page.
- Added beta.html with group membership, separate Play opt-in, installation, private promo-code redemption and support steps. Invitation URLs and codes are intentionally absent.
- Reviewed support and privacy. Support now links to beta installation. Privacy remains explicitly marked as a pre-release draft pending application verification.
- Checked general opt-in, promotion and subscription guidance against Google Play Help: https://support.google.com/googleplay/android-developer/answer/9845334, https://support.google.com/googleplay/answer/15698521 and https://support.google.com/googleplay/answer/7018481. These do not verify ShipWindow's own products or offers.

## Outstanding
- Recheck remote main before integrating any future changes.
- Confirm actual tester group, opt-in and store links and distribute them privately through the invitation. Exercise the complete flow on invited phone, tablet and Android TV accounts.
- Verify ShipWindow subscription products, prices, billing periods, trial eligibility, promo terms, cancellation and restoration with Play Console and a real test account. No specific price or entitlement is asserted here.
- Validate guide text, screen labels and images against the current release on each device; replace illustrative screens with approved actual captures when available. Confirm the existing TV photo/key transfer instructions against the released build.
- Review privacy statements against the actual application, SDKs, data flows, retention and Google Play Data safety declarations before publication; obtain appropriate privacy review.
- Prepare TV phone-pairing onboarding only after its final flow is available: confirm release status and approved screenshots, device/network prerequisites, steps, accessibility, failure recovery, privacy and security wording. Keep drafts out of public navigation and do not publish customer claims before release. Existing photo/key transfer guidance describes a separate current workflow and must be verified independently.
- Perform browser and device visual/accessibility checks. Git staging failed because .git is read-only in this environment; commit once repository metadata is writable.

