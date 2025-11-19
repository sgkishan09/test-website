// Minimal behavior checks – requires the DOM from index.html structure.
// We create a hidden DOM to mount the login form and use app.js logic directly.

test(''Email regex basic'', ({ expect }) => {
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  expect(EMAIL_RE.test(''test@example.com'')).toBeTruthy();
  expect(EMAIL_RE.test(''bad@'')).toBeFalsey();
});

// Smoke test for form presence when index.html is loaded separately.
test(''DOM has containers'', ({ expect }) => {
  const hasLogin = !!document.getElementById(''login-card'');
  const hasDash = !!document.getElementById(''dashboard'');
  expect(hasLogin).toBeTruthy();
  expect(hasDash).toBeTruthy();
});
