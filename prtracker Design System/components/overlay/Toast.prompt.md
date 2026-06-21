Transient feedback after an action — "Review submitted", "Summary re-run", failures. Render `Toast`s inside a `ToastViewport`; you own the stack/auto-dismiss timing.

```jsx
<ToastViewport placement="bottom-right">
  <Toast variant="success" title="Review submitted" message="2 inline suggestions sent to the author." onClose={dismiss} />
  <Toast variant="error" title="Summary failed" message="Claude rate-limited — retry in a moment." action="Retry" onAction={retry} onClose={dismiss} />
</ToastViewport>
```

Variants `info | success | error | warn`. Optional inline `action`.
