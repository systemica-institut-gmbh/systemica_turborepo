import React, { useContext } from "react";
import { FormContext } from "@context/forms.context";
import { Grid } from "@mui/material";
import TextField from "@ui-mui/textField";
import Select from "@ui-mui/select";
import JoditEditor from "@ui-mui/joditEditor";
import { useFormContext, Controller } from "react-hook-form";
import { IndividualCertificateFormData, addressOptions } from "@app-types/forms";
import { themeColors } from "@constants/colorCodes";

const IndividualCertificate: React.FC = () => {
    const { state, dispatch } = useContext(FormContext);
    const {
        register,
        control,
        setValue,
        formState: { errors },
    } = useFormContext<IndividualCertificateFormData>();

    const joditConfig = {
        placeholder: "Ihr Wunschtext",
        readonly: false,
        toolbarAdaptive: false,
        buttons: [
            "bold",
            "italic",
            "underline",
            "|",
            "ul",
            "ol",
            "|",
            "link",
            "table",
        ],
        statusbar: false,
    };

    return (
        <>
            <Grid container spacing={[4, 4, 2]} sx={{ mt: 4 }}>
                <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }}>
                    <Controller
                        name="subject"
                        control={control}
                        rules={{ required: "Dieses Feld ist ein Pflichtfeld" }}
                        render={({ field, fieldState }) => (
                            <TextField
                                {...field}
                                className="pedding-0"
                                sx={{ pl: 1, pr: 1 }}
                                fullWidth
                                type="text"
                                focusColor={themeColors.PrimaryColor}
                                label="Betreff*"
                                variant="outlined"
                                errorObject={fieldState.error}
                            />
                        )}
                    />
                </Grid>
            </Grid>

            <Grid container spacing={[4, 4, 2]} sx={{ mt: 4 }}>
                <Grid size={12}>
                    <Select
                        name="address"
                        label="Ansprache (Sehr geehrte/ Sehr geehrter)*"
                        options={addressOptions}
                        value={state?.controlledValues?.address || ""}
                        required={true}
                        errorObject={errors?.address}
                        focusColor={themeColors.PrimaryColor}
                        register={register}
                        control={control}
                        setValue={setValue}
                        dispatch={dispatch}
                        state={state}
                        controlledValuesKey="address"
                    />
                </Grid>
            </Grid>

            <Grid container spacing={[4, 4, 2]} sx={{ mt: 4 }}>
                <Grid size={{ xs: 12 }} className="pedding-0" sx={{ pl: 1, pr: 1 }}>
                    <JoditEditor
                        name="customText"
                        control={control}
                        config={joditConfig}
                        required={true}
                    />
                </Grid>
            </Grid>
        </>
    );
};

export default IndividualCertificate; 