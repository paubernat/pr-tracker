Status pill — the PR state is its primary job, but it also covers labels and counts.

```jsx
<Badge variant="open" dot>Open</Badge>
<Badge variant="merged" dot>Merged</Badge>
<Badge variant="draft" dot>Draft</Badge>
<Badge variant="info" icon={<BotIcon/>}>renovate[bot]</Badge>
<Badge variant="neutral" square>+1,204 −38</Badge>
```

Variants map to PR states: `open` (green), `merged` (purple), `closed` (red), `draft` (grey), plus `warn`, `info`, `neutral`. `square` for tag/count style.
