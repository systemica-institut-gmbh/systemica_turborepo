import { Component, h, Host, State } from '@stencil/core';
import {HighlightDto, PublicHighlightsClient } from '../../../../api/APIClient';

@Component({
  tag: 'systemica-highlights',
  styleUrl: 'highlights.styles.scss'
})
export class HighlightsComponent {


  @State() highlights: HighlightDto[] = [];

  private client = new PublicHighlightsClient();

  async componentWillLoad() {
    this.highlights = await this.client.getHighlights();
  }

  render() {

    const {highlights} = this;

    const cssClassNames = {
      'systemica-highlights': true
    };

    return (
      <Host class={cssClassNames} role="list">
        {
          highlights.map((highlight) => {

            const {name, detailsUrl, isNew, isAlmostFull} = highlight;

            const showIsNew = !isAlmostFull && isNew;


            return (
              <a href={detailsUrl} role="listitem">
                <div class="highlight-header">
                  <div class={{ 'highlight-name': true}}>{name}</div>
                  {showIsNew && <span class="badge-new">Neu</span>}
                  {isAlmostFull && <span class="badge-almost-full">Wenig Plätze</span>}
                </div>
                <div class="highlight-teaser">
                  Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet.
                </div>
              </a>
            )
          })
        }
      </Host>
    )

  }


}
