Compact square button for a single icon — toolbars, PR row actions, panel headers, close buttons.

```jsx
<IconButton label="Refresh" onClick={refresh}><RefreshIcon/></IconButton>
<IconButton label="Filter" variant="outline" active={open}><FilterIcon/></IconButton>
```

`label` is required (tooltip + a11y). Variants `ghost | outline | solid`; sizes `sm | md | lg`; `active` for toggle/selected state.
