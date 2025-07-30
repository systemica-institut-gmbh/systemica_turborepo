import { Component, forceUpdate, getAssetPath, h, Host, Listen, State, Element } from '@stencil/core';
import {
  FormFilesDto,
  Gender,
  HealthInsuranceStatus,
  IPatientSignupDto,
  LocationName,
  PatientSignupDto,
  PublicLocationsClient,
  PublicPatientsClient, TherapyType,
  TreatmentStatus,
} from '../../api/APIClient';
import { formatDateForInput } from '../../utils/utils';
import { IonInput } from '@ionic/core/components/ion-input';

enum PatientOnboardingStep {
  Initial = 'initial',
  Insurance = 'insurance',
  Privacy = 'privacy',
  Contact = 'contact',
  Availability = 'availability',
  Done = 'done',
  SUBMITTED = 'submitted',
  ERROR = 'error',
}

@Component({
  tag: 'systemica-patient-onboarding-form',
  styleUrl: 'patient-onboarding-form.styles.scss',
})
export class PatientOnboardingFormComponent {

  @Element() el!: HTMLElement;

  @State() step: PatientOnboardingStep = PatientOnboardingStep.Initial;

  @State() form: IPatientSignupDto = {
    acceptDataProtection: false,
    acceptTreatmentTerms: false,
    acceptEpaInformation: false,
    treatmentStatus: null,
    healthInsuranceStatus: null,
    locationId: null,
    firstName: null,
    lastName: null,
    street: null,
    houseNumber: null,
    email: null,
    phone: null,
    zipCode: null,
    city: null,
    birthDate: null,
    gender: null,
    therapistGender: null,
    language: null,
    remarks: null,
    availability: [],
    relaxationTechniques: null,
    therapyType: null,
    traumaSuspicion: null
  }


  private setForm(partial: Partial<typeof this.form>) {

    this.form = {
      ...this.form,
      ...partial,
    }
  }

  private locationsClient = new PublicLocationsClient();
  private patientsClient = new PublicPatientsClient();

  private locations: LocationName[] = [];
  private formFiles!: FormFilesDto;

  async componentWillLoad() {
    this.locations = await this.locationsClient.getLocations();
    this.formFiles = await this.patientsClient.getFormFiles();
  }


  private onIntermediaryStepSubmit(event: Event, nextStep: PatientOnboardingStep) {
    event.preventDefault();
    event.stopPropagation();

    if (nextStep === PatientOnboardingStep.Insurance) {

      if (this.form.treatmentStatus === null) return;

      if (this.form.treatmentStatus === TreatmentStatus.InProgress) {
        window.location.assign('https://app.systemica-institut.de/portal');
        return;
      }
    }

    if(nextStep === PatientOnboardingStep.Privacy && this.form.healthInsuranceStatus === null) {
      return;
    }

    if(nextStep === PatientOnboardingStep.Contact && !(this.form.acceptDataProtection && this.form.acceptTreatmentTerms)) {
      return;
    }

    if(nextStep === PatientOnboardingStep.Availability) {

      if (!this.form.locationId) {
        const element: HTMLIonSelectElement = this.el.querySelector('#locationId');
        element.focus();
        return;
      }

      if (this.form.gender === null || this.form.gender === undefined) {
        const element: HTMLIonSelectElement = this.el.querySelector('#gender');
        element.focus();
        return;
      }

    }

    this.step = nextStep;
  }

  private async signUpPatient(ev: Event) {
    ev.preventDefault();
    ev.stopPropagation();

    try {
      await this.patientsClient.signupAsPatient(new PatientSignupDto(this.form));
      this.step = PatientOnboardingStep.SUBMITTED;
    } catch (e) {
      this.step = PatientOnboardingStep.ERROR;
    }


  }

