# systemica-multi-select



<!-- Auto Generated Below -->


## Properties

| Property  | Attribute | Description | Type                               | Default     |
| --------- | --------- | ----------- | ---------------------------------- | ----------- |
| `options` | `options` |             | `{ title: string; value: any; }[]` | `[]`        |
| `value`   | `value`   |             | `any[]`                            | `undefined` |


## Events

| Event    | Description | Type                 |
| -------- | ----------- | -------------------- |
| `update` |             | `CustomEvent<any[]>` |


## Dependencies

### Used by

 - [systemica-events](../../events)

### Depends on

- ion-list
- ion-item
- ion-checkbox

### Graph
```mermaid
graph TD;
  systemica-multi-select --> ion-list
  systemica-multi-select --> ion-item
  systemica-multi-select --> ion-checkbox
  ion-item --> ion-icon
  ion-item --> ion-ripple-effect
  systemica-events --> systemica-multi-select
  style systemica-multi-select fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
