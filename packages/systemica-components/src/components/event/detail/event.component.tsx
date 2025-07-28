import { Component, getAssetPath, h, Host, Prop, State} from '@stencil/core';
import {
   CurriculumWithWorkshopsDto,
  IndividualWorkshopDto,
  PublicCurriculaClient,
  PublicEventsClient,
} from '../../../api/APIClient';
import { Content, isEmptyContent } from '../../ui/content/content';
import { Container, Section } from '../../ui/layout/layout';
import {ContactPanel, EventPanel } from '../../panels/panels';
import { AnyEvent } from '../../../utils/types';
import { Store } from '../../../utils/state';
import { isMobile } from '../../../utils/utils';

@Component({
  tag: 'systemica-event',
  styleUrl: 'event.styles.scss',
})
export class EventComponent {

  private client = new PublicEventsClient();
  private curriculaClient = new PublicCurriculaClient();

  @Prop({mutable: true}) eventId: number = Store.state.eventId;
  @Prop({mutable: true}) curriculumId: number = Store.state.curriculumId;

  @State() event: IndividualWorkshopDto | CurriculumWithWorkshopsDto;

  @State() sameLocationAlternatives: AnyEvent[] = [];

  @State() otherLocationAlternatives: AnyEvent[] = [];

  async componentWillLoad() {
    await this.getData();
  }

  async getData() {

    if (this.eventId) {
      this.event = await this.client.getEvent(this.eventId) as AnyEvent;
    } else {
      this.event = await this.curriculaClient.getCurriculum(this.curriculumId);
    }
  }


  render() {

    const cssClassNames = {
      'systemica-event': true,
      'small': isMobile()
    }

    const {event} = this;

    const {
      header,
      introduction,
      showDays,
      name,
      text,
      faqs,
      subTitle,
      subText,
      documents,
      accreditationText,
      teaserPicture,
    } = event;

    const titlePictureUrl = teaserPicture ? teaserPicture.url : getAssetPath('/assets/images/event-title-picture.png');

    return (
      <Host class={cssClassNames}>
        {!isEmptyContent(header) && (
          <Section cssClasses={{'event-header': true}}>
            <Container>
              <Content data={header} />
            </Container>
          </Section>
        )}
        <Section cssClasses={{'event-title': true}}>
          <Container>
            <h1>{name}</h1>
            {!isEmptyContent(subTitle) && (
              <div class="event-subtitle">
                <Content data={subTitle} />
              </div>
            )}
            {!isEmptyContent(subText) && (
              <div class="event-subtext">
                <Content data={subText} />
              </div>
            )}
            <img src={titlePictureUrl}/>
          </Container>
        </Section>
        <Section>
          <Container cssClasses={{'event-main-content': true}}>
            <div class="main">
              <h2>{name}</h2>
              {!isEmptyContent(introduction) && <Content data={introduction} />}
              {showDays && [
                <h2>Termine</h2>,
                <systemica-event-widget event={event} />
              ]}
              {!isEmptyContent(text) && <Content data={text} />}
              {
                documents?.length > 0 && [
                  <h2>Downloads</h2>,
                  <systemica-downloads downloads={documents} />
                ]
              }
              {faqs?.length > 0 && [
                <h2>Häufig gestellte Fragen</h2>,
                <systemica-faq faqs={faqs} />
              ]}
            </div>
            <div class="aside">
              <EventPanel event={event} />
              {
                !isEmptyContent(accreditationText) && (
                  <systemica-panel color="primary">
                    <ion-icon slot="icon" name="information-circle" />
                    <Content data={accreditationText} />
                  </systemica-panel>
                )
              }
              <ContactPanel />
            </div>
          </Container>
        </Section>
      </Host>
    )

  }

}