  private getStepTemplate(step: PatientOnboardingStep) {

    const { healthInsuranceStatus} = this.form;

    if (step === PatientOnboardingStep.Initial) {
      {

        const { treatmentStatus } = this.form;

        return (
          <form onSubmit={(ev) => this.onIntermediaryStepSubmit(ev, PatientOnboardingStep.Insurance)}>
            <div class='systemica-patient-onboarding-form-heading'>Herzlich willkommen in unserem Patient:innenportal
            </div>
            <div>Bitte wählen Sie eine der folgenden Optionen, um fortzufahren.</div>

            <ion-radio-group key='treatmentStatus' value={treatmentStatus} name='treatmentStatus'
                             allowEmptySelection={false}
                             onIonChange={({ detail: { value } }) => this.setForm({ treatmentStatus: value })}>
              <ion-list mode='ios'>
                <ion-item>
                  <div slot='start'>
                    <ion-icon name='time-outline' />
                  </div>
                  <ion-radio value={TreatmentStatus.New}>
                    <div class="ion-text-wrap">
                      Ich möchte eine Behandlung aufnehmen.
                    </div>
                  </ion-radio>
                </ion-item>
                <ion-item>
                  <div slot='start'>
                    <ion-icon src={getAssetPath('/assets/icons/clock-clockwise.svg')} />
                  </div>
                  <ion-radio value={TreatmentStatus.InProgress}>
                    <div class="ion-text-wrap">
                      Ich habe den Aufnahmeprozess bereits durchlaufen.
                    </div>
                  </ion-radio>
                </ion-item>
              </ion-list>
            </ion-radio-group>
            <div class='systemica-onboarding-form-actions'>
              <ion-button mode='ios' type='submit' shape='round'>
                Fortfahren
              </ion-button>
            </div>
          </form>
        );
      }
    } else if (step === PatientOnboardingStep.Insurance) {
      return (
        <form onSubmit={(ev) => this.onIntermediaryStepSubmit(ev, PatientOnboardingStep.Privacy)}>
          <div class='systemica-patient-onboarding-form-heading'>Herzlich willkommen in unserem Patient:innenportal
          </div>
          <div>Bitte wählen Sie eine der folgenden Optionen, um fortzufahren.</div>


          <ion-radio-group key='healthInsuranceStatus' value={healthInsuranceStatus} name='healthInsuranceStatus'
                           allowEmptySelection={false}
                           onIonChange={({ detail: { value } }) => this.setForm({ healthInsuranceStatus: value })}>
            <ion-list mode='ios'>
              <ion-item>
                <div slot='start'>
                  <ion-icon src={getAssetPath('/assets/icons/smiley.svg')} />
                </div>
                <ion-radio name='insuranceStatus' value={HealthInsuranceStatus.Public}>
                  <div class="ion-text-wrap">
                    Ich bin gesetzlich krankenversichert.
                  </div>
                </ion-radio>
              </ion-item>
              <ion-item>
                <div slot='start'>
                  <ion-icon src={getAssetPath('/assets/icons/handshake.svg')} />
                </div>
                <ion-radio name='insuranceStatus' value={HealthInsuranceStatus.Private}>
                  <div class="ion-text-wrap">
                    Ich bin privat krankenversichert.
                  </div>
                </ion-radio>
              </ion-item>
              <ion-item>
                <div slot='start'>
                  <ion-icon name="cash-outline" />
                </div>
                <ion-radio name='insuranceStatus' value={HealthInsuranceStatus.SelfPayer}>
                  <div class="ion-text-wrap">
                    Ich möchte als Selbstzahler:in kommen.
                  </div>
                </ion-radio>
              </ion-item>
              <ion-item>
                <div slot='start'>
                  <ion-icon name="medkit-outline" />
                </div>
                <ion-radio name='insuranceStatus' value={HealthInsuranceStatus.MedicalCare}>
                  <div class="ion-text-wrap">
                    Ich bin über die Heilfürsorge versichert.
                  </div>
                </ion-radio>
              </ion-item>
              <ion-item>
                <div slot='start'>
                  <ion-icon name="help-outline" />
                </div>
                <ion-radio name='insuranceStatus' value={HealthInsuranceStatus.Other}>
                  <div class="ion-text-wrap">
                    Ich habe einen anderen Kostenträger.
                  </div>
                </ion-radio>
              </ion-item>
            </ion-list>
          </ion-radio-group>
          <div class='systemica-onboarding-form-actions'>
            <ion-button type='button' class='button-light' mode='ios' shape='round'
                        onClick={() => this.step = PatientOnboardingStep.Initial}>
              Zurück
            </ion-button>
            <ion-button mode='ios' type='submit' shape='round'>
              Fortfahren
            </ion-button>
          </div>
        </form>
      );
    } else if (step === PatientOnboardingStep.Privacy) {
      {
        const {
          formFiles: { dataProtectionFile, treatmentTermsFile, epaInformationFile },
          form: { acceptTreatmentTerms, acceptDataProtection, acceptEpaInformation },
        } = this;

        return (
          <form onSubmit={(ev) => this.onIntermediaryStepSubmit(ev, PatientOnboardingStep.Contact)}>
            <div class='systemica-patient-onboarding-form-heading'>Bevor Sie loslegen</div>
            <div>
              Liebe Patient:innen,
              <br /><br />
              wir freuen uns, Sie in unserer Ambulanz begrüßen zu dürfen.
              <br /> <br />
              Wir sind eine sogenannte Bestellpraxis. Dies bedeutet, dass vereinbarte Termine bis spätestens 48 Stunden
              vor
              dem Termin kostenfrei abgesagt oder verschoben werden können.
              <br /><br />
              Nicht wahrgenommene oder versäumte Termine können nach §304 und §615 BGB in Rechnung gestellt werden. Das
              Ausfallhonorar beträgt beträgt 85,00 € zzgl. MwSt. für Therapie- und 65,00 € zzgl. MwSt. für
              Probatoriksitzungen und wird nicht durch Ihre Krankenkasse erstattet.
              <br /><br />
              Bitte lesen und akzeptieren Sie unsere <a class="text-primary" style={{textDecoration: 'none'}} target='_blank' download={dataProtectionFile.name} href={dataProtectionFile.url}>Hinweise zum Datenschutz</a> und
              unsere <a target='_blank' class="text-primary" style={{textDecoration: 'none'}} download={treatmentTermsFile.name} href={treatmentTermsFile.url}>Allgemeinen Behandlungsbedingungen</a> für Patient:innen, um fortzufahren.
            </div>
            <ion-list mode="md" lines="none">
              <ion-item>
                <ion-checkbox
                  name="privacy"
                  justify="start"
                  labelPlacement="end"
                  checked={acceptDataProtection}
                  onIonChange={({ detail: { checked } }) => this.setForm({ acceptDataProtection: checked })}
                >
                <div class="ion-text-wrap">
                  Ich akzeptiere die <a target="_blank"
                     download={dataProtectionFile.name}
                     href={dataProtectionFile.url}
                     onClick={(ev) => ev.stopPropagation()}
                  >
                    Datenschutzbestimmungen
                  </a>.
                </div>
                </ion-checkbox>
              </ion-item>
              <ion-item>
                <ion-checkbox
                  name="tos"
                  justify="start"
                  labelPlacement="end"
                  checked={acceptTreatmentTerms}
                  onIonChange={({ detail: { checked } }) => this.setForm({ acceptTreatmentTerms: checked })}
                >
                <div class="ion-text-wrap">
                  Ich akzeptiere die <a
                    target="_blank"
                    download={treatmentTermsFile.name}
                    href={treatmentTermsFile.url}
                    onClick={(ev) => ev.stopPropagation()}
                  >
                    Allgemeinen Behandlungsbedingungen
                  </a>.
                </div>
                </ion-checkbox>
              </ion-item>
              <ion-item>
                <ion-checkbox
                  justify="start"
                  labelPlacement="end"
                  name="epa"
                  checked={acceptEpaInformation}
                  onIonChange={({ detail: { checked } }) => this.setForm({ acceptEpaInformation: checked })}
                >
                  <div class="ion-text-wrap">
                    Ich habe die <a target="_blank" download={epaInformationFile.name} href={epaInformationFile.url} onClick={(ev) => ev.stopPropagation()}>Informationen zur elektronischen Patientenakte (ePA)</a> gelesen und bin damit einverstanden.
                  </div>
                </ion-checkbox>
              </ion-item>
            </ion-list>
            <div class="systemica-onboarding-form-actions">
              <ion-button type="button" class="button-light" mode="ios" shape="round"
                          onClick={() => this.step = PatientOnboardingStep.Insurance}>
                Zurück
              </ion-button>
              <ion-button disabled={!acceptTreatmentTerms || !acceptDataProtection || !acceptEpaInformation} mode="ios" type="submit"
                          shape="round">
                Fortfahren
              </ion-button>
            </div>

          </form>
        );
      }
    } else if (step === PatientOnboardingStep.Contact) {
      {
        const {
          locationId,
          gender,
          firstName,
          lastName,
          street,
          houseNumber,
          city,
          zipCode,
          birthDate,
          email,
          phone,
          therapistGender,
          language,
          remarks,
          traumaSuspicion,
          relaxationTechniques,
          therapyType
        } = this.form;

        return (
          <form onSubmit={(ev) => this.onIntermediaryStepSubmit(ev, PatientOnboardingStep.Availability)}>
            <div class='systemica-patient-onboarding-form-heading'>Kontaktinformationen</div>
            <div>
              Für welche unserer Ambulanzen möchten Sie aufgenommen werden?
            </div>
            <div class='form-fields'>
              <ion-select
                aria-required='true'
                value={locationId}
                onIonChange={({ detail: { value } }) => this.setForm({ locationId: value })}
                name='locationId'
                interface='popover'
                label="Standort"
                fill="outline"
                mode="md"
                id="locationId"
                labelPlacement="floating"
              >
                {
                  this.locations.map((location) => {
                    return <ion-select-option value={location.id}>{location.name}</ion-select-option>;
                  })
                }
              </ion-select>
            </div>
            <div>
              Wie können wir Sie kontaktieren? Bitte wählen Sie eine Rufnummer, bei der wir Ihnen eine Nachricht
              hinterlassen dürfen, insofern wir Sie nicht persönlich erreichen können.
            </div>
            <div class='form-fields'>

              <ion-select
                aria-required='true'
                value={gender}
                onIonChange={({ detail: { value } }) => this.setForm({ gender: value })}
                name='gender'
                interface='popover'
                id="gender"
                labelPlacement="floating"
                label="Geschlecht"
                mode="md"
                fill="outline"
              >
                <ion-select-option value={Gender.Diverse}>Divers</ion-select-option>
                <ion-select-option value={Gender.Female}>Weiblich</ion-select-option>
                <ion-select-option value={Gender.Male}>Männlich</ion-select-option>
              </ion-select>

              <span />

              <ion-input
                value={firstName}
                onInput={({ target: { value } }: any) => this.setForm({ firstName: value })}
                name='firstName'
                autocomplete='given-name'
                required
                label="Vorname"
                labelPlacement="floating"
                mode="md"
                fill="outline"
              />

              <ion-input
                value={lastName}
                onInput={({ target: { value } }: any) => this.setForm({ lastName: value })}
                name='lastName'
                autocomplete='family-name'
                required
                label="Nachname"
                labelPlacement="floating"
                mode="md"
                fill="outline"
              />


              <ion-input
                value={street}
                onInput={({ target: { value } }: any) => this.setForm({ street: value })}
                name='street'
                autocomplete='address-line1'
                label="Straße"
                labelPlacement="floating"
                mode="md"
                fill="outline"
                required
              />

              <ion-input
                value={houseNumber}
                onInput={({ target: { value } }: any) => this.setForm({ houseNumber: value })}
                name='houseNumber'
                autocomplete='address-line1'
                required
                label="Hausnummer"
                labelPlacement="floating"
                mode="md"
                fill="outline"
              />

              <ion-input
                value={zipCode}
                onInput={({ target: { value } }: any) => this.setForm({ zipCode: value })}
                name='zipCode'
                autocomplete='postal-code'
                required
                label="Postleitzahl"
                labelPlacement="floating"
                mode="md"
                fill="outline"
              />

              <ion-input
                value={city}
                onInput={({ target: { value } }: any) => this.setForm({ city: value })}
                name='city'
                required
                label="Ort"
                labelPlacement="floating"
                mode="md"
                fill="outline"
              />

              <ion-input
                type='date'
                value={formatDateForInput(birthDate)}
                onIonBlur={({ target }: any) => this.setForm({ birthDate: target.value ? new Date(target.value) : target.value })}
                name='birthDate'
                min={formatDateForInput(new Date(1900, 0, 1))}
                max={formatDateForInput(new Date())}
                required
                label="Geburtsdatum"
                labelPlacement="floating"
                mode="md"
                fill="outline"
              />

              <span />

              <ion-input
                value={email}
                onInput={({ target: { value } }: any) => this.setForm({ email: value })}
                type='email'
                name='city'
                required
                label="E-Mail"
                labelPlacement="floating"
                mode="md"
                fill="outline"
              />

              <ion-input
                value={phone}
                onInput={({ target: { value } }: any) => this.setForm({ phone: value })}
                type='tel'
                name='mobile'
                required
                label="Telefon"
                labelPlacement="floating"
                mode="md"
                fill="outline"
              />

            </div>
            <div>
              Die folgenden ergänzenden Angaben können uns dabei helfen Sie besser und schneller einzuschätzen.
              <br /><br />
              Haben Sie eine Präferenz für die Geschlechtsidentität Ihrer Therapeut:in?
            </div>
            <div class='form-fields'>
              <ion-select
                value={therapistGender}
                name='therapistGender'
                onIonChange={({ detail: { value } }) => this.setForm({ therapistGender: value })}
                interface='popover'
                label="Therapeut:innengeschlecht"
                labelPlacement="floating"
                mode="md"
                fill="outline"
                id="therapistGender"
              >
                <ion-select-option value={Gender.Diverse}>Eher divers</ion-select-option>
                <ion-select-option value={Gender.Female}>Eher weiblich</ion-select-option>
                <ion-select-option value={Gender.Male}>Eher männlich</ion-select-option>
              </ion-select>
            </div>
            <div>
              An welchen Therapiesettings sind Sie interessiert?
            </div>
            <div class='form-fields'>
              <ion-select
                value={therapyType}
                name='therapyType'
                onIonChange={({ detail: { value } }) => this.setForm({ therapyType: value })}
                interface='popover'
                label="Therapiesetting"
                labelPlacement="floating"
                mode="md"
                fill="outline"
                id="therapyType"
              >
                <ion-select-option value={TherapyType.Individual}>Einzeltherapie</ion-select-option>
                <ion-select-option value={TherapyType.Group}>Gruppentherapie</ion-select-option>
                <ion-select-option value={TherapyType.Both}>Einzel- und Gruppentherapie</ion-select-option>
              </ion-select>
            </div>
            <div>
              Sind Sie interessiert Techniken zur Stressreduktion (Progressive Relaxation und Autogenes Training) zu erlernen?
            </div>
            <div class='form-fields'>
              <ion-select
                value={relaxationTechniques}
                name='relaxationTechniques'
                onIonChange={({ detail: { value } }) => this.setForm({ relaxationTechniques: value })}
                interface='popover'
                label="Auswählen"
                labelPlacement="floating"
                mode="md"
                fill="outline"
                id="relaxationTechniques"
              >
                <ion-select-option value={true}>Ja</ion-select-option>
                <ion-select-option value={false}>Nein</ion-select-option>
              </ion-select>
            </div>
            <div>
              Haben Sie traumatische Erfahrungen gemacht, die nicht erfolgreich bewältigt wurden (unerwünschtes Erinnern,  Wiedererleben der traumatischen Situation in Alltag und Träumen, Vermeidung, Unruhe, Reizbarkeit, Schlafstörungen, soziale Abschottung, emotionale Taubheit)?
            </div>
            <div class='form-fields'>
              <ion-select
                value={traumaSuspicion}
                name='traumaSuspicion'
                onIonChange={({ detail: { value } }) => this.setForm({ traumaSuspicion: value })}
                interface='popover'
                label="Auswählen"
                labelPlacement="floating"
                mode="md"
                fill="outline"
                id="traumaSuspicion"
              >
                <ion-select-option value={true}>Ja</ion-select-option>
                <ion-select-option value={false}>Nein</ion-select-option>
              </ion-select>
            </div>
            <div>
              Wünschen Sie eine Behandlung in einer anderen Sprache?
            </div>
            <div class='form-fields'>
              <ion-input
                value={language}
                onInput={({ target: { value } }: any) => this.setForm({ language: value })}
                name='language'
                label="Wunschsprache"
                labelPlacement="floating"
                mode="md"
                fill="outline"
              />
            </div>
            <div>
              Möchten Sie uns sonst noch etwas mitteilen?
            </div>
            <div style={{ margin: '24px 0' }}>
              <ion-textarea
                fill='outline'
                label='Anmerkungen'
                mode='md'
                labelPlacement='floating'
                value={remarks}
                onIonChange={({ detail: { value } }) => this.setForm({ remarks: value })} name='message'
                autoGrow={true} rows={3}
              />
            </div>
            <div class='systemica-onboarding-form-actions'>
              <ion-button type='button' class='button-light' mode='ios' shape='round'
                          onClick={() => this.step = PatientOnboardingStep.Privacy}>
                Zurück
              </ion-button>
              <ion-button mode='ios' type='submit' shape='round'>
                Fortfahren
              </ion-button>
            </div>
          </form>
        );
      }
    } else if (step === PatientOnboardingStep.Availability) {
      {
        const { availability } = this.form;

        const availabilityStyles = {
          width: '1em',
          height: '1em',
          color: 'var(--systemica-primary-contrast)',
          padding: '0 2px',
          background: 'var(--systemica-primary)',
          display: 'inline-flex',
          verticalAlign: 'middle',
        };

        return (
          <form onSubmit={(ev) => this.onIntermediaryStepSubmit(ev, PatientOnboardingStep.Done)}>
            <div class='systemica-patient-onboarding-form-heading'>Auswahl möglicher Therapiezeiten</div>
            <div>
              Bitte geben Sie in der unteren Wochenübersicht für Sie regelmäßig mögliche Therapiezeiten an. Eine
              Behandlungseinheit dauert in der Regel ca. 50 Minuten.<br />
              Sie können zwischen passt mir sehr gut <span style={availabilityStyles}><ion-icon
              src={getAssetPath('/assets/icons/checks.svg')} /></span> und wenn es sein muss <span
              style={{ ...availabilityStyles, background: 'var(--systemica-primary-lighter)' }}><ion-icon
              src={getAssetPath('/assets/icons/check.svg')} /></span> wählen.
            </div>
            <systemica-availability-picker value={availability}
                                           onValueChange={({ detail }) => this.setForm({ availability: detail })} />
            <div class='systemica-onboarding-form-actions'>
              <ion-button class='button-light' mode='ios' shape='round'
                          onClick={() => this.step = PatientOnboardingStep.Contact}>
                Zurück
              </ion-button>
              <ion-button mode='ios' type='submit' shape='round'>
                Fortfahren
              </ion-button>
            </div>
          </form>
        );
      }
    } else if (step === PatientOnboardingStep.ERROR || step === PatientOnboardingStep.Done) {
      {
        const {form: { email: patientEmail } } = this;

        return (
          <form onSubmit={(ev) => this.signUpPatient(ev)}>
            <div class='systemica-patient-onboarding-form-heading'>Vielen Dank für Ihre Angaben</div>
            <div>
              Bevor wir Sie als Neupatient:in aufnehmen können, möchten wir Sie bitten die Aufnahme zu bestätigen. Wir
              haben
              Ihnen hierzu eine Email an <strong>{patientEmail}</strong> zugeschickt. Bitte prüfen Sie auch Ihren Spam-Ordner, falls
              Sie
              die Email nicht auf Anhieb finden.
              <br />
              <br />

              Anschließend möchten wir Sie bitten den Psyscreen® zu absolvieren. Der Psyscreen® ist eine
              fragebogengestützte
              Testdiagnostik, die es uns ermöglicht unseren Behandlungserfolg zu verbessern.
              <br />
              <br />
              Die Bearbeitung des Fragebogens wird ca. 1-2 Stunden in Anspruch nehmen. Da die Fragen unserer
              Vorbereitung
              Ihrer therapeutischen Sitzungen dienen, bitten wir Sie die Fragen sorgfältig und in Ruhe zu beantworten.
              Sie
              können den Fragebogen jederzeit pausieren und später fortsetzen.
              <br />
              <br />

              Nachdem Sie den Fragebogen abgeschlossen haben, nehmen wir Sie auf die Warteliste auf.
              Unsere Therapeut:innen werden Sie bei freier Behandungskapazität dann für eine Terminvereinbarung kontaktieren.

              <br />
              <br />
            </div>

            {
              step === PatientOnboardingStep.ERROR && (
                <div>
                  <systemica-panel color='error'>
                    <ion-icon slot='icon' name='alert-circle-outline' />
                    Bei der Übermittlung Ihrer Daten ist ein Fehler aufgetreten.<br />
                    Bitte versuchen Sie es erneut.
                  </systemica-panel>
                  <br />
                </div>

              )
            }

            <div class='systemica-onboarding-form-actions'>
              <ion-button type='button' class='button-light' mode='ios' shape='round'
                          onClick={() => this.step = PatientOnboardingStep.Availability}>
                Zurück
              </ion-button>
              <ion-button mode='ios' type='submit' shape='round'>
                Neuaufnahme abschließen
              </ion-button>
            </div>
          </form>
        );
      }
    } else if (step === PatientOnboardingStep.SUBMITTED) {
      {
        return (
          <div>
            <systemica-panel color='primary'>
              <ion-icon slot='icon' name='checkmark-circle-outline' />
              Sie haben es fast geschafft. Wir haben Ihnen eine Email an das von Ihnen hinterlegte Emailpostfach
              zugesendet.
              Bitte bestätigen Sie die gewünschte Aufnahme als Neupatient:in mit einem Klick auf den Button, der Ihnen
              in
              der zugeschickten Email angezeigt wird.
              <br />
              <br />
              Sie können dieses Fenster nun schließen.
            </systemica-panel>
          </div>
        );
      }
    }

  }


  render() {

    const {step} = this;

    const cssClassNames = {
      'systemica-patient-onboarding-form': true,
    }

    return (
      <Host class={cssClassNames}>
        {this.getStepTemplate(step)}
      </Host>
    )
  }

}
