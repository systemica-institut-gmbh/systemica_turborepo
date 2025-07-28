import { Component, FunctionalComponent, h, Host, Prop, State } from '@stencil/core';
import { formatDate, formatEventRange } from '../../../../utils/utils';
import {
  CurriculumDto, CurriculumWithWorkshopsDto, CurriculumWorkshopDto,
  IndividualWorkshopDto,
} from '../../../../api/APIClient';

const EventAccordion: FunctionalComponent<{event: IndividualWorkshopDto | CurriculumWorkshopDto}> = ({event}) => {

  const {days, venue, name, shortName} = event as IndividualWorkshopDto & CurriculumWorkshopDto;

  const firstDay = days[0];
  const lastDay = days[days.length - 1];

  const sumVolumes = days.reduce((acc, curr) => {
    return acc + curr.volume
  }, 0);

  const range = formatEventRange(firstDay.date, lastDay.date, {weekday: 'short', day: 'numeric', month: 'numeric', year: 'numeric'});

  const isIndividualWorkshop = event instanceof IndividualWorkshopDto;

  return (
    <ion-accordion value={event.id.toString()}>
      <div slot="header">
        <div class="header-content">
          <div class="accordion-title">
            <span class="event-semester">{name}</span>
          </div>
          <div class="event-meta">
            <div class="event-full-time">
              <ion-icon name="calendar-clear" />
              <span>{range}</span>
            </div>
            <div class="event-credits">
              <span>{sumVolumes} UE</span>
            </div>
          </div>
        </div>
        <ion-icon class="icon-collapsed" name="chevron-down" />

        <ion-icon class="icon-expanded" name="chevron-up" />
        {
          !isIndividualWorkshop && [

          ]
        }

      </div>
      <div slot="content">
        <systemica-separator></systemica-separator>
        <div class="event-days">
          {
            days.map(({ date, start, end, volume }) => {
              return [
                <div class="day-date">
                  <ion-icon name="calendar-clear" />
                  <span>{formatDate(date)}</span>
                </div>,
                <div class="day-time">
                  <ion-icon name="time" />
                  <span>{start.substring(0, 5)} - {end.substring(0, 5)}</span>
                </div>,
                <div class="day-volume">
                  <span>{volume} UE</span>
                </div>
              ]
            })
          }
        </div>
        <systemica-separator />
        <div class="event-venue">
          <ion-icon name="location" />
          <span>{venue}</span>
        </div>

      </div>
    </ion-accordion>
  )
}

@Component({
  tag: 'systemica-event-widget',
  styleUrl: 'event-widget.styles.scss'
})
export class EventWidgetComponent {

  @Prop() event!: CurriculumWithWorkshopsDto | IndividualWorkshopDto;

  @State() semester: string = null;

  private semesters: string[] = [];


  componentWillLoad() {

    if (this.event instanceof CurriculumDto) {
      const {workshops} = this.event;
      this.semesters = []//[...new Set(workshops.map((workshop) => workshop.semester))].sort();

      if (this.semesters.length > 1) {
        const [initialSemester] = this.semesters;
        this.semester = initialSemester;
      }
    }

  }

  render() {

    if (!this.event) return null;

    const cssClassNames = {
      'systemica-event-widget': true,
      'systemica-workshop': this.event instanceof IndividualWorkshopDto,
      'systemica-curriculum': this.event instanceof CurriculumDto
    };

    const {event, semester, semesters} = this;
    let {instructorName, supervisor, workshops} = event as any;

    const showSemesterSwitch = semester !== null;

    const instructors = workshops?.reduce((acc, curr) => {

      return [...acc, ...curr.instructors.map((instructor) =>  `${instructor.title ?? ''} ${instructor.firstName} ${instructor.lastName}`.trim())]

    }, []) ?? [];

    const locations = workshops?.reduce((acc, curr) => {

      const newLocations = [];

      curr.locations.forEach((location) => {
        if (!acc.includes(location.name)) {
          newLocations.push(location.name);
        }
      })

      return [...acc, ...newLocations]
    }, []) ?? []

    if (showSemesterSwitch) {
      workshops = (workshops as CurriculumWorkshopDto[]).filter((workshop) => workshop.semester === semester);
    }

    const accordions = this.event instanceof CurriculumDto ? workshops.map((workshop) => <EventAccordion event={workshop} />) : [<EventAccordion  event={this.event} />];




    return (
      <Host class={cssClassNames}>
        {
          this.event instanceof CurriculumDto && (
            <systemica-key-value appearance="light" grid>
              <span slot="label">Kursleiter:in</span>
              <span slot="value">{instructorName ?? supervisor?.name}</span>
              <span slot="label">Dozent:innen</span>
              <span slot="value" class="single-line-ellipsis">{instructors.join(', ')}</span>
              <span slot="label">Standort</span>
              <span slot="value">{locations.join(', ')}</span>
            </systemica-key-value>
          )
        }
        {
         showSemesterSwitch && (
           <ion-segment class="semester-switch" scrollable mode="ios" value={semester} onIonChange={({detail}) => this.semester = detail.value}>
             {
               semesters.map((s) => {
                 return (
                   <ion-segment-button value={s}>
                     <ion-label>{s}</ion-label>
                   </ion-segment-button>
                 )
               })
             }
           </ion-segment>
          )
        }
        <ion-accordion-group value={this.event.id.toString()}>
          {accordions}
        </ion-accordion-group>
      </Host>
    )

  }

}
