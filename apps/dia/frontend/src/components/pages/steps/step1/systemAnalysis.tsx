import { Grid, Typography } from "@mui/material";
import CssTextField from "@components/common/cssTextField";

const SystemAnalysisStep1 = () => {
  const boxStyleConfig = (minHeight: string) => {
    return {
      "& legend": { display: "none" },
      "& textarea": {
        resize: "none",
        minHeight: minHeight,
        color: "#6F7680",
        fontFamily: "Inter",
        fontSize: "14px",
        fontStyle: "normal",
        fontWeight: 400,
        lineHeight: "26px",
        flexGrow: 1,
      },
      "& input": {
        textAlign: "center",
      },
      "& .MuiInputBase-multiline": {
        borderRadius: "6px",
        paddingLeft: "11px",
        paddingRight: "12px",
        paddingBottom: "12px",
      },
    };
  };
  return (
    <>
      <Grid container>
        <Grid
          size={{ xs: 12, sm: 6, md: 6, xl: 6 }}
          className='pedding-0'
          sx={{ pl: 1, pr: 1 }}
        >
          <Typography
            sx={{
              ml: 0,
              mt: 3,
              fontWeight: 700,
              fontSize: 20,
              lineHeight: 1.6,
              color: "#363F4A",
              fontFamily: "Metropolis",
              fontStyle: "normal",
            }}
          >
            Instruktion
          </Typography>
        </Grid>
      </Grid>
      <Grid container>
        <Grid size={{ xs: 12, sm: 10, md: 9, xl: 9 }}>
          <Typography
            className='pedding-0'
            sx={{
              pl: 1,
              pr: 1,
              mt: 2,
              fontWeight: 400,
              fontSize: 18,
              color: "#6F7680",
              fontFamily: "Inter",
              fontStyle: "normal",
              lineHeight: 1.6,
            }}
          >
            Bitte füllen Sie die folgenden Felder gewissenhaft und sorgsam aus.
            Bitte lassen Sie sich ausreichend Zeit und beantworten Sie die
            Fragen so ausführlich und vollständig, wie Ihnen möglich.
          </Typography>
        </Grid>
      </Grid>

      <Grid container>
        <Grid
          size={{ xs: 12, sm: 6, md: 6, xl: 6 }}
          className='pedding-0'
          sx={{ pl: 1, pr: 1, pt: 1 }}
        >
          <Typography
            sx={{
              ml: 0,
              mt: 3,
              fontWeight: 700,
              fontSize: 20,
              lineHeight: 1.6,
              color: "#363F4A",
              fontFamily: "Metropolis",
              fontStyle: "normal",
            }}
          >
            Kontextfaktoren
          </Typography>
        </Grid>
      </Grid>
      <Grid container>
        <Grid size={{ xs: 12, sm: 10, md: 9, xl: 9 }}>
          <Typography
            className='pedding-0'
            sx={{
              pl: 1,
              pr: 1,
              mt: 2,
              fontWeight: 400,
              fontSize: 18,
              color: "#6F7680",
              fontFamily: "Inter",
              fontStyle: "normal",
              lineHeight: 1.6,
            }}
          >
            Bei Kontextfaktoren handelt es sich um Ihre aktuelle Lebenswelt und
            Ihr unmittelbares Umfeld (bspw. Wohnen, Arbeit, Beziehungen, etc.).
          </Typography>
        </Grid>
      </Grid>
      <Grid
        container
        spacing={0}
        sx={{ pt: 3, gap: 1.5 }}
        className='systemanMainGrid'
      >
        <Grid
          size={{ xs: 12, sm: 4, md: 3, xl: 3 }}
          className='md:text-left xs:text-left sm:text-left'
        >
          <div className='flex-col justify-start items-center inline-flex gap-3 w-full'>
            <div
              className='placeholder-input-container w-full'
              style={{ display: "flex", flexDirection: "column" }}
            >
              <CssTextField
                disabled
                sx={boxStyleConfig("105px")}
                type='text'
                multiline
                className='w-full multilinecls40'
                name='Kontextfaktoren1'
                value='Mit meiner Freundin in gemeinsamer Mietwohnung in Ulm.'
              />
              <div className={`custom-placeholder input-has-value`}>
                Wo wohnen Sie?
              </div>
            </div>
          </div>
        </Grid>
        <Grid
          size={{ xs: 12, sm: 4, md: 3, xl: 3 }}
          className='md:text-left xs:text-left sm:text-left'
        >
          <div className='flex-col justify-start items-center inline-flex gap-3 w-full'>
            <div
              className='placeholder-input-container w-full'
              style={{ display: "flex", flexDirection: "column" }}
            >
              <CssTextField
                disabled
                sx={boxStyleConfig("105px")}
                type='text'
                multiline
                className='w-full multilinecls40'
                name='Kontextfaktoren2'
                value='Krankenpfleger an der Uniklinik'
              />
              <div className={`custom-placeholder input-has-value`}>
                Was arbeiten Sie?
              </div>
            </div>
          </div>
        </Grid>
        <Grid
          size={{ xs: 12, sm: 4, md: 3, xl: 3 }}
          className='md:text-left xs:text-left sm:text-left'
        >
          <div className='flex-col justify-start items-center inline-flex gap-3 w-full'>
            <div
              className='placeholder-input-container w-full'
              style={{ display: "flex", flexDirection: "column" }}
            >
              <CssTextField
                disabled
                sx={boxStyleConfig("85px")}
                type='text'
                multiline
                className='w-full multilinecls60'
                name='Kontextfaktoren3'
                value='Kolleg:innen, Patient:innen, Ärzte und Ärztinnen'
              />
              <div className={`custom-placeholder input-has-value`}>
                Mit welchen Menschen haben Sie zu tun?
              </div>
            </div>
          </div>
        </Grid>
      </Grid>

      <Grid container>
        <Grid
          size={{ xs: 12, sm: 6, md: 6, xl: 6 }}
          className='pedding-0'
          sx={{ pl: 1, pr: 1, pt: 1 }}
        >
          <Typography
            sx={{
              ml: 0,
              mt: 3,
              fontWeight: 700,
              fontSize: 20,
              lineHeight: 1.6,
              color: "#363F4A",
              fontFamily: "Metropolis",
              fontStyle: "normal",
            }}
          >
            Belastende Faktoren
          </Typography>
        </Grid>
      </Grid>
      <Grid container>
        <Grid size={{ xs: 12, sm: 10, md: 9, xl: 9 }}>
          <Typography
            className='pedding-0'
            sx={{
              pl: 1,
              pr: 1,
              mt: 2,
              fontWeight: 400,
              fontSize: 18,
              color: "#6F7680",
              fontFamily: "Inter",
              fontStyle: "normal",
              lineHeight: 1.6,
            }}
          >
            Bei belastenden Faktoren handelt es sich um „aktuelle belastende
            Faktoren und Aspekte“, „auslösende Umstände“ sowie „frühere
            Belastungen“.
          </Typography>
        </Grid>
      </Grid>
      <Grid
        container
        spacing={0}
        sx={{ pt: 3, gap: 1.5 }}
        className='systemanMainGrid'
      >
        <Grid
          size={{ xs: 12, sm: 4, md: 3, xl: 3 }}
          className='md:text-left xs:text-left sm:text-left'
        >
          <div className='flex-col justify-start items-center inline-flex gap-3 w-full'>
            <div
              className='placeholder-input-container w-full'
              style={{ display: "flex", flexDirection: "column" }}
            >
              <CssTextField
                disabled
                sx={boxStyleConfig("85px")}
                type='text'
                multiline
                className='w-full multilinecls60'
                name='BelastendeFaktoren1'
                value='Panikattacken vor Dienstbeginn, körperliche Anspannung, starke Verspannungen, kaum noch Zeit für Dinge, die mir eigentlich Spaß machen, zu große Verantwortung bei Nachdiensten, teils alleine'
              />
              <div className={`custom-placeholder input-has-value`}>
                Bitte benennen Sie aktuelle Belastungen.
              </div>
            </div>
          </div>
        </Grid>
        <Grid
          size={{ xs: 12, sm: 4, md: 3, xl: 3 }}
          className='md:text-left xs:text-left sm:text-left'
        >
          <div className='flex-col justify-start items-center inline-flex gap-3 w-full'>
            <div
              className='placeholder-input-container w-full'
              style={{ display: "flex", flexDirection: "column" }}
            >
              <CssTextField
                disabled
                sx={boxStyleConfig("157px")}
                type='text'
                multiline
                className='w-full multilinecls60'
                name='BelastendeFaktoren2'
                value='Versetzung auf neue Station, mehr Verantwortungsübertragung'
              />
              <div className={`custom-placeholder input-has-value`}>
                Bitte benennen Sie auslösende Umstände.
              </div>
            </div>
          </div>
        </Grid>
        <Grid
          size={{ xs: 12, sm: 4, md: 3, xl: 3 }}
          className='md:text-left xs:text-left sm:text-left'
        >
          <div className='flex-col justify-start items-center inline-flex gap-3 w-full'>
            <div
              className='placeholder-input-container w-full'
              style={{ display: "flex", flexDirection: "column" }}
            >
              <CssTextField
                disabled
                sx={boxStyleConfig("157px")}
                type='text'
                multiline
                className='w-full multilinecls60'
                name='BelastendeFaktoren3'
                value='Als ich 15 Jahre alt war, hat sich ein Freund aus unserer Freundesgruppe suizidiert'
              />
              <div className={`custom-placeholder input-has-value`}>
                Bitte benennen Sie frühere Belastungen.
              </div>
            </div>
          </div>
        </Grid>
      </Grid>

      <Grid container>
        <Grid
          size={{ xs: 12, sm: 6, md: 6, xl: 6 }}
          className='pedding-0'
          sx={{ pl: 1, pr: 1, pt: 1 }}
        >
          <Typography
            sx={{
              ml: 0,
              mt: 3,
              fontWeight: 700,
              fontSize: 20,
              lineHeight: 1.6,
              color: "#363F4A",
              fontFamily: "Metropolis",
              fontStyle: "normal",
            }}
          >
            Ressourcenanalyse
          </Typography>
        </Grid>
      </Grid>
      <Grid container>
        <Grid size={{ xs: 12, sm: 10, md: 9, xl: 9 }}>
          <Typography
            className='pedding-0'
            sx={{
              pl: 1,
              pr: 1,
              mt: 2,
              fontWeight: 400,
              fontSize: 18,
              color: "#6F7680",
              fontFamily: "Inter",
              fontStyle: "normal",
              lineHeight: 1.6,
            }}
          >
            Bei Ressourcen handelt es sich um „Kraftquellen“ bzw. Möglichkeiten
            Ihre Energie wieder aufzutanken.
          </Typography>
        </Grid>
      </Grid>
      <Grid
        container
        spacing={0}
        sx={{ pt: 3, gap: 1.5 }}
        className='systemanMainGrid'
      >
        <Grid
          size={{ xs: 12, sm: 4, md: 3, xl: 3 }}
          className='md:text-left xs:text-left sm:text-left'
        >
          <div className='flex-col justify-start items-center inline-flex gap-3 w-full'>
            <div
              className='placeholder-input-container w-full'
              style={{ display: "flex", flexDirection: "column" }}
            >
              <CssTextField
                disabled
                sx={boxStyleConfig("85px")}
                type='text'
                multiline
                className='w-full multilinecls60'
                name='Ressourcenanalyse1'
                value='Regelmäßige Treffen mit meinen Freunden zu Brettspieleabenden, früher Schwimmen'
              />
              <div className={`custom-placeholder input-has-value`}>
                Was sind Ihre persönlichen Ressourcen?
              </div>
            </div>
          </div>
        </Grid>
        <Grid
          size={{ xs: 12, sm: 4, md: 3, xl: 3 }}
          className='md:text-left xs:text-left sm:text-left'
        >
          <div className='flex-col justify-start items-center inline-flex gap-3 w-full'>
            <div
              className='placeholder-input-container w-full'
              style={{ display: "flex", flexDirection: "column" }}
            >
              <CssTextField
                disabled
                sx={boxStyleConfig("105px")}
                type='text'
                multiline
                className='w-full multilinecls40'
                name='Ressourcenanalyse1'
                value='Meine Freundin, meine Eltern, meine Freunde, mein Optimismus'
              />
              <div className={`custom-placeholder input-has-value`}>
                Was gibt Ihnen Kraft?
              </div>
            </div>
          </div>
        </Grid>
      </Grid>

      <Grid container>
        <Grid
          size={{ xs: 12, sm: 6, md: 6, xl: 6 }}
          className='pedding-0'
          sx={{ pl: 1, pr: 1, pt: 1 }}
        >
          <Typography
            sx={{
              ml: 0,
              mt: 3,
              fontWeight: 700,
              fontSize: 20,
              lineHeight: 1.6,
              color: "#363F4A",
              fontFamily: "Metropolis",
              fontStyle: "normal",
            }}
          >
            Störungsrelevante Muster
          </Typography>
        </Grid>
      </Grid>
      <Grid container>
        <Grid size={{ xs: 12, sm: 10, md: 9, xl: 9 }}>
          <Typography
            className='pedding-0'
            sx={{
              pl: 1,
              pr: 1,
              mt: 2,
              fontWeight: 400,
              fontSize: 18,
              color: "#6F7680",
              fontFamily: "Inter",
              fontStyle: "normal",
              lineHeight: 1.6,
            }}
          >
            Bei störungsrelevanten Mustern werden „körperliche Muster“ (bspw.
            Schmerzen, Unruhe, etc.) und „innerpsychische Muster“ (bspw.
            Gefühle, Gedanken, etc.) unterschieden.
          </Typography>
        </Grid>
      </Grid>
      <Grid
        container
        spacing={0}
        sx={{ pt: 3, gap: 1.5 }}
        className='systemanMainGrid'
      >
        <Grid
          size={{ xs: 12, sm: 4, md: 3, xl: 3 }}
          className='md:text-left xs:text-left sm:text-left'
        >
          <div className='flex-col justify-start items-center inline-flex gap-3 w-full'>
            <div
              className='placeholder-input-container w-full'
              style={{ display: "flex", flexDirection: "column" }}
            >
              <CssTextField
                disabled
                sx={boxStyleConfig("195px")}
                type='text'
                multiline
                className='w-full multilinecls60'
                name='StörungsrelevanteMuster1'
                value='Oft Magenschmerzen in Verbindung mit der Arbeit, Übelkeit, schnelle Ermüdung'
              />
              <div className={`custom-placeholder input-has-value`}>
                Bitte benennen Sie körperliche Muster.
              </div>
            </div>
          </div>
        </Grid>
        <Grid
          size={{ xs: 12, sm: 4, md: 3, xl: 3 }}
          className='md:text-left xs:text-left sm:text-left'
        >
          <div className='flex-col justify-start items-center inline-flex gap-3 w-full'>
            <div
              className='placeholder-input-container w-full'
              style={{ display: "flex", flexDirection: "column" }}
            >
              <CssTextField
                disabled
                sx={boxStyleConfig("175px")}
                type='text'
                multiline
                className='w-full multilinecls80'
                name='StörungsrelevanteMuster2'
                value='Ich fühle mich oft ganz klein und denke: „ich kann das alles sowieso nicht“. Angst „aufzufliegen“, dass herausgefunden wird, dass ich für den Beruf gar nicht „kann“ (obwohl ich das eigentlich kann). Angst.'
              />
              <div className={`custom-placeholder input-has-value`}>
                Bitte benennen Sie innerpsychische Muster, wie wiederkehrende
                belastende Gefühle und Gedanken.
              </div>
            </div>
          </div>
        </Grid>
      </Grid>

      <Grid container>
        <Grid
          size={{ xs: 12, sm: 6, md: 6, xl: 6 }}
          className='pedding-0'
          sx={{ pl: 1, pr: 1, pt: 1 }}
        >
          <Typography
            sx={{
              ml: 0,
              mt: 3,
              fontWeight: 700,
              fontSize: 20,
              lineHeight: 1.6,
              color: "#363F4A",
              fontFamily: "Metropolis",
              fontStyle: "normal",
            }}
          >
            Zwischenmenschliche Muster
          </Typography>
        </Grid>
      </Grid>
      <Grid container>
        <Grid size={{ xs: 12, sm: 10, md: 9, xl: 9 }}>
          <Typography
            className='pedding-0'
            sx={{
              pl: 1,
              pr: 1,
              mt: 2,
              fontWeight: 400,
              fontSize: 18,
              color: "#6F7680",
              fontFamily: "Inter",
              fontStyle: "normal",
              lineHeight: 1.6,
            }}
          >
            Bei zwischenmenschlichen Mustern werden „Interaktionsmuster“ (bspw.
            schüchtern, zurückhaltend, impulsiv, etc.), „Kommunikationsmuster“
            (bspw. fordernd, harsch, emotional, etc.) und „Beziehungsstrukturen“
            (bspw. feste, lange, kurze, lose, tiefe, oberflächliche, etc.)
            unterschieden
          </Typography>
        </Grid>
      </Grid>
      <Grid
        container
        spacing={0}
        sx={{ pt: 3, gap: 1.5 }}
        className='systemanMainGrid'
      >
        <Grid
          size={{ xs: 12, sm: 4, md: 3, xl: 3 }}
          className='md:text-left xs:text-left sm:text-left'
        >
          <div className='flex-col justify-start items-center inline-flex gap-3 w-full'>
            <div
              className='placeholder-input-container w-full'
              style={{ display: "flex", flexDirection: "column" }}
            >
              <CssTextField
                disabled
                sx={boxStyleConfig("155px")}
                type='text'
                multiline
                className='w-full multilinecls-60'
                name='ZwischenmenschlicheMuster1'
                value='Eher zurückhaltend, bei neuen Bekanntschaften, gesellig und offen, wenn ich die Person kenne'
              />
              <div className={`custom-placeholder input-has-value`}>
                Welche Interaktionsmuster mit anderen kennen Sie von sich?
              </div>
            </div>
          </div>
        </Grid>
        <Grid
          size={{ xs: 12, sm: 4, md: 3, xl: 3 }}
          className='md:text-left xs:text-left sm:text-left'
        >
          <div className='flex-col justify-start items-center inline-flex gap-3 w-full'>
            <div
              className='placeholder-input-container w-full'
              style={{ display: "flex", flexDirection: "column" }}
            >
              <CssTextField
                disabled
                sx={boxStyleConfig("155px")}
                type='text'
                multiline
                className='w-full multilinecls-60'
                name='ZwischenmenschlicheMuster2'
                value='Eher defensiv, ich drücke nicht mein Recht durch, lass anderen auch eher mal was durchgehen, aber wenn mir was wirklich wichtig ist, kann ich auch sehr klar sein.'
              />
              <div className={`custom-placeholder input-has-value`}>
                Welche Kommunikationsmuster mit anderen kennen Sie von sich?
              </div>
            </div>
          </div>
        </Grid>
        <Grid
          size={{ xs: 12, sm: 4, md: 3, xl: 3 }}
          className='md:text-left xs:text-left sm:text-left'
        >
          <div className='flex-col justify-start items-center inline-flex gap-3 w-full'>
            <div
              className='placeholder-input-container w-full'
              style={{ display: "flex", flexDirection: "column" }}
            >
              <CssTextField
                disabled
                sx={boxStyleConfig("155px")}
                type='text'
                multiline
                className='w-full multilinecls60'
                name='ZwischenmenschlicheMuster3'
                value='Intensiv, ich pflege wenige, aber enge Freundschaften.'
              />
              <div className={`custom-placeholder input-has-value`}>
                Wie leben Sie Ihre zwischenmenschlichen Beziehungen?
              </div>
            </div>
          </div>
        </Grid>
      </Grid>

      <Grid container>
        <Grid
          size={{ xs: 12, sm: 6, md: 6, xl: 6 }}
          className='pedding-0'
          sx={{ pl: 1, pr: 1, pt: 1 }}
        >
          <Typography
            sx={{
              ml: 0,
              mt: 3,
              fontWeight: 700,
              fontSize: 20,
              lineHeight: 1.6,
              color: "#363F4A",
              fontFamily: "Metropolis",
              fontStyle: "normal",
            }}
          >
            Problemfördernde Muster und Lösungsversuche
          </Typography>
        </Grid>
      </Grid>
      <Grid container>
        <Grid size={{ xs: 12, sm: 10, md: 9, xl: 9 }}>
          <Typography
            className='pedding-0'
            sx={{
              pl: 1,
              pr: 1,
              mt: 2,
              fontWeight: 400,
              fontSize: 18,
              color: "#6F7680",
              fontFamily: "Inter",
              fontStyle: "normal",
              lineHeight: 1.6,
            }}
          >
            Bei problemfördernden Mustern und Lösungsversuchen handelt es sich
            um Ihre bisherigen Lösungsversuche von Problemen und
            Herausforderungen (bspw. Abgrenzung, Trennung, Vermeidung,
            Veränderungen, etc.) oder Muster, die problematisches Erleben und
            Verhalten aufrechterhalten und Veränderungen nicht zulassen (bspw.
            gleiche Orte, Rituale, Personen, etc.)
          </Typography>
        </Grid>
      </Grid>
      <Grid
        container
        spacing={0}
        sx={{ pt: 3, gap: 1.5 }}
        className='systemanMainGrid'
      >
        <Grid
          size={{ xs: 12, sm: 4, md: 3, xl: 3 }}
          className='md:text-left xs:text-left sm:text-left'
        >
          <div className='flex-col justify-start items-center inline-flex gap-3 w-full'>
            <div
              className='placeholder-input-container w-full'
              style={{ display: "flex", flexDirection: "column" }}
            >
              <CssTextField
                disabled
                sx={boxStyleConfig("95px")}
                type='text'
                multiline
                className='w-full multilinecls-80'
                name='ProblemfMusterLösungsver1'
                value='Ich zwinge mich zur Arbeit, will es mir und anderen beweisen. Wenn mir schlecht ist, esse ich trotzdem, danach ist mir noch schlechter. Manchmal trinke ich unter der Woche ein Wein über den Durst.'
              />
              <div className={`custom-placeholder input-has-value`}>
                Bitte beschreiben Sie Ihre problemfördernden aufrechterhaltenden
                Muster und Lösungsversuche.
              </div>
            </div>
          </div>
        </Grid>
      </Grid>

      <Grid container>
        <Grid
          size={{ xs: 12, sm: 6, md: 6, xl: 6 }}
          className='pedding-0'
          sx={{ pl: 1, pr: 1, pt: 1 }}
        >
          <Typography
            sx={{
              ml: 0,
              mt: 3,
              fontWeight: 700,
              fontSize: 20,
              lineHeight: 1.6,
              color: "#363F4A",
              fontFamily: "Metropolis",
              fontStyle: "normal",
            }}
          >
            Bedeutungsgebungen
          </Typography>
        </Grid>
      </Grid>
      <Grid container>
        <Grid size={{ xs: 12, sm: 10, md: 9, xl: 9 }}>
          <Typography
            className='pedding-0'
            sx={{
              pl: 1,
              pr: 1,
              mt: 2,
              fontWeight: 400,
              fontSize: 18,
              color: "#6F7680",
              fontFamily: "Inter",
              fontStyle: "normal",
              lineHeight: 1.6,
            }}
          >
            Bedeutungsgebungen meint, welche Bedeutung und Interpretation Sie
            und andere in ihr problematisches Erleben und Verhalten eingeben
            (bspw. dient der Verarbeitung von XYZ, dient dem Stressabbau, dient
            der Verdrängung, etc.)
          </Typography>
        </Grid>
      </Grid>
      <Grid
        container
        spacing={0}
        sx={{ pt: 3, gap: 1.5 }}
        className='systemanMainGrid'
      >
        <Grid
          size={{ xs: 12, sm: 4, md: 3, xl: 3 }}
          className='md:text-left xs:text-left sm:text-left'
        >
          <div className='flex-col justify-start items-center inline-flex gap-3 w-full'>
            <div
              className='placeholder-input-container w-full'
              style={{ display: "flex", flexDirection: "column" }}
            >
              <CssTextField
                disabled
                sx={boxStyleConfig("125px")}
                type='text'
                multiline
                className='w-full multilinecls100'
                name='Bedeutungsgebungen1'
                value='„Zuerst die Arbeit, dann das Vergnügen“ – „Nimm Dich zurück“ – Grundüberzeugungen meiner Eltern. „Wenn ich mich beschwere, falle ich auf, werde „schwierig““'
              />
              <div className={`custom-placeholder input-has-value`}>
                Bitte benennen Sie Ihre Bedeutungsgebungen, Interpretationen und
                Grundannahmen über sich, die Welt und die Zukunft.
              </div>
            </div>
          </div>
        </Grid>
      </Grid>

      <Grid container>
        <Grid
          size={{ xs: 12, sm: 6, md: 6, xl: 6 }}
          className='pedding-0'
          sx={{ pl: 1, pr: 1, pt: 1 }}
        >
          <Typography
            sx={{
              ml: 0,
              mt: 3,
              fontWeight: 700,
              fontSize: 20,
              lineHeight: 1.6,
              color: "#363F4A",
              fontFamily: "Metropolis",
              fontStyle: "normal",
            }}
          >
            Symptom als Reaktion, Krisen
          </Typography>
        </Grid>
      </Grid>
      <Grid container>
        <Grid size={{ xs: 12, sm: 10, md: 9, xl: 9 }}>
          <Typography
            className='pedding-0'
            sx={{
              pl: 1,
              pr: 1,
              mt: 2,
              fontWeight: 400,
              fontSize: 18,
              color: "#6F7680",
              fontFamily: "Inter",
              fontStyle: "normal",
              lineHeight: 1.6,
            }}
          >
            Symptome können zum Beispiel als eine Reaktion auf eine Krise
            auftreten.
          </Typography>
        </Grid>
      </Grid>
      <Grid
        container
        spacing={0}
        sx={{ pt: 3, gap: 1.5 }}
        className='systemanMainGrid'
      >
        <Grid
          size={{ xs: 12, sm: 4, md: 3, xl: 3 }}
          className='md:text-left xs:text-left sm:text-left'
        >
          <div className='flex-col justify-start items-center inline-flex gap-3 w-full'>
            <div
              className='placeholder-input-container w-full'
              style={{ display: "flex", flexDirection: "column" }}
            >
              <CssTextField
                disabled
                sx={boxStyleConfig("75px")}
                type='text'
                multiline
                className='w-full multilinecls--80'
                name='SymptomalsReaktionKrisen1'
                value='Vielleicht zu viel Arbeit – zu viel Belastung'
              />
              <div className={`custom-placeholder input-has-value`}>
                Bitte benennen Sie Gründe und Krisen für Ihre persönlichen
                Symptome. Worauf haben Sie Ihrer Ansicht nach reagiert?
              </div>
            </div>
          </div>
        </Grid>
      </Grid>

      <Grid container>
        <Grid
          size={{ xs: 12, sm: 6, md: 6, xl: 6 }}
          className='pedding-0'
          sx={{ pl: 1, pr: 1, pt: 1 }}
        >
          <Typography
            sx={{
              ml: 0,
              mt: 3,
              fontWeight: 700,
              fontSize: 20,
              lineHeight: 1.6,
              color: "#363F4A",
              fontFamily: "Metropolis",
              fontStyle: "normal",
            }}
          >
            Gemeinsam entwickelte Problemdefinition
          </Typography>
        </Grid>
      </Grid>
      <Grid container>
        <Grid size={{ xs: 12, sm: 10, md: 9, xl: 9 }}>
          <Typography
            className='pedding-0'
            sx={{
              pl: 1,
              pr: 1,
              mt: 2,
              fontWeight: 400,
              fontSize: 18,
              color: "#6F7680",
              fontFamily: "Inter",
              fontStyle: "normal",
              lineHeight: 1.6,
            }}
          >
            Eine gemeinsam entwickelte Problemdefinition (Anliegen) beinhaltet
            ein Ziel zur gemeinsamen Bearbeitung im Rahmen der Behandlung (bspw.
            weniger Anspannung, mehr Freizeitaktivitäten, bessere Tagesstruktur,
            etc.)
          </Typography>
        </Grid>
      </Grid>
      <Grid
        container
        spacing={0}
        sx={{ pt: 3, gap: 1.5 }}
        className='systemanMainGrid'
      >
        <Grid
          size={{ xs: 12, sm: 4, md: 3, xl: 3 }}
          className='md:text-left xs:text-left sm:text-left'
        >
          <div className='flex-col justify-start items-center inline-flex gap-3 w-full'>
            <div
              className='placeholder-input-container w-full'
              style={{ display: "flex", flexDirection: "column" }}
            >
              <CssTextField
                disabled
                sx={boxStyleConfig("75px")}
                type='text'
                multiline
                className='w-full multilinecls-80'
                name='GemeinEntwickelteProblem1'
                value='Die Panikattacken vor der Arbeit, diese sollen weniger werden, kontrollierbarer und ich möchte stattdessen wieder mehr Vorfreude auf die Arbeit haben.'
              />
              <div className={`custom-placeholder input-has-value`}>
                Was empfinden Sie als Problem und wie möchten Sie sich im Rahmen
                der Behandlung weiterentwickeln?
              </div>
            </div>
          </div>
        </Grid>
        <Grid
          size={{ xs: 12, sm: 4, md: 3, xl: 3 }}
          className='md:text-left xs:text-left sm:text-left'
        >
          <div className='flex-col justify-start items-center inline-flex gap-3 w-full'>
            <div
              className='placeholder-input-container w-full'
              style={{ display: "flex", flexDirection: "column" }}
            >
              <CssTextField
                disabled
                sx={boxStyleConfig("170px")}
                type='text'
                multiline
                className='w-full multilinecls60'
                name='GemeinEntwickelteProblem2'
                value='Verstehen, woher die Panikattacken kommen; Handwerkszeug bekommen, wie ich damit umgehen kann; Zutrauen in mich haben, meiner Chefin von meinem Problem zu erzählen.'
              />
              <div className={`custom-placeholder input-has-value`}>
                Wie sähe die für Sie ideale Lösung aus?
              </div>
            </div>
          </div>
        </Grid>
      </Grid>
    </>
  );
};
export default SystemAnalysisStep1;
