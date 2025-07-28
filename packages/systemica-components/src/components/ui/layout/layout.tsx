import { FunctionalComponent, h } from '@stencil/core';
import { CssClassMap } from '@ionic/core';

export interface SectionProps {
  cssClasses?: CssClassMap;
}

export const Section: FunctionalComponent<SectionProps> = ({cssClasses}, children) => {

  cssClasses = cssClasses ?? {};

  const cssClassNames = {
    'systemica-section': true,
    ...cssClasses
  };

  return (
    <section class={cssClassNames}>
      {children}
    </section>
  )
}

export interface ContainerProps {
  cssClasses?: CssClassMap;
}

export const Container: FunctionalComponent<ContainerProps> = ({cssClasses}, children) => {

  cssClasses = cssClasses ?? {};

  const cssClassNames = {
    'systemica-container': true,
    ...cssClasses
  };

  return (
    <div class={cssClassNames}>
      {children}
    </div>
  )
}
