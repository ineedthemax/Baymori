# Releasing the inquiry form

Deploy the exported site and Worker together to baymori-website. Set RESEND_API_KEY as a Worker secret and RESEND_FROM_EMAIL to a verified sender. The existing team inbox receives inquiries and replies go to the prospective client. Keep the rate-limit binding enabled. Build with npm run build, then run npm run verify:static. Roll back both code and assets together if receipt fails.

Before sending paid traffic, submit a clearly marked test from a phone to both forms, including a campaign link with utm_source=test. Confirm the team inbox receives the submission once, the source is present and replying reaches the test sender. A success message means the mail provider accepted the request. Final inbox delivery needs a separate check.

For each real inquiry, record source, qualified status, proposal, sale and contribution after delivery costs. Review spend against qualified leads and closed work. Before selling care, confirm the client's scope, account ownership, recovery coverage, support allowance and handoff in writing.
