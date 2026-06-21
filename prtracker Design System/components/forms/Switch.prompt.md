Instant on/off setting (applies immediately, unlike a checkbox in a form). Auto-summarize, watch repo, theme.

```jsx
<Switch label="Auto-summarize new PRs" checked={on} onChange={e=>set(e.target.checked)} />
<Switch size="sm" checked={dark} onChange={toggleTheme} />
```
