import { Component, h, Host, Prop } from '@stencil/core';
import { InformationEventDto } from '../../../../api/APIClient';
import { formatEventRange, toDateTime } from '../../../../utils/utils';
import { popoverController } from '@ionic/core';
import { AnyEvent } from '../../../../utils/types';

@Component({
  tag: 'systemica-event-alternative-selection',
  styleUrl: 'event-alternative-selection.styles.scss',
  shadow: true
})
export class EventAlternativeSelectionComponent {

  @Prop() alternatives: AnyEvent[] = [];


  render() {

    const cssClassNames = {
      'systemica-event-alternative-selection' : true
    };

    const {alternatives} = this;

    return (
      <Host class={cssClassNames}>
        {
          alternatives.map((event: any) => {

            let range;

            if (event instanceof InformationEventDto) {
              range = formatEventRange(toDateTime(event.days[0].date, event.days[0].start), toDateTime(event.days[0].date, event.days[0].end))
            } else {
              range = formatEventRange(event.days[0].date, event.days[event.days.length - 1].date, {weekday: 'short', day: 'numeric', month: 'numeric', year: '2-digit'})
            }

            return (
              <ion-item lines="none" button={true} onClick={() => popoverController.dismiss(event)}>
                <ion-icon slot="start" name="calendar-clear" />
                <ion-label>{range}</ion-label>
              </ion-item>
            )
          })
        }
      </Host>
    )

  }

}
