Text field. Pass `label`/`hint`/`error` for the full field; omit all three to get the bare input box. Use `mono` for repo names, branches, and tokens.

```jsx
<Input label="Organization" placeholder="lookiero" iconLeft={<OrgIcon/>} />
<Input label="Repo" mono placeholder="buying-recommendation" />
<Input label="Token" error="Invalid token" iconLeft={<KeyIcon/>} />
```

Sizes `sm | md | lg`. Icons are 16px and inherit a muted color.
