# systemica-event-widget



<!-- Auto Generated Below -->


## Properties

| Property             | Attribute | Description | Type                                                  | Default     |
| -------------------- | --------- | ----------- | ----------------------------------------------------- | ----------- |
| `event` _(required)_ | `event`   |             | `CurriculumWithWorkshopsDto \| IndividualWorkshopDto` | `undefined` |


## Dependencies

### Used by

 - [systemica-event](../../detail)

### Depends on

- [systemica-key-value](../../../ui/key-value)
- ion-segment
- ion-segment-button
- ion-label
- ion-accordion-group
- ion-accordion
- ion-icon
- [systemica-separator](../../../ui/separator)

### Graph
```mermaid
graph TD;
  systemica-event-widget --> systemica-key-value
  systemica-event-widget --> ion-segment
  systemica-event-widget --> ion-segment-button
  systemica-event-widget --> ion-label
  systemica-event-widget --> ion-accordion-group
  systemica-event-widget --> ion-accordion
  systemica-event-widget --> ion-icon
  systemica-event-widget --> systemica-separator
  ion-segment-button --> ion-ripple-effect
  ion-accordion --> ion-icon
  systemica-event --> systemica-event-widget
  style systemica-event-widget fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
