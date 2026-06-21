Exclusive choice. Use `RadioGroup` for the managed set; `Radio` alone for custom layouts.

```jsx
<RadioGroup name="merge" value={m} onChange={setM} options={[
  {value:'merge', label:'Create a merge commit'},
  {value:'squash', label:'Squash and merge'},
  {value:'rebase', label:'Rebase and merge'},
]} />
```

`row` lays them horizontally. Each option may carry a `description`.
