# Manual payment review API

Authenticated players create an order using POST /api/orders. Checkout is blocked unless the email is verified and a Minecraft UUID is linked. The server recalculates prices from active database products; it never trusts client-supplied prices.

The player submits a UPI UTR to POST /api/orders/{orderId}/payment. The UTR has a database unique constraint. This moves the order into PAYMENT_REVIEW and sends an in-app notification.

An ADMIN or OWNER can POST an approve/reject decision to /api/admin/orders/{orderId}/review. Approval is a database transaction: the payment becomes VERIFIED, the order becomes PAID, one unique delivery job is queued, a notification is created, and an audit log is recorded. Rejection also records reviewer identity and notifies the player.

An administrator must independently confirm settlement in the receiving bank/UPI account before approval. Never approve based only on a screenshot or player statement. Protect admin accounts with MFA and strong operational controls before enabling this endpoint in production.
