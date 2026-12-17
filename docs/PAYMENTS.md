# Farland payment workflow

## Manual UPI review
The configured UPI handle is dipayan17@fam. The attached QR image has been decoded locally and its payload is upi://pay?pa=dipayan17@fam. This verifies the QR payload only; it does not verify account ownership, settlement, or a successful transfer.

1. Server creates a pending order with an immutable item/price snapshot and unique order reference.
2. Player scans the supplied QR or copies the UPI handle and completes payment in their own UPI app.
3. Player submits the UTR/reference and payment evidence through an authenticated form.
4. Order remains pending. Uploads are private and never treated as settlement proof.
5. An authorized reviewer checks the transaction independently and approves or rejects with a reason.
6. Approval is a single database transaction that records reviewer/audit data and creates one idempotent delivery job.
7. Player is notified in-app. Discord ticket creation is a backend bot action; no bot token is sent to the browser.
8. Delivery worker records attempts and final status. Failed jobs can be retried safely without duplicate rewards.

## Invariants
- Never mark an order paid from client-side JavaScript.
- Never accept a screenshot as authoritative payment confirmation.
- Reject duplicate UTRs and replayed approvals.
- Check order ownership and admin permission on the server.
- Do not deliver until payment is independently verified.
- Record every status transition and reviewer.
