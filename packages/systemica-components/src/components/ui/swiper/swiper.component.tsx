import { Component, Host, Element, h, Method } from '@stencil/core';
import { componentOnReady } from '@ionic/core';
import {Swiper} from 'swiper';
import { Navigation } from 'swiper/modules';

@Component({
  tag: 'systemica-swiper',
  styleUrl: 'swiper.styles.scss',
})
export class SwiperComponent {

  private swiperReady = false;
  private mutationO?: MutationObserver;
  private readySwiper!: (swiper: Swiper) => void;
  private swiper: Promise<Swiper> = new Promise(resolve => {
    this.readySwiper = resolve;
  });



  @Element() el!: HTMLElement;

  connectedCallback() {
    if (typeof MutationObserver !== 'undefined') {
      const mut = (this.mutationO = new MutationObserver(async () => {

        if (this.swiperReady) {
          await this.update();
        }
      }));

      mut.observe(this.el, {
        childList: true,
        subtree: true,
      });

      componentOnReady(this.el, async () => {
        await this.initSwiper();
      });
    }
  }

  disconnectedCallback() {
    if (this.mutationO) {
      this.mutationO.disconnect();
      this.mutationO = undefined;
    }
  }

  @Method()
  async update() {
    const [swiper] = await Promise.all([this.getSwiper(), waitForSlides(this.el)]);
    swiper.update();
  }

  @Method()
  async getSwiper(): Promise<Swiper> {
    return this.swiper;
  }

  private async initSwiper() {
    await waitForSlides(this.el);
    const swiper = new Swiper(this.el, {
      modules: [Navigation],
      slidesPerView: 1,
      breakpointsBase: 'container',
      breakpoints: {
        540: {
          slidesPerView: 2,
        },
        920: {
          slidesPerView: 3
        }
      },
      spaceBetween: 16,
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },
    });

    this.swiperReady = true;
    this.readySwiper(swiper);
  }

  render() {
    return (
      <Host class={{ 'swiper-container': true }}>
        <div class="swiper-wrapper" role="list">
          <slot />
        </div>
        <div class="swiper-button-next"></div>
        <div class="swiper-button-prev"></div>
      </Host>
    );
  }

}

const waitForSlides = (el: HTMLElement) => {
  return Promise.all(
    Array.from(el.querySelectorAll('systemica-swiper-slide')).map(s => new Promise(resolve => componentOnReady(s, resolve)))
  );
};
