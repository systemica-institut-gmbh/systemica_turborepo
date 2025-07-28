import { Component, h, Host, Prop, State, Element, Listen, getAssetPath, Watch } from '@stencil/core';
import { InformationEventDto, PublicEventsClient } from '../../../../api/APIClient';
import { formatDate } from '../../../../utils/utils';
import { coerceStringArray } from '../../../utitlity/coersion';

@Component({
  tag: 'systemica-info-event-widget',
  styleUrl: 'info-event-widget.styles.scss'
})
export class InfoEventWidgetComponent {

  @Element() el!: HTMLSystemicaInfoEventWidgetElement;

  @Listen('resize', {target: 'window'})
  onResize() {
    this.updateSize();
  }

  @Prop({mutable: true}) dense: boolean;

  @Prop() location: number;

  @Prop() count: number = 3;

  @Prop() categories: string | string[] = [];

  @State() events: InformationEventDto[] = [];

  private eventsClient = new PublicEventsClient();

  async componentWillLoad() {
    const locations = this.location ? [this.location] : [];
    const {items} = await this.eventsClient.getInformationEvents(
      locations,
      new Date(),
      null,
      1,
      this.count,
      undefined,
      undefined,
      undefined,
      undefined,
      coerceStringArray(this.categories)

    );
    this.events = items;
  }

  componentDidLoad() {
   this.updateSize();
  }

  private updateSize() {

    let {dense} = this;

    dense = this.el.clientWidth < 580 ? true : false;

    requestAnimationFrame(() => {
      this.dense = dense;
    })
  }

  render() {

    const {dense, events} = this;

    const cssClassNames = {
      'systemica-info-event-widget': true,
      'dense': dense
    };


    return (
      <Host class={cssClassNames} role="list">
        {
          events.map((event) => {

            const { days: {0: day}, checkoutUrl} = event;

            return (
              <div role="listitem" class="systemica-info-event">
                <div class="icon-wrapper">
                  <ion-icon src={getAssetPath('/assets/icons/calendar.svg')} />
                </div>
                <div class="systemica-info-event-details">
                  <div class="info-event-date">
                    {formatDate(day.date, { day: '2-digit', month: '2-digit', year: 'numeric' })}
                  </div>
                  <div class="info-event-content">
                    <div class="info-event-time">
                      <ion-icon src={getAssetPath('/assets/icons/time.svg')} />
                      <span>{day.start.substring(0, 5)}</span>
                      {!dense && [<span>-</span>,
                        <span>{day.end.substring(0, 5)} Uhr</span>]}
                    </div>
                    <div class="info-event-location">
                      <ion-icon src={getAssetPath('/assets/icons/location.svg')} />
                      <span class="single-line-ellipsis">
                        {event.locations.length > 1 ? `${event.locations.length} Standorte` : event.locations[0]?.name}
                      </span>
                    </div>
                  </div>
                </div>
                <ion-button fill="clear" mode="ios" href={checkoutUrl}>
                  Anmelden
                  <ion-icon slot="end" name="chevron-forward" />
                </ion-button>

              </div>
            )
          })
        }
      </Host>
    )

  }

}
