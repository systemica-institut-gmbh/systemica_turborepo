import { Component, Fragment, getAssetPath, h, Host, Prop, State, Watch } from '@stencil/core';
import {InformationEventDto, PublicEventsClient } from '../../../../api/APIClient';
import { formatDate } from '../../../../utils/utils';
import { coerceStringArray } from '../../../utitlity/coersion';

@Component({
  tag: 'systemica-next-event-widget',
  styleUrl: 'next-event-widget.styles.scss'
})
export class NextEventWidgetComponent {

  @Prop() location: number;

  @Prop() categories: string | string[] = [];

  @State() event: InformationEventDto;

  @State() loading: boolean = false;

  private eventsClient = new PublicEventsClient();


  async componentDidLoad() {

    try {
      this.loading = true;
      const locations = this.location ? [this.location] : [];
      const {items} = await this.eventsClient.getInformationEvents(
        locations, new Date(),
        null,
        1,
        1,
        undefined,
        undefined,
        undefined,
        undefined,
        coerceStringArray(this.categories)
      );
      this.event = items[0];
    } finally {
      this.loading = false;
    }

  }

  render() {

    const {event, loading} = this;
    const {
      days = [],
      checkoutUrl = null
    } = event ?? {};

    const day = days[0];

    const cssClassNames = {
      'systemica-next-event-widget': true
    };

    return (
      <Host class={cssClassNames}>
        <systemica-panel>
          {
            !!event
              ? (
              <Fragment>
                <div class="panel-header">Die nächste Infoveranstaltung</div>
                <div class="event-day">{formatDate(day.date, {weekday: 'long', day: '2-digit', month: '2-digit', year: 'numeric'})}</div>
                <div class="panel-footer">
                  <div class="event-time">
                    <ion-icon src={getAssetPath('/assets/icons/time.svg')} />
                    <span>{day.start.substring(0, 5)}</span>
                  </div>
                  <div class="event-location">
                    <ion-icon src={getAssetPath('/assets/icons/location.svg')} />
                    <div class="single-line-ellipsis">{event.locations.length > 1 ? `${event.locations.length} Standorte` : event.locations[0]?.name}</div>
                  </div>
                  <ion-button mode="ios" fill="clear" href={checkoutUrl}>
                    Anmelden
                    <ion-icon name="chevron-forward" />
                  </ion-button>
                </div>
              </Fragment>
            )
              : (
                <Fragment>
                  <div class="panel-header">Die nächste Infoveranstaltung</div>
                </Fragment>
              )
          }

        </systemica-panel>
      </Host>
    )
  }

}
