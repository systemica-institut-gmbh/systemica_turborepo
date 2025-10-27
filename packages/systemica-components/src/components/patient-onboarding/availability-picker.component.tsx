import { Component, Event, EventEmitter, getAssetPath, h, Host, Prop } from '@stencil/core';
import { Calendar, EventClickArg, EventContentArg, EventInput } from '@fullcalendar/core';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin, { DateClickArg } from '@fullcalendar/interaction';
import { Availability, AvailabilityType } from '../../api/APIClient';
import { getDaysOfWeek } from '@ionic/core/dist/types/components/datetime/utils/data';
import { getWeekDates } from '../../utils/utils';

@Component({
  tag: 'systemica-availability-picker',
  styleUrl: 'availability-picker.styles.scss',
  shadow: false
})
export class AvailabilityPicker {

  private calendarRef: HTMLDivElement;

  private calendar: Calendar;

  @Prop() value: Availability[] = [];

  @Event() valueChange: EventEmitter<Availability[]>;

  componentDidLoad() {

    const events: EventInput[] = getWeekDates().reduce((acc, curr) => {
      const dayEvents = this.value.filter((available) => available.day === curr.getDay());
      const dayCalendarEvents = dayEvents.map((available) => {

        const start = new Date(curr.getFullYear(), curr.getMonth(), curr.getDate(), available.hour);
        const end = new Date(curr.getFullYear(), curr.getMonth(), curr.getDate(), available.hour + 1);

        return {
          start,
          end,
          classNames: available.type === AvailabilityType.Bad ? ['bad-availability'] : [],
          extendedProps: {
            type: available.type,
          }
        }
      })

      return [...acc, ...dayCalendarEvents];
    }, []);

    this.calendar = new Calendar(this.calendarRef, {
      locale: 'de',
      plugins: [ timeGridPlugin, interactionPlugin ],
      headerToolbar: false,
      height: 'auto',
      slotDuration: {hours: 1},
      slotMinTime: '07:00:00',
      slotMaxTime: '20:00:00',
      events,
      slotLabelFormat: {hour: '2-digit', minute: '2-digit'},
      dayHeaderFormat: {weekday: 'short'},
      firstDay: 1,
      allDaySlot: false,
      initialView: 'timeGridWeek',
      dateClick: this.onDateClick.bind(this),
      displayEventTime: false,
      eventClick: this.onEventClick.bind(this),
      eventContent: ({event}: EventContentArg) => {

        const {type} = event.extendedProps;

        const iconUrl = type === AvailabilityType.Bad ? getAssetPath('/assets/icons/check.svg') : getAssetPath('/assets/icons/checks.svg');
        const html = `<ion-icon aria-hidden='true' style='pointer-events: none' src="${iconUrl}"></ion-icon>`;

        return {html};

      }
    });

    this.calendar.render();
    window.dispatchEvent(new window.Event('resize'));
  }

  private onDateClick(arg: DateClickArg) {
    this.calendar.addEvent({
      start: arg.date,
      end: new Date(arg.date.getFullYear(), arg.date.getMonth(), arg.date.getDate(), arg.date.getHours() + 1, arg.date.getMinutes(), arg.date.getSeconds(), arg.date.getMilliseconds()),
      extendedProps: {
        type: AvailabilityType.Good,
      }
    });

    this.updateAvailability();
  }

  private onEventClick(arg: EventClickArg) {

    const {event} = arg;
    const {extendedProps} = event;

    if(extendedProps.type === AvailabilityType.Good) {
      event.setExtendedProp('type', AvailabilityType.Bad);
      event.setProp('classNames', ['bad-availability']);
    } else {
      event.remove();
    }

    this.updateAvailability();
  }


  private updateAvailability() {

    const availability: Availability[] = this.calendar.getEvents().map((event) => {
      const {start, extendedProps} = event;
      return new Availability( {
        day: start.getDay(),
        hour: start.getHours(),
        type: extendedProps.type,
      })
    });

    this.valueChange.emit(availability);

  }

  render() {

    const cssClassNames = {
      'systemica-availability-picker': true,
    }

    return (
      <Host class={cssClassNames}>
        <div ref={(el) => this.calendarRef = el}></div>
      </Host>
    )

  }

}
