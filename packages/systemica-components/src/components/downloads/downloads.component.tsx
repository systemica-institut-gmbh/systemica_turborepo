import { Component, h, Host, Prop } from '@stencil/core';
import { DocumentDto } from '../../api/APIClient';

@Component({
  tag: 'systemica-downloads',
  styleUrl: 'downloads.styles.scss'
})
export class DownloadsComponent {

  @Prop() downloads: DocumentDto[] = [];


  render() {

    const cssClassNames = {
      'systemica-downloads': true
    };

    const {downloads} = this;

    return (
      <Host class={cssClassNames} role="list">
        {
          downloads.map((document) => {
            return (
              <div role="listitem" class="systemica-download">
                <div class="download-icon-wrapper">
                  <ion-icon name="document" />
                </div>
                <div class="download-text">
                  <div class="download-text-inner">
                    {document.name}
                  </div>
                </div>
                <ion-button mode="ios" fill="clear" href={document.url} download={document.name} target="_self">
                  <ion-icon slot="start" name="download-outline" />
                  <span>Download</span>
                </ion-button>
              </div>
            )
          })
        }
      </Host>
    )

  }

}
