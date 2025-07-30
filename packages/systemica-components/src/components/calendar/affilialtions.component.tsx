import { Component, h, Host, State } from '@stencil/core';
import { AffiliationDto, PublicAffiliationsClient } from '../../api/APIClient';

@Component({
  tag: 'systemica-affiliations',
  styleUrl: 'affiliations.styles.scss'
})
export class AffilialtionsComponent {

  @State() affiliations: AffiliationDto[] = [];

  private client = new PublicAffiliationsClient();

  async componentWillLoad() {

    const {items} = await this.client.getAffiliations(1, 999);
    this.affiliations = items;

  }

  render() {

    const {affiliations} = this;

    const cssClassNames = {
      'systemica-affiliations': true
    };



    return (
      <Host class={cssClassNames}>
        {
          affiliations.map((affiliation) => {

            const url = new URL(window.location.href);
            url.searchParams.set('affiliationId', affiliation.id.toString());

            return (
              <a href={url.toString()} class="systemica-affiliation">
                <img class="affiliation-picture" src={affiliation.picture.url} alt={affiliation.picture.name} />
                <div class="affiliation-name">
                  {affiliation.name}
                </div>
              </a>
            )
          })
        }
      </Host>
    )

  }

}
