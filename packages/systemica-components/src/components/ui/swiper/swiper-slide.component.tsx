import { Component, Host, h } from '@stencil/core';

@Component({
  tag: 'systemica-swiper-slide',
  styleUrl: 'swiper-slide.styles.scss',
})
export class SwiperComponent {

  render() {
    return (
      <Host
        class={{
          'swiper-slide': true,
        }}
        role="listitem"
      >
        <slot />
      </Host>
    );
  }

}
