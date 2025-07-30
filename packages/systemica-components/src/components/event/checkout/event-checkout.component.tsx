import { Component, Host, h, State, Fragment, Prop } from '@stencil/core';
import {
  BookerDto,
  BookingFormDto,
  BuyerDto,
  CurriculumDto,
  PublicCurriculumPurchaseDto, CurriculumWithWorkshopsDto,
  EventDto,
  IndividualWorkshopDto,
  PublicIndividualWorkshopPurchaseDto,
  InformationEventDto,
  PublicInformationEventPurchaseDto,
  OrderFormDto,
  PaymentSettingsDto,
  PublicBookingsClient,
  PublicCurriculaClient,
  PublicEventsClient,
  PublicPaymentsClient,
  PublicPurchaseDto,
} from '../../../api/APIClient';
import { popoverController } from '@ionic/core';
import { AnyEvent } from '../../../utils/types';
import { ContactPanel, EventPanel } from '../../panels/panels';
import { Container, Section } from '../../ui/layout/layout';
import { Store } from '../../../utils/state';
import { hasEmptySeats, isPast } from '../../../utils/utils';
export type PurchaseState = 'pre' | 'success' | 'error';

@Component({
  tag: 'systemica-checkout',
  styleUrl: 'event-checkout.styles.scss',
  shadow: false
})
export class EventCheckoutComponent {

  @State() event: InformationEventDto | CurriculumWithWorkshopsDto | IndividualWorkshopDto ;
  @State() alternatives: EventDto[] = [];
  @State() settings: PaymentSettingsDto;

  @State() state: PurchaseState = 'pre';
  @State() token: string = Store.state.token;
  @State() error: boolean = Store.state.error;

  @Prop() eventId: number = Store.state.eventId;
  @Prop() curriculumId: number = Store.state.curriculumId;

  private eventsClient = new PublicEventsClient();
  private curriculuaClient = new PublicCurriculaClient();
  private paymentsClient = new PublicPaymentsClient();
  private bookingsClient = new PublicBookingsClient();

  async componentWillLoad() {

    try {

      if (this.eventId) {
        this.event = await this.eventsClient.getEvent(this.eventId) as AnyEvent;
        const {items} = await this.eventsClient.getAlternativeEvents(this.event.id, undefined, undefined, undefined, 1, 9999);
        this.alternatives = items;
      } else {
        this.event = await this.curriculuaClient.getCurriculum(this.curriculumId);
      }

      this.settings = await this.paymentsClient.getSettings();

    } catch (e) {

    }

    if (this.token) {

      try {

        if (this.error) {
          await this.paymentsClient.abortPayPalOrder(this.token);
          this.state = 'error';
        } else {
          await this.paymentsClient.completePayPalOrder(this.token);
          this.state = 'success';
        }

      } catch (e) {
        this.state = 'error';
      }

    }

  }

  private async onFormSubmit(event: SubmitEvent) {
    event.preventDefault();
    event.stopPropagation();

    const form = event.target as HTMLFormElement;

    const data = new FormData(form);

    let dto = {} as any;

    data.forEach((value, key) => {
      dto[key] = value;
    });

    if (this.event instanceof InformationEventDto) {

      const booker = BookerDto.fromJS(dto);
      const purchaseItem = new PublicInformationEventPurchaseDto({id: this.event.id});
      const purchase = new PublicPurchaseDto({items: [purchaseItem]});

      const bookingFormDto = new BookingFormDto({
        booker,
        purchase
      });

      try {
        await this.bookingsClient.createBooking(bookingFormDto);
        this.state = 'success';
      } catch (e) {
        this.state = 'error';
      }


    } else {

      const buyer = BuyerDto.fromJS({
        ...dto,
      });
      const purchaseItem = this.event instanceof CurriculumDto ? new PublicCurriculumPurchaseDto({id: this.event.id}) : new PublicIndividualWorkshopPurchaseDto({id: this.event.id});
      const purchase = new PublicPurchaseDto({items: [purchaseItem]});

      const orderFormDto = new OrderFormDto({
        buyer,
        purchase
      });

      try {
        switch (dto.payment) {
          case 'paypal': {

            const redirectUrl = new URL(window.location.href);
            const cancelUrl = new URL(window.location.href);
            cancelUrl.searchParams.append('error', 'true');

            const url = await this.paymentsClient.createPayPalOrder(
              orderFormDto,
              redirectUrl.toString(),
              cancelUrl.toString()
            );

            window.location.href = url;

            break;
          }
          case 'invoice': {

            await this.paymentsClient.createInvoiceOrder(orderFormDto);
            this.state = 'success';

            break;
          }
        }
      } catch (error) {
        this.state = 'error';
      }
    }


  }

