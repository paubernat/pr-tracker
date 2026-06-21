Multi-line input for review comments, the default suggestion body, and inline replies. Auto-resizes vertically.

```jsx
<Textarea label="Review comment" placeholder="Leave a note for the author…" maxLength={2000} value={text} onChange={e=>set(e.target.value)} />
<Textarea mono placeholder="Suggested change…" />
```

`mono` switches to JetBrains Mono for code. Pass `maxLength` with a controlled `value` to show a live counter.
