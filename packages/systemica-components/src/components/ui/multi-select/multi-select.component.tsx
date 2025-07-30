import { Component, EventEmitter, Prop, Event, State, h } from '@stencil/core';
import { CheckboxCustomEvent } from '@ionic/core';
import { Store } from '../../../utils/state';

@Component({
  tag: 'systemica-multi-select',
  styleUrl: 'multi-select.styles.scss',
  shadow: false,
})
export class MultiSelectComponent {

  @Prop() value: any[];

  @Prop() options: {
    title: string;
    value: any;
  }[] = [];

  @Event() update: EventEmitter<any[]>;

  @State() internalValue: Set<any> = new Set<any>();

  componentWillLoad() {

    if (this.value) {
     this.internalValue = new Set(this.value);
    }
  }

  private handleChange({detail: {value, checked}}: CheckboxCustomEvent<any>) {
    if (checked && !this.internalValue.has(value)) {
      this.internalValue.add(value);
    } else {
      this.internalValue.delete(value);
    }

    this.update.emit(Array.from(this.internalValue));
  }


  render() {

    const {options, internalValue} = this;

    const cssClassNames = {
      'systemica-multi-select': true,
    }

    return (
      <ion-list mode="md" lines="none" class={cssClassNames}>
        {
          options.map((option) => {
            return (
              <ion-item>
                <ion-checkbox
                  label-placement="end"
                  checked={internalValue.has(option.value)}
                  value={option.value}
                  onIonChange={(event) => this.handleChange(event)}
                >
                  {option.title}
                </ion-checkbox>
              </ion-item>
            )
          })
        }
      </ion-list>
    )
  }

}
