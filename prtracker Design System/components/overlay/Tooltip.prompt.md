Wrap any element to add a hover/focus hint — ideal for `IconButton`s and shortcuts.

```jsx
<Tooltip content="Re-run summary" kbd="⌘R"><IconButton label="Refresh"><RefreshIcon/></IconButton></Tooltip>
<Tooltip content="Copy patch" side="left"><IconButton label="Copy"><CopyIcon/></IconButton></Tooltip>
```

`side` positions it; `kbd` appends a mono shortcut.
