import {
  CurriculumWithWorkshopsDto, CurriculumWorkshopDto,
  IndividualWorkshopDto,
  InformationEventDto,
} from '../api/APIClient';


export const formatEventRange = (start: Date, end: Date, options: Intl.DateTimeFormatOptions = {
  weekday: 'short',
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
}) => {
  //@ts-ignore
  return new Intl.DateTimeFormat('de', options).formatRange(start, end);
};

export const formatCurrency = (amount: number, options: Intl.NumberFormatOptions = {
  style: 'currency',
  currency: 'EUR',
  currencyDisplay: 'code',
}) => {
  return new Intl.NumberFormat('de', options).format(amount);
};

export const formatDate = (date: Date, options: Intl.DateTimeFormatOptions = {
  weekday: 'short',
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
}) => {
  return new Intl.DateTimeFormat('de', options).format(date);
};

export const toDateTime = (date: Date, time: string) => {
  const [hours, minutes] = time.split(':');
  return new Date(date.getFullYear(), date.getMonth(), date.getDate(), +hours, +minutes);
};

export const mod = (n, m) => {
  return ((n % m) + m) % m;
};

// get dates of current week
export const getWeekDates = (date: Date = new Date()) => {
  const first = date.getDate() - mod(date.getDay() - 1, 7);

  const dates = [];

  for (let i = first; i < first + 7; i++) {
    dates.push(new Date(date.getFullYear(), date.getMonth(), i));
  }

  return dates;
};

export const formatDateForInput = (date: Date) => {

  if (!date) return null;

  const [dateString] = date.toISOString().split('T');
  return dateString;
};

export const isPast = (date: Date) => {
  return date.getTime() < Date.now();
};

export const hasEmptySeats = (event: InformationEventDto | CurriculumWithWorkshopsDto | IndividualWorkshopDto) => {

  if (event instanceof InformationEventDto) {
    const { maxParticipants, amountParticipants } = event;
    return maxParticipants ? amountParticipants < maxParticipants : true;
  } else if (event instanceof IndividualWorkshopDto) {

    const { inHouse, amountParticipants, maxParticipants, maxExternalParticipants, amountExternalParticipants } = event;

    if (
      inHouse ||
      (maxParticipants !== undefined && amountParticipants >= maxParticipants) ||
      (maxExternalParticipants !== undefined && amountExternalParticipants >= maxExternalParticipants)
    ) return false;

    return true;
  } else {

    const { inHouse, workshops } = event;
    if (inHouse) return false;
    return workshops.every((workshop) => {
      const {
        amountParticipants,
        maxParticipants,
        maxExternalParticipants,
        amountExternalParticipants,
      } = workshop as CurriculumWorkshopDto;

      if (
        (maxParticipants !== undefined && amountParticipants >= maxParticipants) ||
        (maxExternalParticipants !== undefined && amountExternalParticipants >= maxExternalParticipants)
      ) return false;

      return true;

    });
  }

};


export const isMobile = (): boolean => window.matchMedia('(max-width: 782px)').matches;


