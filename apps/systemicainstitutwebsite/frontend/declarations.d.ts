declare namespace JSX {
    interface IntrinsicElements {
        "systemica-calendar": any;
        "systemica-calendar-info": any;
        "systemica-next-event-widget": any;
        "systemica-highlights": any;
        "systemica-info-event-widget": any;
        "systemica-affiliations": any;
        "systemica-event": any;
        "systemica-checkout": any;
    }
}

declare interface NodeRequire {
    context(directory: string, useSubdirectories?: boolean, regExp?: RegExp): __WebpackModuleApi.RequireContext;
}
