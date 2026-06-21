The core surface — PR summary cards, settings sections, suggestion panels. Composes a header/title, body, and footer action row.

```jsx
<Card title="lookiero/buying-recommendation#59" actions={<IconButton label="Open"><ExternalIcon/></IconButton>}
      footer={<><Button variant="primary">Submit review</Button><Button variant="ghost">Dismiss</Button></>}>
  <p>Updates google-auth from 2.47.0 to 2.53.0…</p>
</Card>

<Card variant="raised" interactive onClick={open}>…</Card>
```

Variants `default | raised | inset | flush`. `interactive` adds hover lift; `accent` adds a left bar for the selected/highlighted item.
