import { Component, h, Host, Prop, State, Watch } from '@stencil/core';
import { Calendar, DayCellContentArg, EventClickArg, EventContentArg, EventInput } from '@fullcalendar/core';

import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import listPlugin from '@fullcalendar/list';
import {
  IonSegmentCustomEvent, popoverController,
  SegmentChangeEventDetail
} from '@ionic/core';
import {
  AffiliationDto,
  CalendarEventDto, CurriculumNameDto, LocationName, PublicAffiliationsClient,
  PublicCurriculaClient,
  PublicEventsClient,
  PublicLocationsClient,
} from '../../api/APIClient';
import { PersonFallbackPictureUrl, SystemicaListView } from './calendar.utils';
import { Store } from '../../utils/state';
import { isMobile } from '../../utils/utils';
import { coerceBooleanProperty } from '../utitlity/coersion';

const isSameDay = (d1: Date, d2: Date): boolean => {
  return d1.getDate() === d2.getDate() && d1.getMonth() === d2.getMonth() && d1.getFullYear() === d2.getFullYear();
}

const dayCellContent = (arg: DayCellContentArg) => {

  const top = document.createElement('div');

  const spacer = document.createElement('span');
  spacer.style.flex = '1 1 auto';


  const weekday = document.createElement('span');
  weekday.innerText = arg.date.toLocaleDateString(undefined, { weekday: 'short' });

  top.append(spacer, weekday);

  if (arg.date.getDate() === 1 || isSameDay(arg.date, arg.view.activeStart)) {
    const month = document.createElement('span');
    month.innerText = arg.date.toLocaleDateString(undefined, { month: 'long' });
    top.prepend(month);
  }

  const day = document.createElement('span');
  day.classList.add('fc-daygrid-day-number');
  day.innerText = arg.dayNumberText;
  top.prepend(day);


  return {
    domNodes: [top],
  };

};

const eventContent = (arg: EventContentArg) => {

  const event: CalendarEventDto = arg.event.extendedProps.data;

  const instructorPictureUrl = event.instructorPicture ? `${event.instructorPicture?.url}?size=64` : PersonFallbackPictureUrl;



  const avatar = document.createElement('img');
  avatar.loading = 'lazy';
  avatar.src = instructorPictureUrl;
  avatar.classList.add('fc-event-avatar');


  const content = document.createElement('span');
  content.classList.add('fc-event-content');

  const title = document.createElement('strong');
  title.innerText = arg.event.title;


  content.append(title);

  return {
    domNodes: [avatar, content],
  };
};

@Component({
  tag: 'systemica-calendar',
  styleUrl: 'calendar.styles.scss',
})
export class CalendarComponent {

  private calendarRef!: HTMLElement;
  private calendar!: Calendar;
  private titleFormatter = new Intl.DateTimeFormat('de', {month: 'long', year: 'numeric'});

  @Prop() view: 'dayGridMonth' | 'systemicaListView' =  isMobile() ? 'systemicaListView' : (Store.state.calendarView ?? 'dayGridMonth');

  @Prop({mutable: true}) location: number = Store.state.location;
  @Watch('location')
  async onLocationChange() {
    await this.getEvents();
  }

  @Prop({mutable: true}) curriculum: number = Store.state.curriculum;
  @Watch('curriculum')
  async onCurriculumChange() {
    await this.getEvents();
  }

  @Prop({mutable: true}) search: string = Store.state.search;
  @Watch('search')
  async onSearchChange() {
    await this.getEvents()
  }

  @Prop({mutable: true}) affiliationId = Store.state.affiliationId;
  @Watch('affiliationId')
  async onAffiliationIdChange() {
    await this.getEvents();
  }

  @Prop() info: boolean = coerceBooleanProperty(Store.state.info);

  @State() title: string = this.titleFormatter.format(new Date());



  @State() curricula: CurriculumNameDto[] = [];
  @State() locations: LocationName[] = [];
  @State() affiliation: AffiliationDto;

  private eventsClient = new PublicEventsClient();
  private locationsClient = new PublicLocationsClient();
  private curriculaClient = new PublicCurriculaClient();
  private affiliationsClient = new PublicAffiliationsClient();

  get filtersActive() {
    return this.search || this.curriculum || this.location || this.affiliationId;
  }


  async componentWillLoad() {
    this.locations = await this.locationsClient.getLocations();
    this.curricula = await this.curriculaClient.getCurricula();

    if (this.affiliationId) {
      const {items: {0: affiliation}} = await this.affiliationsClient.getAffiliations(undefined, undefined, undefined, undefined, undefined, [this.affiliationId]);
      this.affiliation = affiliation;
    }

  }


  async componentDidLoad() {

    this.calendar = new Calendar(this.calendarRef, {
      plugins: [dayGridPlugin, timeGridPlugin, listPlugin, SystemicaListView],
      initialView: this.info ? 'systemicaListView' : this.view,
      initialDate: new Date(),
      headerToolbar: false,
      eventDisplay: 'block',
      height: 'auto',
      firstDay: 1,
      dayCellContent: dayCellContent,
      eventDataTransform: this.eventDataTransform,
      eventContent: eventContent,
      eventClick: this.onEventClick,
      views: {
        systemicaListView: {
          duration: {
            months: !!this.info ? 9 : 1
          }
        }
      },
    });

    this.calendar.render();
    await this.getEvents();
  }


  disconnectedCallback() {
    this.calendar.destroy();
  }

