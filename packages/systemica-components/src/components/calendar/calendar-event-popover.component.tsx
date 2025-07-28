import { Component, getAssetPath, h, Host, Prop } from '@stencil/core';
import { CalendarEventDto } from '../../api/APIClient';
import { PersonFallbackPictureUrl } from './calendar.utils';
import { isPast } from '../../utils/utils';

@Component({
  tag: 'systemica-calendar-event-popover',
  styleUrl: 'calendar-event-popover.styles.scss',
  shadow: false
})
export class CalendarEventPopoverComponent {

  @Prop() event!: CalendarEventDto;

  private dateFormatter = new Intl.DateTimeFormat('de', {weekday: 'short', day: '2-digit', month: '2-digit', year: 'numeric'});
  private timeFormatter = new Intl.DateTimeFormat('de', {hour: '2-digit', minute: '2-digit'});

  render() {

    const {name, start, end, venue, instructorName, instructorJobTitle, instructorPicture, checkoutUrl, detailsUrl, subType} = this.event;

    const date = this.dateFormatter.format(start);
    const time = `${this.timeFormatter.format(start)} - ${this.timeFormatter.format(end)} Uhr`;

    const instructorPictureUrl = instructorPicture ? `${instructorPicture.url}?size=88` : PersonFallbackPictureUrl;

    const isPastEvent = isPast(start);

    return (
      <Host>
          <h3>{name}</h3>
          <ion-list mode="md" lines="none">
            <ion-item>
              <ion-icon slot="start" src={getAssetPath('/assets/icons/calendar.svg')} />
              <ion-label>{date}</ion-label>
            </ion-item>
            <ion-item>
              <ion-icon slot="start" src={getAssetPath('/assets/icons/time.svg')} />
              <ion-label>{time}</ion-label>
            </ion-item>
            <ion-item>
              <ion-icon slot="start" src={getAssetPath('/assets/icons/location.svg')} />
              <ion-label>{venue}</ion-label>
            </ion-item>
          </ion-list>
          <systemica-separator />
          <div class={{ 'event-instructor': true }}>
            <img loading="lazy" src={instructorPictureUrl} />
            <div>
              <strong>{instructorName}</strong>
              <small>{instructorJobTitle}</small>
            </div>
          </div>
          <systemica-separator />
          <div class={{ 'event-actions': true }}>
            {
              !!checkoutUrl && !isPastEvent && (
                <ion-button href={checkoutUrl} mode="ios" shape="round">
                  {subType === 'InformationEvent' ? 'Kostenfrei anmelden' : 'Buchen'}
                </ion-button>
              )
            }
            {
              !!detailsUrl && (
                <ion-button href={detailsUrl} class="button-light" mode="ios" shape="round">
                  Mehr erfahren
                </ion-button>
              )
            }
          </div>
      </Host>
    )
  }

}
