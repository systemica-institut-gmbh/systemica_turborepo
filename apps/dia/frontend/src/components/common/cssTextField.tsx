import { TextField, styled, TextFieldProps } from "@mui/material";
import { themeColors } from "@constants/colorCodes";

type CssTextFieldProps = TextFieldProps & {
    focusColor?: string;
};

const CssTextField = styled(TextField, {
    shouldForwardProp: (prop: string) => prop !== "focusColor",
})<CssTextFieldProps>(({ focusColor }) => ({
    // input label when focused
    "& label.Mui-focused": {
        color: focusColor || themeColors.PrimaryColor,
    },
    // focused color for input with variant='standard'
    "& .MuiInput-underline:after": {
        borderBottomColor: focusColor || themeColors.PrimaryColor,
    },
    // focused color for input with variant='filled'
    "& .MuiFilledInput-underline:after": {
        borderBottomColor: focusColor || themeColors.PrimaryColor,
    },
    // focused color for input with variant='outlined'
    "& .MuiOutlinedInput-root": {
        "&.Mui-focused fieldset": {
            borderColor: focusColor || themeColors.PrimaryColor,
        },
    },
}));

// Type assertion to help TypeScript understand the component type
const TypedCssTextField = CssTextField as typeof TextField;

export type { CssTextFieldProps };

export default TypedCssTextField;