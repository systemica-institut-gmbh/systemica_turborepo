import { Component, h, Host } from '@stencil/core';

@Component({
  tag: 'systemica-separator',
  styleUrl: 'separator.styles.scss',
  shadow: true
})
export class SeparatorComponent {
  render() {

    const cssClassNames = {
      'systemica-separator': true
    };

    return <Host class={cssClassNames} />
  }
}
