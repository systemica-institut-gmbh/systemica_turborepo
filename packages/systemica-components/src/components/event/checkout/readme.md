# systemica-event-checkout



<!-- Auto Generated Below -->


## Properties

| Property       | Attribute       | Description | Type     | Default                    |
| -------------- | --------------- | ----------- | -------- | -------------------------- |
| `curriculumId` | `curriculum-id` |             | `number` | `Store.state.curriculumId` |
| `eventId`      | `event-id`      |             | `number` | `Store.state.eventId`      |


## Dependencies

### Depends on

- ion-button
- ion-icon
- [systemica-panel](../../ui/panel)
- [systemica-info-event-form](info-event-form)
- [systemica-workshop-event-form](workshop-event-form)
- [systemica-key-value](../../ui/key-value)

### Graph
```mermaid
graph TD;
  systemica-checkout --> ion-button
  systemica-checkout --> ion-icon
  systemica-checkout --> systemica-panel
  systemica-checkout --> systemica-info-event-form
  systemica-checkout --> systemica-workshop-event-form
  systemica-checkout --> systemica-key-value
  ion-button --> ion-ripple-effect
  systemica-info-event-form --> ion-input
  systemica-info-event-form --> ion-textarea
  systemica-info-event-form --> ion-list
  systemica-info-event-form --> ion-item
  systemica-info-event-form --> ion-checkbox
  systemica-info-event-form --> ion-button
  ion-input --> ion-icon
  ion-item --> ion-icon
  ion-item --> ion-ripple-effect
  systemica-workshop-event-form --> ion-input
  systemica-workshop-event-form --> ion-select
  systemica-workshop-event-form --> ion-select-option
  systemica-workshop-event-form --> ion-list
  systemica-workshop-event-form --> ion-radio-group
  systemica-workshop-event-form --> ion-item
  systemica-workshop-event-form --> ion-radio
  systemica-workshop-event-form --> ion-checkbox
  systemica-workshop-event-form --> ion-button
  ion-select --> ion-select-popover
  ion-select --> ion-popover
  ion-select --> ion-action-sheet
  ion-select --> ion-alert
  ion-select --> ion-select-modal
  ion-select --> ion-modal
  ion-select --> ion-icon
  ion-select-popover --> ion-item
  ion-select-popover --> ion-checkbox
  ion-select-popover --> ion-radio-group
  ion-select-popover --> ion-radio
  ion-select-popover --> ion-list
  ion-select-popover --> ion-list-header
  ion-select-popover --> ion-label
  ion-popover --> ion-backdrop
  ion-action-sheet --> ion-backdrop
  ion-action-sheet --> ion-icon
  ion-action-sheet --> ion-ripple-effect
  ion-alert --> ion-ripple-effect
  ion-alert --> ion-backdrop
  ion-select-modal --> ion-radio-group
  ion-select-modal --> ion-item
  ion-select-modal --> ion-radio
  ion-select-modal --> ion-checkbox
  ion-select-modal --> ion-header
  ion-select-modal --> ion-toolbar
  ion-select-modal --> ion-title
  ion-select-modal --> ion-buttons
  ion-select-modal --> ion-button
  ion-select-modal --> ion-content
  ion-select-modal --> ion-list
  ion-modal --> ion-backdrop
  style systemica-checkout fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
