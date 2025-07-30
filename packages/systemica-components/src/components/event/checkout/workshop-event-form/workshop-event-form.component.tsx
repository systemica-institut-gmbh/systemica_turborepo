import { Component, h, Host, Prop, State } from '@stencil/core';
import { PaymentSettingsDto } from '../../../../api/APIClient';

@Component({
  tag: 'systemica-workshop-event-form',
  styleUrl: 'workshop-event-form.styles.scss',
  shadow: false
})
export class WorkshopEventFormComponent {

  @Prop() settings!: PaymentSettingsDto;

  @State() payment: 'paypal' | 'invoice' | 'credit-card' = 'paypal';
  @State() termsAgreed: boolean = false;
  @State() privacyAgreed: boolean = false;


  render() {

    const cssClassNames = {
      'systemica-workshop-event-form': true
    };

    const {payment, termsAgreed, privacyAgreed, settings: {privacyLink, termsLink}} = this;

    return (
      <Host class={cssClassNames}>
        <section>
          <h3>Rechnungsanschrift</h3>
          <ion-input
            class="full-width"
            name="company"
            mode="md"
            fill="outline"
            label="Praxis/Institut/Firma"
            labelPlacement="floating"
          />
          <ion-select
            name="salutation"
            interface="popover"
            mode="md"
            fill="outline"
            label="Anrede"
            labelPlacement="floating"
          >
            <ion-select-option value="Divers">Divers</ion-select-option>
            <ion-select-option value="Frau">Frau</ion-select-option>
            <ion-select-option value="Herr">Herr</ion-select-option>
          </ion-select>

          <ion-input
            name="title"
            mode="md"
            fill="outline"
            label="Titel"
            labelPlacement="floating"
          />

          <ion-input
            name="firstName"
            autocomplete="given-name"
            required
            mode="md"
            fill="outline"
            label="Vorname"
            labelPlacement="floating"
          />

          <ion-input
            name="lastName"
            autocomplete="family-name"
            required
            mode="md"
            fill="outline"
            label="Nachname"
            labelPlacement="floating"
          />

          <ion-input
            class="full-width"
            name="street"
            autocomplete="address-line1"
            required
            mode="md"
            fill="outline"
            label="Straße und Hausnummer"
            labelPlacement="floating"
          />

          <ion-input
            name="zipCode"
            autocomplete="postal-code"
            required
            mode="md"
            fill="outline"
            label="Postleitzahl"
            labelPlacement="floating"
          />

          <ion-input
            name="city"
            required
            mode="md"
            fill="outline"
            label="Ort"
            labelPlacement="floating"
          />

          <ion-input
            class="full-width"
            name="country"
            autocomplete="country-name"
            required
            mode="md"
            fill="outline"
            label="Land"
            labelPlacement="floating"
          />

          <ion-input
            name="email"
            type="email"
            autocomplete="email"
            required
            mode="md"
            fill="outline"
            label="E-Mail"
            labelPlacement="floating"
          />

        </section>
        <section>
          <h3>Zahlungsoptionen</h3>
          <ion-list mode="ios">
            <ion-radio-group name="payment" value="paypal" onIonChange={({detail: {value}}) => this.payment = value}>
              <ion-item>
                <ion-radio name="payment" value="paypal">
                  Paypal
                </ion-radio>
              </ion-item>
              <ion-item>
                <ion-radio name="payment" value="invoice">
                  Rechnung
                </ion-radio>
              </ion-item>
              <ion-item>
                <ion-radio name="payment" value="credit-card">
                  Kreditkarte
                </ion-radio>
              </ion-item>
            </ion-radio-group>
          </ion-list>
          {payment === 'paypal' && (
            <p class="full-width">Für die Zahlung über Paypal leiten wir Sie auf die Webseite von Paypal weiter. Im Anschluss an den Zahlugnsvorgang erhalten Sie eine Übersicht, bevor Sie die Bestellung verbindlich abschließen können.</p>
          )}
        </section>
        <section>
          <ion-list mode="md" lines="none">
            <ion-item>
              <ion-checkbox justify="start" labelPlacement="end" name="privacy" onIonChange={({ detail }) => this.privacyAgreed = detail.checked}>
                <div class="ion-text-wrap">Ich akzeptiere die <a href={privacyLink} onClick={(ev) => ev.stopPropagation()} target="_blank">Datenschutzbestimmungen</a>.
                </div>
              </ion-checkbox>
              <input type="checkbox" name="privacyAgreed" required checked={privacyAgreed} />
            </ion-item>
            <ion-item>
              <ion-checkbox justify="start" labelPlacement="end" name="tos"
                            onIonChange={({ detail }) => this.termsAgreed = detail.checked}>
                <div class="ion-text-wrap">Ich akzeptiere die <a href={termsLink} onClick={(ev) => ev.stopPropagation()} target="_blank">AGB</a>.</div>
              </ion-checkbox>
              <input type="checkbox" name="termsAgreed" required checked={termsAgreed} />
            </ion-item>
          </ion-list>
        </section>
        <section>
          <ion-button mode="ios" type="submit" shape="round">
            {payment === 'paypal' ? 'Weiter zu Paypal' : 'Kostenpflichtig buchen'}
          </ion-button>
        </section>
      </Host>
    )
  }

}
