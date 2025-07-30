import { GermanText } from "@repo/utils";

const renderText = (text: string | React.ReactNode, isGermany: boolean) => {
    return isGermany ? <GermanText>{text}</GermanText> : text;
};

export { renderText };
