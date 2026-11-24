## Authentication and Authorization Overview
### 1. Accounts and Login
- Primary account for the parent/guardian.
- Email ownership verification via an OTP (One-Time Password).
- Linking purchases to the verified email address.
- Changing the email address or transferring purchases to another email is not permitted once the subscription has been activated.
- Multiple-device account use and concurrent-session limits are pending decisions tracked in `need-decisions.md`.

### 2. Authentication Routes

Parent authentication pages use the `(auth)` Next.js route group and a dedicated layout. The group name is not included in public URLs:

- `/signup` creates a parent account.
- `/verify-email` verifies ownership of the email address with an OTP.
- `/login` starts parent sign-in.
- `/forgot-password` is the documented account-recovery entry point.

The current pages are interface previews only. Their submit actions remain disabled until an authentication provider and server-side flows are implemented.

### 3. Authorization and Access Denied

- Public catalog pages do not require authentication.
- A visitor who is not signed in and opens a protected parent route should be redirected to `/login` or `/signup`, preserving the intended destination.
- The server must check authentication and product entitlement before returning protected content or files.
- `/access-denied` is a shared page, outside the parent and admin layouts, for visitors who are not authorized to access a resource. It must not replace sign-in redirects or public product-purchase flows.
- A parent without an entitlement should be returned to the public Product Details and purchase flow.

### 4. Route Groups and Layouts

- `(public)` contains public marketing and catalog pages with the public site layout.
- `(auth)` contains parent authentication pages with their own layout.
- `(parent)` is reserved for authenticated parent experiences with a dedicated layout.
- `(admin)` contains separate admin sign-in and dashboard experiences with an admin-only layout.
- The root layout only defines document metadata, Arabic RTL, and global styles.
