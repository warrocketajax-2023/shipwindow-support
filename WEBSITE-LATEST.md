# Website status — 20 December 2026

## Progress
- Started from main a79ce5c; the GitHub API confirmed that remote main matches this commit. Direct Git network access was unavailable.
- Reviewed the illustrated Android phone, tablet and TV guide. It contains sample device views and identifies the actual Chromecast settings capture; images link to full-size versions. Added a link to the beta installation page.
- Updated beta.html with the supplied tester group, Play opt-in, download and redemption links, private code request, 90-day complimentary access, AUD $19.99 annual renewal and 14-day testing request. Added a homepage link and corrected the footer. Individual codes are not included.
- Reviewed support and privacy. Support now links to beta installation. Privacy remains explicitly marked as a pre-release draft pending application verification.
- Checked general opt-in, promotion and subscription guidance against Google Play Help: https://support.google.com/googleplay/android-developer/answer/9845334, https://support.google.com/googleplay/answer/15698521 and https://support.google.com/googleplay/answer/7018481. These do not verify ShipWindow's own products or offers.

## Outstanding
- Recheck remote main before integrating any future changes.
- Exercise the supplied group, opt-in, store and redemption flow with invited accounts on phone, tablet and Android TV.
- Verify the supplied offer and its eligibility, first charge date, cancellation and restoration in Play Console and with a real test account before release. The beta page asks testers to confirm the Google Play checkout terms.
- Validate guide text, screen labels and images against the current release on each device; replace illustrative screens with approved actual captures when available. Confirm the existing TV photo/key transfer instructions against the released build.
- Review privacy statements against the actual application, SDKs, data flows, retention and Google Play Data safety declarations before publication; obtain appropriate privacy review.
- Prepare TV phone-pairing onboarding only after its final flow is available: confirm release status and approved screenshots, device/network prerequisites, steps, accessibility, failure recovery, privacy and security wording. Keep drafts out of public navigation and do not publish customer claims before release. Existing photo/key transfer guidance describes a separate current workflow and must be verified independently.
- Browser and mobile visual checks are outstanding: the browser access host was unavailable and computer use was not approved for Chrome. Test the final page at desktop and mobile widths before release.

- Staging the current changes failed: .git/index.lock could not be created because repository metadata is read-only. Commit and push the existing review branch when write access is available; do not merge or deploy.

- Branding audit: removed the unauthorised homepage slogan. The approved tagline is exactly ?See a ship. Know its name.? Retain the existing logo and wordmark; do not add alternate slogans without approval. Reviewed headings and footers across website pages.