  private async onEventClick(ev: EventClickArg) {

    const popover = await popoverController.create({
      component: 'systemica-calendar-event-popover',
      cssClass: 'calendar-event-popover',
      showBackdrop: false,
      componentProps: {
        event: ev.event.extendedProps.data
      }
    });

    await popover.present(ev.jsEvent);

  }


  async next() {
    this.calendar.next();
    this.title = this.titleFormatter.format(this.calendar.view.currentStart);
    await this.getEvents();
  }

  async prev() {
    this.calendar.prev();
    this.title = this.titleFormatter.format(this.calendar.view.currentStart);
    await this.getEvents();
  }

  private onViewChange({detail}: IonSegmentCustomEvent<SegmentChangeEventDetail>) {
    this.calendar.changeView(detail.value as string);

    Store.state = {
      ...Store.state,
      calendarView: detail.value
    };

  }

  private eventDataTransform(event: EventInput): EventInput {

    const ev = event as unknown as CalendarEventDto;

    return {
      id: `systemica-event-${event.id}`,
      title: ev.name,
      start: ev.start,
      end: ev.end,
      extendedProps: {
        data: ev
      }

    }
  }

  private async getEvents() {

    const {location, curriculum, search, filtersActive, affiliation, affiliationId, info} = this;

    const locations = location ? [location] : [];
    const curricula = curriculum ? [curriculum] : [];
    const affiliations = affiliation ? [affiliation.id] : [];

    const events = await this.eventsClient.getCalendarEvents(
      locations,
      curricula,
      affiliations,
      this.calendar.view.activeStart,
      this.calendar.view.activeEnd,
      search
    );

    Store.state = {
      ...Store.state,
      location,
      curriculum,
      search,
      affiliationId
    };

    this.calendar.removeAllEvents();
    this.calendar.addEventSource({
      // Only display information events if info prop/query param is set
      events: !this.info
        ? events as unknown as EventInput[]
        : (events.filter((event) => event.subType === 'InformationEvent')) as unknown as EventInput[]
    })



  }

  getAppliedFilters() {

    const {location, curriculum, affiliation} = this;

    let filters = [];

    if (location) {

      const {name} = this.locations.find(({id}) => id === location);

      filters.push(
        <ion-chip onClick={() => this.location = undefined}>
          <ion-label>{name}</ion-label>
          <ion-icon name="close" />
        </ion-chip>
      )
    }

    if (curriculum) {

      const {name} = this.curricula.find(({id}) => curriculum === id);

      filters.push(
        <ion-chip onClick={() => this.curriculum = undefined}>
          <ion-label>{name}</ion-label>
          <ion-icon name="close" />
        </ion-chip>
      )

    }

    if (affiliation) {
      const {name} = affiliation;

      filters.push(
        <ion-chip onClick={() => {
          this.affiliation = undefined;
          this.affiliationId = undefined;
        }}>
          <ion-label>{name}</ion-label>
          <ion-icon name="close" />
        </ion-chip>
      )
    }

    return filters;

  }


  render() {

    const {view, title, locations, curricula, location, curriculum, search, info, filtersActive} = this;

    const mobile = isMobile();

    const cssClassNames = {
      'systemica-calendar': true
    };

    const appliedFilters = filtersActive ? this.getAppliedFilters() : [];

    return (
      <Host class={cssClassNames}>
        <div class={{ 'systemica-calendar-header': true }}>
          {
            filtersActive ? appliedFilters : (
              <div class="calendar-title">
                {
                  !info ? title : (
                    <slot name="title">
                      Informationsveranstaltungen
                    </slot>
                  )
                }
              </div>)
          }

          <span style={{ flex: '1 1 auto' }} />


          {
            !mobile && [
              <ion-input
                value={search}
                placeholder="Suchbegriff..."
                clearInput
                debounce={300}
                onIonInput={({ detail }) => this.search = detail.value}
              />,
              <ion-select
                value={location}
                interface="popover"
                placeholder="Standort"
                onIonChange={({ detail }) => this.location = detail.value}
              >
                {
                  locations.map((location) => {
                    return <ion-select-option value={location.id}>{location.name}</ion-select-option>;
                  })
                }
              </ion-select>,
              !info ? (
                <ion-select
                  value={curriculum}
                  interface="popover"
                  placeholder="Curriculum"
                  onIonChange={({ detail }) => this.curriculum = detail.value}
                >
                  {
                    curricula.map((curriculum) => {
                      return <ion-select-option value={curriculum.id}>{curriculum.name}</ion-select-option>;
                    })
                  }
                </ion-select>
              ) : null,
            ]
          }
          {
            !info && (
              <div class={{ 'systemica-calendar-prev-next': true }}>
                <ion-fab-button onClick={() => this.prev()}>
                  <ion-icon name="chevron-back-outline" />
                </ion-fab-button>
                <ion-fab-button onClick={() => this.next()}>
                  <ion-icon name="chevron-forward-outline" />
                </ion-fab-button>
              </div>
            )
          }
          {
            !mobile && !info && (
              <ion-segment value={view} mode="ios" onIonChange={(ev) => this.onViewChange(ev)}>
                <ion-segment-button value="dayGridMonth">
                  <ion-label>Kacheln</ion-label>
                </ion-segment-button>
                <ion-segment-button value='systemicaListView'>
                  <ion-label>Liste</ion-label>
                </ion-segment-button>
              </ion-segment>
            )
          }

        </div>
        <div
          class={{ 'systemica-calendar-element': true }}
          ref={(el) => this.calendarRef = el}
        />
      </Host>
    )
  }

}
