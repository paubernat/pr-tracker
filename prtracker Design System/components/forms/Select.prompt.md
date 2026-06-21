Native dropdown for single choice — sort order, repo/branch filters, status filters.

```jsx
<Select label="Sort by" options={['time','status','repo']} value={sort} onChange={e=>setSort(e.target.value)} />
<Select size="sm" options={[{value:'all',label:'All repos'},{value:'br',label:'buying-recommendation'}]} />
```

For rich/searchable menus use `Dropdown` instead.
