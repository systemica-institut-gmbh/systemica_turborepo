import {
  addDays,
  createPlugin,
  DateMarker,
  DateProfile, DateRange,
  Duration, EventRenderRange, intersectRanges, PluginDef,
  Seg,
  sliceEvents,
  startOfDay,
  ViewProps,
} from '@fullcalendar/core';


import { CalendarEventDto } from '../../api/APIClient';
import { getAssetPath } from '@stencil/core';
import { isPast } from '../../utils/utils';
import { Segment } from '@ionic/core/dist/types/components/segment/segment';


export const PersonFallbackPictureUrl = getAssetPath('/assets/images/person_placeholder.png');

const dayFormatter = new Intl.DateTimeFormat('de', {weekday: 'short', day: 'numeric'});
const timeFormatter = new Intl.DateTimeFormat('de', {hour: '2-digit', minute: '2-digit'});
const monthFormatter = new Intl.DateTimeFormat('de', {month: 'long', year: 'numeric'});


const computeDateVars = (dateProfile: DateProfile) => {
  let dayStart = startOfDay(dateProfile.renderRange.start)
  let viewEnd = dateProfile.renderRange.end
  let dayDates: DateMarker[] = []
  let dayRanges: DateRange[] = []

  while (dayStart < viewEnd) {
    dayDates.push(dayStart)

    dayRanges.push({
      start: dayStart,
      end: addDays(dayStart, 1),
    })

    dayStart = addDays(dayStart, 1)
  }

  return { dayDates, dayRanges }
}

const groupSegsByDay = (segs: Seg[]): Seg[][] => {
  let segsByDay = [];
  let i;
  let seg;

  for (i = 0; i < segs.length; i += 1) {
    seg = segs[i];
    (segsByDay[seg.dayIndex] || (segsByDay[seg.dayIndex] = []))
      .push(seg)
  }

  return segsByDay;
}

const eventRangesToSegs = (eventRanges: EventRenderRange[], dayRanges: DateRange[]) => {
  let segs = []

  for (let eventRange of eventRanges) {
    segs.push(...eventRangeToSegs(eventRange, dayRanges))
  }

  return segs
}

const eventRangeToSegs = (eventRange: EventRenderRange, dayRanges: DateRange[]) => {
  let range = eventRange.range
  let allDay = eventRange.def.allDay
  let dayIndex
  let segRange
  let seg
  let segs = []

  for (dayIndex = 0; dayIndex < dayRanges.length; dayIndex += 1) {
    segRange = intersectRanges(range, dayRanges[dayIndex])

    if (segRange) {
      seg = {
        eventRange,
        start: segRange.start,
        end: segRange.end,
        isStart: eventRange.isStart && segRange.start.valueOf() === range.start.valueOf(),
        isEnd: eventRange.isEnd && segRange.end.valueOf() === range.end.valueOf(),
        dayIndex,
      }

      segs.push(seg)

      // detect when range won't go fully into the next day,
      // and mutate the latest seg to the be the end.
      if (
        !seg.isEnd && !allDay &&
        dayIndex + 1 < dayRanges.length
      ) {
        seg.end = range.end
        seg.isEnd = true
        break
      }
    }
  }

  return segs;
}

