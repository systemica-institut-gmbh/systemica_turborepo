import { Component, getAssetPath, h, Host } from '@stencil/core';

@Component({
  tag: 'systemica-patient-onboarding',
  styleUrl: 'patient-onboarding.styles.scss',
})
export class PatientOnboarding {


  render() {


    const cssClassNames = {
      'systemica-patient-onboarding': true,
    }


    return (
      <Host class={cssClassNames}>
        <div class="systemica-onboarding-inner">
          <div class="systemica-onboarding-aside">
            <img src={getAssetPath('/assets/images/UserSquare.png')} />
            <div class="systemica-onboarding-header-column">
              <div class="systemica-onboarding-aside-heading">
                Patient:innenportal
              </div>
              <div>
                Unser Patient:innenportal dient zur Neuaufnahme und Kommunikation während Ihrer Behandlung.
              </div>
            </div>

            <div style={{'flex': '1'}} />
            <div class="systemica-onboarding-header-column">
              <div>
                Bei Fragen können Sie uns telefonisch kontaktieren.
              </div>
              <ion-button mode="ios" fill="clear" href="tel:073171886242">
                <ion-icon slot="start" src={getAssetPath('/assets/icons/phone.svg')} />
                0731 718 862 42
              </ion-button>
            </div>
          </div>
          <div class="systemica-onboarding-main">
            <systemica-patient-onboarding-form />
          </div>
        </div>
      </Host>
    )


  }

}
