Click-to-open menu — PR row "…" actions, sort/filter menus, account menu. Handles outside-click and Esc.

```jsx
<Dropdown align="right" trigger={<IconButton label="Actions"><MoreIcon/></IconButton>} items={[
  {type:'label', label:'PR actions'},
  {label:'Re-run summary', icon:<RefreshIcon/>, shortcut:'⌘R', onSelect:rerun},
  {label:'Open on GitHub', icon:<ExternalIcon/>, onSelect:open},
  {type:'separator'},
  {label:'Close PR', icon:<TrashIcon/>, danger:true, onSelect:closePr},
]} />
```

Item types: normal, `separator`, `label`. Add `checked` for toggle/selection menus.
