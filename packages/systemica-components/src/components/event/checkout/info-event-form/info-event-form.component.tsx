import { Component, h, Host, Prop, State } from '@stencil/core';
import { PaymentSettingsDto } from '../../../../api/APIClient';

@Component({
  tag: 'systemica-info-event-form',
  styleUrl: 'info-event-form.styles.scss',
})
export class InfoEventFormComponent {

  @Prop() settings!: PaymentSettingsDto;

  @State() value: {[key: string]: any} = {};
  @State() privacyAgreed: boolean = false;

  render() {

    const cssClassNames = {
      'systemica-info-event-form': true
    };

    const {privacyAgreed, settings: {privacyLink}} = this;

    return (
      <Host class={cssClassNames}>
        <section>
          <h3>Persönliche Angaben</h3>
          <ion-input
            name="firstName"
            autocomplete="given-name"
            required
            label="Vorname"
            fill="outline"
            mode="md"
            labelPlacement="floating"
          />
          <ion-input
            name="lastName"
            autocomplete="family-name"
            required
            label="Nachname"
            fill="outline"
            mode="md"
            labelPlacement="floating"
          />
          <ion-input
            name="email"
            autocomplete="email"
            required
            type="email"
            label="E-Mail"
            fill="outline"
            mode="md"
            labelPlacement="floating"
          />
        </section>
        <section>
          <h3>Ergänzende Angaben (optional)</h3>
          <ion-input
            name="universityLocation"
            autocomplete="off"
            label="Hochschulstandort"
            fill="outline"
            mode="md"
            labelPlacement="floating"
          />
          <ion-input
            name="wishStart"
            autocomplete="off"
            label="Wunschbeginn"
            fill="outline"
            mode="md"
            labelPlacement="floating"
          />
          <ion-textarea
            name="message"
            autoGrow={true}
            rows={3}
            label="Ihre Nachricht"
            fill="outline"
            mode="md"
            labelPlacement="floating"
          />
        </section>
        <section>
          <ion-list mode="md" lines="none">
            <ion-item>
              <ion-checkbox justify="start" labelPlacement="end" name="privacy"
                            onIonChange={({ detail }) => this.privacyAgreed = detail.checked}>
                <div class="ion-text-wrap">Ich akzeptiere die <a href={privacyLink} onClick={(ev) => ev.stopPropagation()} target="_blank">Datenschutzbestimmungen</a>.
                </div>
              </ion-checkbox>
              <input type="checkbox" name="privacyAgreed" required checked={privacyAgreed} />
            </ion-item>
          </ion-list>

        </section>
        <section>
          <ion-button type="submit" shape="round" mode="ios">
            Anmelden
          </ion-button>
        </section>
      </Host>
    )
  }

}
