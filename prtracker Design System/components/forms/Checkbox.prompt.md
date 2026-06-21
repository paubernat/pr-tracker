Boolean choice in a list or settings form. Supports an indeterminate state for "select all" headers.

```jsx
<Checkbox label="Include closed PRs" checked={v} onChange={e=>set(e.target.checked)} />
<Checkbox label="All files" indeterminate={some} onChange={toggleAll} />
<Checkbox label="Notify on review" description="Email + in-app" />
```
