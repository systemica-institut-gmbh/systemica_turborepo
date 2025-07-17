import JoditEditor from "@ui-mui/joditEditor";
import { useFormContext } from "react-hook-form";
import { Grid } from "@mui/material";
import TextField from "@ui-mui/textField";
import { SelfDeclarationFormData } from "@app-types/forms";
import { themeColors } from "@constants/colorCodes";

const SelfDeclaration = () => {
  const {
    register,
    control,
    formState: { errors },
  } = useFormContext<SelfDeclarationFormData>();

  const joditConfig = {
    placeholder:
      "Begründung, warum die Doku nicht erbracht wurde und auch nicht mehr beibringbar ist. Bitte beachte keinen personenidentifizierenden Merkmale zu erwähnen. Anerkennungsbescheide der Krankenkasse, eine Äußerung des Gutachters, PTV-1/..-Formulare oder dergleichen von fremden Institutionen können nicht durch eine Selbsterklärung ersetzt werden.*",
    readonly: false,
    toolbarAdaptive: false,
    buttons: ["bold", "italic", "underline", "|", "ul", "ol", "|", "link", "table"],
    statusbar: false,
  };

  return (
    <>
      <Grid container spacing={[4, 4, 2]} sx={{ mt: 4 }}>
        <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }}>
          <TextField
            className="pedding-0"
            sx={{ pl: 1 }}
            fullWidth
            type="text"
            focusColor={themeColors.PrimaryColor}
            label="Patient:innenchiffre*"
            variant="outlined"
            {...register("patientCode", { required: true })}
            errorObject={errors?.patientCode}
          />
          {errors?.patientCode && <span className="validationErr ml-2">Dieses Feld ist ein Pflichtfeld</span>}
        </Grid>
        <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }}>
          <TextField
            className="pedding-0"
            sx={{ pr: 1 }}
            fullWidth
            type="text"
            focusColor={themeColors.PrimaryColor}
            label="Fehlendes Dokument*"
            variant="outlined"
            {...register("missingDocument", { required: true })}
            errorObject={errors?.missingDocument}
          />
          {errors?.missingDocument && <span className="validationErr ml-2">Dieses Feld ist ein Pflichtfeld</span>}
        </Grid>
      </Grid>
      <Grid container sx={{ mt: 4 }}>
        <Grid size={12}
          sx={{
            pl: 0,
            pr: 0,
            '@media (min-width:1025px)': {
              pl: 1,
              pr: 1,
            },
          }}>
          <JoditEditor
            name="justification"
            control={control}
            config={joditConfig}
            required={true}
          />
        </Grid>
      </Grid>
    </>
  );
};

export default SelfDeclaration;