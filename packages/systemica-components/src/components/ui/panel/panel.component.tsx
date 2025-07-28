import { Component, h, Host, Prop } from '@stencil/core';

@Component({
  tag: 'systemica-panel',
  styleUrl: 'panel.styles.scss',
  shadow: true
})
export class PanelComponent {

  @Prop({reflect: true}) color: 'primary' | 'error' | 'grey' | 'white' = 'grey';

  render() {

    const {color} = this;

    const cssClassNames = {
      'systemica-panel': true,
      [`systemica-panel-${color}`]: true
    };

    return (
      <Host class={cssClassNames}>
        <div class="systemica-panel-outer">
          <div class="systemica-panel-inner">
            <slot name="icon" />
            <div class="systemica-panel-content">
              <slot name="image" />
              <slot />
            </div>
          </div>
        </div>

      </Host>
    )

  }

}
