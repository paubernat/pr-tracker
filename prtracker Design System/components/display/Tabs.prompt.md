View switcher for the PR detail panel (Summary / Suggestions / Files changed) or segmented filters.

```jsx
<Tabs value={tab} onChange={setTab} tabs={[
  {value:'summary', label:'Summary'},
  {value:'suggest', label:'Suggestions', count:3},
  {value:'files', label:'Files changed', count:1},
]} />

<Tabs variant="pills" value={f} onChange={setF} tabs={['Open','Merged','All']} />
```

`underline` for primary navigation, `pills` for compact filters. Items take an `icon` and a `count` chip.
