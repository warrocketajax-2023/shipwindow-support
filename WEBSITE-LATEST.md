# Website status — 20 December 2026

## Progress
- Started from main a79ce5c; the GitHub API confirmed that remote main matches this commit. Direct Git network access was unavailable.
- Reviewed the illustrated Android phone, tablet and TV guide. It contains sample device views and identifies the actual Chromecast settings capture; images link to full-size versions. Added a link to the beta installation page.
- Updated beta.html with the supplied tester group, Play opt-in, download and redemption links, private code request and 14-day testing request. Specific pricing, plans and promotional terms have been removed at Gareth's direction; Google Play is authoritative. Added a homepage link and corrected the footer. Individual codes are not included.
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

- Earlier local staging was blocked; Gareth pushed the website changes and the subsequent pricing correction is committed on the review branch. No merge or deployment. Pull the updated review branch before further edits.

- Branding audit: removed the unauthorised homepage slogan. The approved tagline is exactly "See a ship. Know its name." Retain the existing logo and wordmark; do not add alternate slogans without approval. Reviewed headings and footers across website pages.

- **Standing rule (Gareth, 20 December 2026):** No pricing, plan details, trial lengths or promotional commercial terms on public website pages, including beta.html. Google Play is the authoritative source. Generic redemption and account-management guidance remains permitted. See AGENTS.md. Redemption is now included before opening ShipWindow in the beta flow.


## 29 December 2026 - Quick Tips review
- Added a compact Quick Tips section to beta.html after installation and before subscription/feedback information, with a jump link and links to the existing illustrated guide.
- Tips cover viewing boundaries, automatic AIS, vessel filtering and rotation, details, personal photos/backgrounds, and supported photo/settings transfer. No new commercial terms, app release claims or installation links were introduced.
- Review branch only; no merge or deployment. Verify the exact current Android beta build controls and mobile/desktop rendering before publishing, particularly the newer bulk photo-transfer workflow.

## 29 December 2026 - FAQ and photo-transfer detail
- Replaced Quick Tips cards with tester-style, expandable questions. The photo answer identifies Wikimedia Commons and mentions Gareth's discussions with paid providers without promises or dates.
- Expanded the existing guide with Android personal-photo steps, My Photos collection-transfer steps, and individual iPhone-to-Google-TV photo upload. Verified labels against BR009 Android source and BR008 cross-device UAT; captured the actual BR009 Pixel Tablet emulator My Photos screen (no pairing code or personal photographs).
- BR008's closed beta release includes collection transfer; BR009 approval was not verified. No installation links, pricing, app code, or production settings changed. Review branch only; no merge or deployment. Browser rendering and final tester validation still outstanding.

## 29 December 2026 - Publication approval
- Gareth reviewed the rendered local preview and explicitly approved publication. Promoted the reviewed FAQ, guide and tablet capture at `21c608d` to main. No app code or commercial terms changed.
- GitHub Pages deployment was pending at the first public-page inspection; verify the live Quick Tips and linked guide after the build completes.
