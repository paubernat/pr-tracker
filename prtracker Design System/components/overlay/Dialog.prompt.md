Modal for focused decisions — confirm merge/close, edit the suggestion before sending, repo setup. Closes on Esc and scrim click.

```jsx
<Dialog open={open} onClose={close} title="Close this PR?"
  description="lookiero/buying-recommendation#59 will be closed without merging."
  footer={<><Button variant="ghost" onClick={close}>Cancel</Button><Button variant="danger">Close PR</Button></>}>
  <p>The author will be notified.</p>
</Dialog>
```

Sizes `sm | md | lg`. Always provide `onClose`.
