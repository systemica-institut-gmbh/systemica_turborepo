import { Component, Host, h, State, getAssetPath, Prop } from '@stencil/core';
import { CalendarEventDto, PublicEventsClient } from '../../api/APIClient';
import { formatCurrency } from '../../utils/utils';

@Component({
  tag: 'systemica-events-slider',
  styleUrl: 'events-slider.styles.scss',
  shadow: false,
})
export class EventsSliderComponent {

  @Prop({attribute: 'heading'}) title: string;

  private client = new PublicEventsClient();

  @State() events: CalendarEventDto[] = [];

  async componentWillLoad() {
    this.events = await this.client.getCalendarEvents();
  }


  render() {

    const {events, title} = this;

    const cssClassNames = {
      'systemica-events-slider': true,
    }

    return (
      <Host class={cssClassNames}>
        {
          !!title && (
            <div class="systemica-events-slider-title">
              {title}
            </div>
          )
        }
        <systemica-swiper>
          {
           events.map((event) => {
             return (
               <systemica-swiper-slide>
                 <div class="systemica-event">
                   <div class="systemica-event-title">
                     {event.name}
                   </div>
                   <div class="systemica-event-data">
                     <div class="systemica-event-price">
                       {formatCurrency(300)}
                     </div>
                     <ion-button shape="round" mode="ios">
                       Buchen
                     </ion-button>
                   </div>
                   <img src={getAssetPath('/assets/images/event-title-picture.png')} />
                 </div>
               </systemica-swiper-slide>
             )
           })
          }
        </systemica-swiper>
      </Host>
    )
  }

}
