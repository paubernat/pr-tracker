Action trigger — use for any clickable command; reach for `primary` once per view for the main action (e.g. "Submit review").

```jsx
<Button variant="primary" iconLeft={<CheckIcon/>}>Approve & comment</Button>
<Button variant="secondary">Re-run summary</Button>
<Button variant="ghost" size="sm">Dismiss</Button>
<Button variant="danger">Close PR</Button>
```

Variants: `primary` (accent fill), `secondary` (bordered, default), `ghost` (transparent), `subtle` (soft accent tint), `danger` (destructive). Sizes `sm | md | lg`. Pass `loading` for an inline spinner, `block` to fill width, `iconLeft`/`iconRight` for icons (16px, inherit color).
