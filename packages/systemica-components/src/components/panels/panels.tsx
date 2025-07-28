import { FunctionalComponent, getAssetPath, h } from '@stencil/core';
import {
  CurriculumDto, CurriculumWithWorkshopsDto,
  CurriculumWorkshopDto,
  EventDayDto,
  IndividualWorkshopDto,
  InformationEventDto,
} from '../../api/APIClient';
import { formatCurrency, formatEventRange, hasEmptySeats, isPast, toDateTime } from '../../utils/utils';

export const ContactPanel: FunctionalComponent = () => {
  return (
    <systemica-panel color="white">
      <p class="mb-5">
        Bei Fragen kontaktieren Sie bitte <strong>Frau Haase</strong>.
      </p>
      <ion-button class="font-[500]" mode="ios" fill="clear" href="tel:073171886240">
        <ion-icon slot="start" src={getAssetPath('/assets/icons/phone.svg')} />
        0731 718862 40
      </ion-button>
      <span style={{display: 'block'}} />
      <ion-button mode="ios" fill="clear" href="mailto:kontakt@systemica-institut.de">
        <ion-icon slot="start" src={getAssetPath('/assets/icons/mail.svg')} />
        E-Mail schreiben
      </ion-button>
      <img slot="image" src={getAssetPath('/assets/images/haase.webp')}/>
    </systemica-panel>
  )
}

export const AccreditationPanel: FunctionalComponent = () => {
  return (
    <systemica-panel color="primary">
      <ion-icon slot="icon" name="information-circle" />
      Die Akkreditierung wurde bei der Landespsychotherapeutenkammer Baden-Württemberg beantragt
    </systemica-panel>
  )
}

export interface EventPanelProps {
  event: InformationEventDto | CurriculumWithWorkshopsDto | IndividualWorkshopDto;
  disableBooking?: boolean;
}

export const EventPanel: FunctionalComponent<EventPanelProps> = ({event, disableBooking}) => {

  const isInfoEvent = event instanceof InformationEventDto;
  const {instructors, venue, price, checkoutUrl, workshops, days, supervisor} = event as any;

  let volume = 0;
  let date: string;
  let isPastEvent: boolean;

  if (days) {
    volume = (days as EventDayDto[]).reduce((acc, curr) => acc + curr.volume , 0);

    const firstDay: EventDayDto = days[0];
    const lastDay: EventDayDto = days[days.length - 1];

    isPastEvent = isPast(firstDay.date);

    date = formatEventRange(toDateTime(firstDay.date, firstDay.start), toDateTime(lastDay.date, lastDay.end), {day: '2-digit', month: '2-digit', year: 'numeric', weekday: 'short'});

  } else if (workshops) {
    volume = (workshops as CurriculumWorkshopDto[]).reduce((acc, curr) => {
      return acc + curr.days.reduce((workshopVolume, day) => workshopVolume + day.volume , 0)
    }, 0);

    const firstDay: EventDayDto = workshops[0]?.days[0];
    const lastDay: EventDayDto = workshops[workshops.length - 1]?.days[workshops[workshops.length - 1].days.length - 1];

    isPastEvent = isPast(firstDay.date);

    date = formatEventRange(toDateTime(firstDay.date, firstDay.start), toDateTime(lastDay.date, lastDay.end), {day: '2-digit', month: '2-digit', year: 'numeric', weekday: 'short'});
  }

  const isBookable = !isPastEvent && hasEmptySeats(event);

  const bookingText = isBookable
    ? (isInfoEvent ? 'Kostenfrei anmelden' : 'Jetzt buchen')
    : (isInfoEvent ? 'Keine Anmeldung möglich' : 'Keine Buchung möglich');

  const instructorNames = instructors?.length > 0 ? instructors.map(i => `${i.title ?? ''} ${i.firstName} ${i.lastName}`.trim()).join(', ') : null;

  return (
    <systemica-panel>
      <systemica-key-value>
        <span slot="label">Leitung</span>
        <span slot="value">{instructorNames ?? supervisor?.name}</span>
      </systemica-key-value>
      {
        volume > 0 && (
          <systemica-key-value>
            <span slot="label">Umfang</span>
            <span slot="value">{volume} UE</span>
          </systemica-key-value>
        )
      }
      {
        !!date && (
          <systemica-key-value>
            <span slot="label">Datum</span>
            <span slot="value">{date}</span>
          </systemica-key-value>
        )
      }
      {
        venue && (
          <systemica-key-value vertical appearance="light">
            <span slot="label">Veranstaltungsort</span>
            <span slot="value">{venue}</span>
          </systemica-key-value>
        )
      }
      {
        price && !isInfoEvent && (
          <systemica-key-value appearance="primary">
            <span slot="label">Teilnahmegebühr</span>
            <span slot="value">{formatCurrency(price)}</span>
          </systemica-key-value>
        )
      }
      {
        isInfoEvent && (
          <div class="text-primary-lighter">
            Ihre Teilnahme ist kostenfrei.
          </div>
        )
      }
      {!disableBooking && !!checkoutUrl && (
        <ion-button disabled={!isBookable} href={checkoutUrl} mode="ios" shape="round" expand="block">
          {bookingText}
        </ion-button>
      )}
    </systemica-panel>
  )
}

export interface ErrorPanelProps {
  message: string;
}

export const ErrorPanel: FunctionalComponent<ErrorPanelProps> = ({message}) => {
  return (
    <systemica-panel color="error">
      <ion-icon slot="icon" name="alert-circle" />
      {message}
    </systemica-panel>
  )
}