  async showAlternativeDays(event: Event) {

    const selection = await popoverController.create({
      component: 'systemica-event-alternative-selection',
      showBackdrop: false,
      size: 'cover',
      event,
      componentProps: {
        alternatives: this.alternatives
      }
    });

    await selection.present();

    const {data: alternative} = await selection.onDidDismiss();

    if (alternative) {
      this.event = alternative;
    }

  }

  render() {

    const cssClassNames = {
      'systemica-event-checkout': true
    };

    const {alternatives, state, settings, event} = this;

    const {name} = this.event;
    const isInformationEvent = this.event instanceof InformationEventDto;
    const isCurriculum = this.event instanceof CurriculumDto;
    const isIndividualWorkshop = this.event instanceof IndividualWorkshopDto;

    let isPastEvent: boolean = false;

    if (event instanceof InformationEventDto || event instanceof IndividualWorkshopDto) {
      isPastEvent = isPast(event.days[0].date);
    } else {
      isPastEvent = isPast(event.workshops[0].days[0].date);
    }

    const isBookable = !isPastEvent && hasEmptySeats(event);

    if (state === 'success') {

      const successHeadline = isInformationEvent ? 'Vielen Dank für Ihre Buchung' : 'Vielen Dank für Ihren Einkauf';

      return (
        <Section cssClasses={{'payment-success': true}}>
          <Container>
            <h1>{successHeadline}</h1>
            <p>Alle weiteren Details senden wir Ihnen per E-Mail zu.</p>
            <ion-button mode="ios" fill="clear">
              Zurück zu Systemica
              <ion-icon slot="end" name="chevron-forward" />
            </ion-button>
          </Container>
        </Section>
      );
    }


    return (
      <Host class={cssClassNames}>
        <Section>
          <Container>
            <h1>{name}</h1>
            {
              this.state === 'error' && (
                <systemica-panel color="error">
                  <ion-icon slot="icon" name="alert-circle" />
                  <p>
                    Der Bezahlvorgang konnte nicht erfolgreich durchgeführt werden und wurde abgebrochen. Sie können eine andere Zahlungsoption wählen oder es erneut mit der vorherigen Zahlungsoption versuchen. Sollte die Fehlermeldung weiter bestehen kontaktieren Sie uns.
                  </p>
                </systemica-panel>
              )
            }
            <form onSubmit={(event: SubmitEvent) => this.onFormSubmit(event)}>
              <div class="main">
                {
                  isBookable ? (
                    <Fragment>
                      {
                        isInformationEvent ? <systemica-info-event-form settings={settings} /> : <systemica-workshop-event-form settings={settings} />
                      }
                    </Fragment>
                  ) : (
                    <systemica-panel color="grey">
                      <ion-icon slot="icon" name="information-circle-outline" />
                      <div>
                        Die Veranstaltung kann nicht mehr gebucht werden.
                      </div>
                    </systemica-panel>
                  )
                }

              </div>
              <div class="aside">
                <EventPanel disableBooking event={this.event} />
                {
                  alternatives.length > 1 && (
                    <ion-button
                      id="alternative-days-overlay-trigger"
                      class="button-light"
                      type="button"
                      shape="round"
                      mode="ios"
                      expand="full"
                      onClick={(ev) => this.showAlternativeDays(ev)}
                    >
                      Alternative Terminoptionen
                      <ion-icon name="chevron-down-outline" />
                    </ion-button>
                  )
                }
                <ContactPanel />
              </div>
            </form>
          </Container>
        </Section>

      </Host>
    )

  }

}
