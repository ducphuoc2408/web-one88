One88-like UI — prototype (UI-only)

This folder contains a minimal static prototype that mimics the visual layout of https://one88.info/ for design and iteration purposes.

Files created:
- index.html — main page
- assets/css/styles.css — styling (responsive)
- assets/js/script.js — small interaction script (mobile nav)
 - login.html — login page (client-side validation demo)
 - register.html — registration page (client-side validation demo)

How to preview locally (PowerShell):

# Using Python 3 (built-in web server)
python -m http.server 8000 ; Start-Process "http://localhost:8000"

Open the URL http://localhost:8000 in your browser.

Next steps you might want:
- Provide a real logo and images in assets/images/
- Replace placeholder texts with your content
- Add server-side integration or authentication
- Add analytics or localization

Notes about the auth pages
Notes about the auth pages
- The auth forms now include a simple local-storage based account system for demo purposes.
- Registration saves a user record (fullname, identity, SHA-256 password hash) to `localStorage` under the key `one88_users`.
- Login verifies the entered identity and password against stored users. Only correct credentials create a session.
- Session is stored in `localStorage` under `one88_session` and the header will show the logged-in user and a Logout button.

Security reminder: this is a demonstration only. Storing auth data in localStorage is NOT secure for production. To go live, implement server-side account storage, proper password hashing, TLS, CSRF protections and secure session management.

Tell me which of these to do next or provide brand assets (logo, preferred colors, text) and I'll continue.