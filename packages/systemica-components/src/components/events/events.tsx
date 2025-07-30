import { Component, State, h, Host, getAssetPath } from '@stencil/core';
import { Store } from '../../utils/state';
import {
  CalendarEventDto,
  PublicAffiliationsClient,
  PublicEventsClient,
  PublicLocationsClient,
} from '../../api/APIClient';
import { formatCurrency } from '../../utils/utils';

@Component({
  tag: 'systemica-events',
  styleUrl: './events.styles.scss',
  shadow: false
})
export class EventsComponent {


  @State() search: string = Store.state.search;

  @State() eventType: Array<'curriculum' | 'workshop'> = Store.state.eventType ?? [];

  @State() locations: number[] = Store.state.locations ?? [];

  @State() from: Date = Store.state.from;

  @State() until: Date = Store.state.until;

  @State() type: number[] = Store.state.type ?? [];

  @State() affiliations: number[] = Store.state.affiliations ?? [];

  @State() procedures: number[] = Store.state.procedures ?? [];

  @State() eventTypeOptions: Array<{ title: string; value: string }> = [
    {
      title: 'Curriculum',
      value: 'curriculum',
    },
    {
      title: 'Seminar',
      value: 'workshop',
    }
  ];

  @State() locationOptions: Array<{ title: string; value: number }> = [];
  @State() affiliationOptions: Array<{ title: string; value: number }> = [];
  @State() typeOptions: Array<{ title: string; value: number }> = [];
  @State() procedureOptions: Array<{ title: string; value: number }> = [];
  @State() events: CalendarEventDto[] = [];

  private locationsClient = new PublicLocationsClient();
  private affiliationsClient = new PublicAffiliationsClient();
  private eventsClient = new PublicEventsClient();

  async componentWillLoad() {

    const [
      locationsResult,
      affiliationsResult,
    ] = await Promise.allSettled([
      this.locationsClient.getLocations(),
      this.affiliationsClient.getAffiliations(1, 9999)
    ]);


    if (locationsResult.status === 'fulfilled') {
      this.locationOptions = locationsResult.value.map(({name, id}) => ({title: name, value: id}));
    }

    if (affiliationsResult.status === 'fulfilled') {
      const {items: affiliations} = affiliationsResult.value;
      this.affiliationOptions = affiliations.map(({name, id}) => ({title: name, value: id}));
    }

  }

  componentDidLoad() {
    this.getEvents();
  }

  async getEvents() {

    try {
      this.events = await this.eventsClient.getCalendarEvents(
        this.locations,
        [],
        this.affiliations,
        this.from,
        this.until,
        this.search
      )

        Store.state = {
          ...Store.state,
          locations: this.locations,
          eventType: this.eventType,
          affiliations: this.affiliations,
          search: this.search,
        }
    } catch (e) {
     console.log(e);
    }


  }

  private onLocationsChanged(locations: number[]) {
    this.locations = locations;
    this.getEvents();
  }

  private onAffiliationsChanged(affiliations: number[]) {
    this.affiliations = affiliations;
    this.getEvents();
  }

  private onEventTypeChanged(types: Array<'curriculum' | 'workshop'>) {
    this.eventType = types;
    this.getEvents();
  }

  private onTypeChanged(type: number[]) {
    this.type = type;
    this.getEvents();
  }

  private onProceduresChanged(procedures: number[]) {
    this.procedures = procedures;
    this.getEvents();
  }

  private onSearchChanged(search: string) {
    this.search = search;
    this.getEvents();
  }


  render() {

    const {
      eventType,
      eventTypeOptions,
      locations,
      locationOptions,
      affiliations,
      affiliationOptions,
      type,
      typeOptions,
      procedures,
      procedureOptions,
      search,
      events
    } = this;

    const cssClassNames = {
      'systemica-events': true,
    }

    return (
      <Host class={cssClassNames}>
        <div class="aside">
          <ion-input
            value={search}
            placeholder="Suchbegriff"
            class="search"
            debounce={300}
            onIonInput={({ detail}) => this.onSearchChanged(detail.value)}
          >
            <ion-icon name="search" slot="end" />
          </ion-input>
          <div class="filter">
            <div class="filter-name">Veranstaltungsart</div>
            <systemica-multi-select
              value={eventType}
              options={eventTypeOptions}
              onUpdate={({detail}) => this.onEventTypeChanged(detail)}
            />
          </div>
          <div class="filter">
            <div class="filter-name">Standort</div>
            <systemica-multi-select
              value={locations}
              options={locationOptions}
              onUpdate={({detail}) => this.onLocationsChanged(detail)}
            />
          </div>
          <div class="filter">
            <div class="filter-name">Verfahren</div>
            <systemica-multi-select
              value={procedures}
              options={procedureOptions}
              onUpdate={({detail}) => this.onProceduresChanged(detail)}
            />
          </div>
          <div class="filter">
            <div class="filter-name">Datum</div>
            <div class="date-filter">
              <ion-input label="von" type="date" />
              <ion-input label="bis" type="date" />
            </div>
          </div>
          <div class="filter">
          <div class="filter-name">Art</div>
            <systemica-multi-select
              value={type}
              options={typeOptions}
              onUpdate={({detail}) => this.onTypeChanged(detail)}
            />
          </div>
          <div class="filter">
            <div class="filter-name">Zugehörigkeit</div>
            <systemica-multi-select
              value={affiliations}
              options={affiliationOptions}
              onUpdate={({detail}) => this.onAffiliationsChanged(detail)}
            />
          </div>
        </div>
        <div class="main">
          {
            events.map((event) => {
              return (
                <div class="event">
                  <div class="event-title">
                    {event.name}
                  </div>
                  <div class="event-content">
                    <ion-img src={getAssetPath('/assets/images/event-title-picture.png')} />
                    <div class="event-details">
                      <div class="event-data">
                        <ion-list mode="md" lines="none">
                          <ion-item>
                            <ion-icon slot="start" src={getAssetPath('/assets/icons/calendar.svg')} />
                            <ion-label>Fr, 04.11.2022 - So, 06.11.2022</ion-label>
                          </ion-item>
                          <ion-item>
                            <ion-icon slot="start" src={getAssetPath('/assets/icons/location.svg')} />
                            <ion-label>{event.locations.map(({name}) => name)}</ion-label>
                          </ion-item>
                        </ion-list>
                        <div>
                          <div class="event-price">
                            {formatCurrency(300)}
                          </div>
                          <div class="event-volume">
                            10 Punkte
                          </div>
                        </div>
                      </div>
                      <div class="event-actions">
                        <ion-button shape="round" mode="ios">
                          Buchen
                        </ion-button>
                        <ion-button class="button-light" shape="round" mode="ios">
                          Mehr erfahren
                        </ion-button>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })
          }
        </div>
      </Host>
    )


  }

}
