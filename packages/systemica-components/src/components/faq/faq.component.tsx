import { Component, h, Host, Prop } from '@stencil/core';
import { Faq } from '../../api/APIClient';
import { Content } from '../ui/content/content';

@Component({
  tag: 'systemica-faq',
  styleUrl: 'faq.styles.scss'
})
export class FaqComponent {

  @Prop() faqs: Faq[] = [];


  render() {

    const cssClassNames = {
      'systemica-faq': true
    };

    const {faqs} = this;

    return (
      <Host class={cssClassNames}>
        <ion-accordion-group>
          {
            faqs.map((faq) => {
              return (
                <ion-accordion>
                  <div slot="header">
                    <div class="faq-question">
                      {faq.question}
                    </div>
                    <ion-icon class="icon-collapsed" name="add-circle" />
                    <ion-icon class="icon-expanded" name="remove-circle" />
                  </div>,
                  <div slot="content">
                    <Content data={faq.answer} />
                  </div>
                </ion-accordion>
              )
            })
          }
        </ion-accordion-group>
      </Host>
    )
  }


}
