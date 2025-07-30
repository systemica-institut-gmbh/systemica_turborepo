# systemica-event



<!-- Auto Generated Below -->


## Properties

| Property       | Attribute       | Description | Type     | Default                    |
| -------------- | --------------- | ----------- | -------- | -------------------------- |
| `curriculumId` | `curriculum-id` |             | `number` | `Store.state.curriculumId` |
| `eventId`      | `event-id`      |             | `number` | `Store.state.eventId`      |


## Dependencies

### Depends on

- [systemica-event-widget](../widgets/event-widget)
- [systemica-downloads](../../downloads)
- [systemica-faq](../../faq)
- [systemica-panel](../../ui/panel)
- ion-icon
- ion-button
- [systemica-key-value](../../ui/key-value)

### Graph
```mermaid
graph TD;
  systemica-event --> systemica-event-widget
  systemica-event --> systemica-downloads
  systemica-event --> systemica-faq
  systemica-event --> systemica-panel
  systemica-event --> ion-icon
  systemica-event --> ion-button
  systemica-event --> systemica-key-value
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
  systemica-downloads --> ion-icon
  systemica-downloads --> ion-button
  ion-button --> ion-ripple-effect
  systemica-faq --> ion-accordion-group
  systemica-faq --> ion-accordion
  systemica-faq --> ion-icon
  style systemica-event fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