const getEventHtml = (segment: Seg): string => {

  const event = segment.eventRange.def.extendedProps.data as CalendarEventDto;
  const instructorPictureUrl = event.instructorPicture ? `${event.instructorPicture.url}?size=64` : PersonFallbackPictureUrl;
  const {detailsUrl, checkoutUrl} = event;

  const isPastEvent = isPast(event.start);

  let html = `<div class="systemica-list-view-event${isPastEvent ? ' past' : ''}">`;

  html += `<div class="systemica-list-view-event-main${isPastEvent ? ' past' : ''}">`;

  html += '<img class="systemica-list-view-event-avatar" src="'+ instructorPictureUrl +'">';
  html += `<span class='systemica-list-view-event-title'>${event.name}</span>`

  html += '</div>'

  const timeStr = `${timeFormatter.format(event.start)} - ${timeFormatter.format(event.end)}`;
  html += `<span class="systemica-list-view-event-time"><ion-icon src="${getAssetPath('/assets/icons/time.svg')}"></ion-icon> ${timeStr}</span>`;

  const eventLocationText = event.locations.length === 1 ? event.locations[0].name : `${event.locations.length} Standorte`;
  const eventLocationTitle = event.locations.map((location) => location.name).join(', ');

  html += `<span class="systemica-list-view-event-location" title="${eventLocationTitle}"><ion-icon src="${getAssetPath('/assets/icons/location.svg')}"></ion-icon> ${eventLocationText}</span>`;

  html += `<span class="systemica-list-view-event-link">`;

  if (detailsUrl) {
    html += `<ion-button fill="clear" mode="ios" href="${detailsUrl}">Mehr erfahren<ion-icon slot="end" name="chevron-forward"></ion-icon></ion-button>`;
  } else if (checkoutUrl && !isPastEvent) {
    html += `<ion-button fill="clear" mode="ios" href="${checkoutUrl}">${event.subType === 'InformationEvent' ? 'Anmelden' : 'Buchen'}<ion-icon slot="end" name="chevron-forward"></ion-icon></ion-button>`;
  }

  html += `</span>`

  html += '</div>';




  return html;
}

const getDayHtml = (range: DateRange, segments: Seg[]): string => {

  let html = '<div class="systemica-list-view-day">';

  html += '<div class="systemica-list-view-day-date">';
  html += `<div>${dayFormatter.formatToParts(range.start).map((part) => '<span class="'+ part.type +'">'+ part.value + '</span>').join('')}</div>`;
  html += '</div>'

  html += '<div class="systemica-list-view-day-events">';
  segments.forEach((segment) => {
    html += getEventHtml(segment);
  })

  html += '</div>';

  html += '</div>';

  return html;

}

const SystemicaListViewConfig = {
  classNames: ['systemica-list-view'],
  duration: {months: 1},
  content: (props: ViewProps & { dateProfile: DateProfile; nextDayThreshold: Duration; }) => {

    const {dayRanges} = computeDateVars(props.dateProfile);
    const segs = groupSegsByDay(eventRangesToSegs(sliceEvents(props, true), dayRanges));

    let html = '<div class="systemica-list-view">';

    if (!segs.length) {

      const {dateProfile: {currentRange: {start}}} = props;

      html += '<div class="no-events">';

      html += `<ion-icon src="${getAssetPath('/assets/icons/calendar.svg')}"></ion-icon>`;

      html += '<div class="no-events-message">';

      html += `Keine Veranstaltungen für <strong>${start.toLocaleString('de', {month: 'long', year: 'numeric'})}</strong>`

      html += '</div>';

      html += '</div>';

      return {html}
    }

    let prevSeg: Seg;
    let prevDateRange: DateRange;

    let  isMultiMonth: boolean = false;

    for (let i = 1; i < dayRanges.length; i++) {
      if (!(dayRanges[i-1].start.getFullYear() === dayRanges[i].start.getFullYear() && dayRanges[i-1].start.getMonth() === dayRanges[i].start.getMonth())) {
        isMultiMonth = true;
        break;
      }
    }

    for(let i = 0; i < dayRanges.length; i++) {
      if (!segs[i]) continue;

      if (
        isMultiMonth &&
        (
          !prevDateRange ||
          !(prevDateRange.start.getFullYear() === dayRanges[i].start.getFullYear() && prevDateRange.start.getMonth() === dayRanges[i].start.getMonth())
        )
      ) {
        html += `<div class="systemica-list-view-month">${monthFormatter.format(dayRanges[i].start)}</div>`;
      }

      html += getDayHtml(dayRanges[i], segs[i]);
      prevSeg = segs[i][0];
      prevDateRange = dayRanges[i];
    }

    html += '</div>'


    return { html: html }

  }
}

export const SystemicaListView: PluginDef = createPlugin({
  views: {
    systemicaListView: SystemicaListViewConfig,
  }
})
