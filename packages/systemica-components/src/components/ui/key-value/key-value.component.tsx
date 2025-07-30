import { Component, h, Host, Prop } from '@stencil/core';

@Component({
  tag: 'systemica-key-value',
  styleUrl: 'key-value.styles.scss',
  shadow: true
})
export class KeyValueComponent {

  @Prop() vertical: boolean;

  @Prop() grid: boolean;

  @Prop() appearance: 'regular' | 'primary' | 'light' = 'regular';

  render() {

    const {vertical, appearance, grid} = this;

    const cssClassNames = {
      'systemica-key-value': true,
      vertical,
      [`${appearance}`]: true,
      grid
    };

    return (
      <Host class={cssClassNames}>
        <slot name="label" />
        <slot name="value" />
      </Host>
    )

  }

}
