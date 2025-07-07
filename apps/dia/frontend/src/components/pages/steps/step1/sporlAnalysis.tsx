import { Grid, Typography } from "@mui/material";
import CssTextField from "@components/common/cssTextField";

const SporlAnalysisStep1 = () => {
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
        <Grid size={{ xs: 12, sm: 10, md: 8, xl: 8 }}>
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
            Bitte lassen Sie sich ausreichend Zeit und beschreiben Sie{" "}
            <span className='font-medium' style={{ color: "#1E9091" }}>
              eine konkrete problematische oder herausfordernde Situation.
            </span>
          </Typography>
        </Grid>
      </Grid>

      <Grid container spacing={0} sx={{ pt: 3 }} className='systemanMainGrid'>
        <Grid
          size={{ xs: 12, sm: 4, md: 3, xl: 3 }}
          className='md:text-left xs:text-left sm:text-left sporlMain'
        >
          <div className='flex-col justify-start inline-flex gap-4 w-full'>
            <div className='text-gray-700 text-lg font-semibold metropolisFonts'>
              <p className='lg:text-center md:text-center sm:text-left xs:text-left'>
                Situation
              </p>
            </div>
            <div className='flex-col justify-start inline-flex'>
              <div
                className='placeholder-input-container w-full'
                style={{ display: "flex", flexDirection: "column" }}
              >
                <CssTextField
                  disabled
                  sx={boxStyleConfig("115px")}
                  type='text'
                  multiline
                  className='w-full multilinecls40'
                  name='Situation1'
                  value='Ich komme nach einem langen Arbeitstag nach Hause und mein Partner hat nicht wie besprochen aufgeräumt.'
                />
                <div className={`custom-placeholder input-has-value`}>
                  Was ist passiert?
                </div>
              </div>
            </div>

            <div className='flex-col justify-start inline-flex pt-0.75'>
              <div
                className='placeholder-input-container w-full'
                style={{ display: "flex", flexDirection: "column" }}
              >
                <CssTextField
                  disabled
                  sx={boxStyleConfig("125px")}
                  type='text'
                  multiline
                  className='w-full multilinecls40'
                  name='Situation2'
                  value='Mein Partner und ich'
                />
                <div className={`custom-placeholder input-has-value`}>
                  Wer war alles beteiligt?
                </div>
              </div>
            </div>
            <div className='flex-col justify-start inline-flex pt-0.75'>
              <div
                className='placeholder-input-container w-full'
                style={{ display: "flex", flexDirection: "column" }}
              >
                <CssTextField
                  disabled
                  sx={boxStyleConfig("130px")}
                  type='text'
                  multiline
                  className='w-full multilinecls60'
                  name='Situation3'
                  value='2-3x / Woche, oft geht es um Absprachen und um Ordnung'
                />
                <div className={`custom-placeholder input-has-value`}>
                  Wie häufig passiert das gefühlt ähnlich oder gleich?
                </div>
              </div>
            </div>
          </div>
        </Grid>
        <Grid
          size={{ xs: 12, sm: 4, md: 3, xl: 3 }}
          className='md:text-left xs:text-left sm:text-left sporlMain'
        >
          <div className='flex-col justify-start inline-flex gap-4 w-full'>
            <div className='text-gray-700 text-lg font-semibold metropolisFonts xs:pt-10 sm:pt-10 md:pt-0 pt-0'>
              <p className='lg:text-center md:text-center sm:text-left xs:text-left'>
                Problem
              </p>
            </div>
            <div className='flex-col justify-start inline-flex'>
              <div
                className='placeholder-input-container w-full'
                style={{ display: "flex", flexDirection: "column" }}
              >
                <CssTextField
                  disabled
                  sx={boxStyleConfig("95px")}
                  type='text'
                  multiline
                  className='w-full multilinecls60'
                  name='Problem1'
                  value='Er hat sich nicht an unsere Absprache gehalten'
                />
                <div className={`custom-placeholder input-has-value`}>
                  Warum ist es problematisch oder herausfordernd?
                </div>
              </div>
            </div>
            <div className='flex-col justify-start inline-flex pt-0.75'>
              <div
                className='placeholder-input-container w-full'
                style={{ display: "flex", flexDirection: "column" }}
              >
                <CssTextField
                  disabled
                  sx={boxStyleConfig("95px")}
                  type='text'
                  multiline
                  className='w-full multilinecls60'
                  name='Problem2'
                  value='Mir ist Ordnung sehr wichtig, andersherum würde ich mich 100% an die Abmachungen halten, wenn ich könnte'
                />
                <div className={`custom-placeholder input-has-value`}>
                  Welche Ideen haben Sie, warum Sie so reagieren?
                </div>
              </div>
            </div>
            <div className='flex-col justify-start inline-flex gap-4 w-full pt-0.75'>
              <div
                className='placeholder-input-container w-full'
                style={{ display: "flex", flexDirection: "column" }}
              >
                <CssTextField
                  disabled
                  sx={boxStyleConfig("95px")}
                  type='text'
                  multiline
                  className='w-full multilinecls60'
                  name='Problem3'
                  value='Der Partner sieht das nicht als Problem „Was kann ich ja auch Morgen machen? Warum regst du dich so auf?“, ich sehe es als Problem'
                />
                <div className={`custom-placeholder input-has-value`}>
                  Wer definiert es als Problem? Wer nicht?
                </div>
              </div>
            </div>
          </div>
        </Grid>
        <Grid
          size={{ xs: 12, sm: 4, md: 3, xl: 3 }}
          className='md:text-left xs:text-left sm:text-left sporlMain'
        >
          <div className='flex-col justify-start inline-flex gap-4 w-full'>
            <div className='text-gray-700 text-lg font-semibold metropolisFonts xs:pt-10 sm:pt-10 md:pt-0 pt-0'>
              <p className='lg:text-center md:text-center sm:text-left xs:text-left'>
                Reaktion
              </p>
            </div>
            <div className='flex-col justify-start inline-flex'>
              <div
                className='placeholder-input-container w-full'
                style={{ display: "flex", flexDirection: "column" }}
              >
                <CssTextField
                  disabled
                  sx={boxStyleConfig("115px")}
                  type='text'
                  multiline
                  className='w-full multilinecls40'
                  name='Reaktion1'
                  value='Ich war richtig sauer. In meinem Bauch hat es gekocht und meine Finger haben geprickelt.'
                />
                <div className={`custom-placeholder input-has-value`}>
                  Was haben Sie gefühlt?
                </div>
              </div>
            </div>
            <div className='flex-col justify-start inline-flex gap-4 w-full pt-0.75'>
              <div
                className='placeholder-input-container w-full'
                style={{ display: "flex", flexDirection: "column" }}
              >
                <CssTextField
                  disabled
                  sx={boxStyleConfig("85px")}
                  type='text'
                  multiline
                  className='w-full multilinecls80'
                  name='Reaktion2'
                  value='Ich habe geschimpft, ihn getadelt und es selber gemacht'
                />
                <div className={`custom-placeholder input-has-value`}>
                  Wie haben Sie reagiert und sich verhalten? Was haben Sie
                  gemacht?
                </div>
              </div>
            </div>
            <div className='flex-col justify-start inline-flex gap-4 w-full pt-0.75'>
              <div
                className='placeholder-input-container w-full'
                style={{ display: "flex", flexDirection: "column" }}
              >
                <CssTextField
                  disabled
                  sx={boxStyleConfig("128px")}
                  type='text'
                  multiline
                  className='w-full multilinecls60'
                  name='Reaktion3'
                  value='„Du gibst dir keine Mühe“, „es ist dir nicht wichtig, was ich möchte“, „was ich will ist dir egal“'
                />
                <div className={`custom-placeholder input-has-value`}>
                  Was haben Sie gedacht? Was kamen Ihnen für Gedanken?
                </div>
              </div>
            </div>
          </div>
        </Grid>
        <Grid
          size={{ xs: 12, sm: 4, md: 3, xl: 3 }}
          className='md:text-left xs:text-left sm:text-left sporlMain'
        >
          <div className='flex-col justify-start inline-flex gap-4 w-full'>
            <div className='text-gray-700 text-lg font-semibold metropolisFonts xs:pt-10 sm:pt-10 md:pt-0 pt-0'>
              <p className='lg:text-center md:text-center sm:text-left xs:text-left'>
                Lösung
              </p>
            </div>
            <div
              className='placeholder-input-container w-full'
              style={{ display: "flex", flexDirection: "column" }}
            >
              <CssTextField
                disabled
                sx={boxStyleConfig("65px")}
                type='text'
                multiline
                className='w-full multilinecls80'
                name='Lösung1'
                value='Ich werde meinen Frust los, es wird aufgeräumt, er entschuldigt sich'
              />
              <div className={`custom-placeholder input-has-value`}>
                Welche kurzfristig positiven Auswirkungen gibt es? Was löst Ihre
                Reaktion?
              </div>
            </div>

            <div className='flex-col justify-start inline-flex pt-0.75'>
              <div
                className='placeholder-input-container w-full'
                style={{ display: "flex", flexDirection: "column" }}
              >
                <CssTextField
                  disabled
                  sx={boxStyleConfig("102px")}
                  type='text'
                  multiline
                  className='w-full multilinecls60'
                  name='Lösung2'
                  value='Unsere Beziehung leidet, ich die „meckernde“ Person'
                />
                <div className={`custom-placeholder input-has-value`}>
                  Welche langfristigen Auswirkungen gibt es?
                </div>
              </div>
            </div>
            <div className='flex-col justify-start inline-flex pt-0.75'>
              <div
                className='placeholder-input-container w-full'
                style={{ display: "flex", flexDirection: "column" }}
              >
                <CssTextField
                  disabled
                  sx={boxStyleConfig("128px")}
                  type='text'
                  multiline
                  className='w-full multilinecls60'
                  name='Lösung3'
                  value='Unsere nicht zielführende Absprachen, sein „nicht-machen“, mein sich aufregen'
                />
                <div className={`custom-placeholder input-has-value`}>
                  Was hindert Sie am Weiterkommen?
                </div>
              </div>
            </div>

            <div className='flex-col justify-start inline-flex gap-4 w-full pt-0.75'>
              <div
                className='placeholder-input-container w-full'
                style={{ display: "flex", flexDirection: "column" }}
              >
                <CssTextField
                  disabled
                  sx={boxStyleConfig("125px")}
                  type='text'
                  multiline
                  className='w-full multilinecls80'
                  name='Lösung4'
                  value='Wenn wir uns nicht über Aufräumen ärgern müssen, sondern gemeinsam uns über unsere Tage austauschen könnten. Und wir realistische Absprachen treffen können, was wem wirklich wichtig ist.'
                />
                <div className={`custom-placeholder input-has-value`}>
                  Wie sähe eine ideale Lösung oder ein besserer Umgang mit dem
                  Problem für Sie aus?
                </div>
              </div>
            </div>
            <div className='flex-col justify-start inline-flex gap-4 w-full pt-0.75'>
              <div
                className='placeholder-input-container w-full'
                style={{ display: "flex", flexDirection: "column" }}
              >
                <CssTextField
                  disabled
                  sx={boxStyleConfig("115px")}
                  type='text'
                  multiline
                  className='w-full multilinecls80'
                  name='Lösung5'
                  value='Ich bin, wenn ich nach Hause komme, zuerst ins Bad gegangen und habe mich da kurz geärgert'
                />
                <div className={`custom-placeholder input-has-value`}>
                  Was haben Sie schon versucht und unternommen, um anders zu
                  reagieren?
                </div>
              </div>
            </div>
          </div>
        </Grid>
      </Grid>
    </>
  );
};
export default SporlAnalysisStep1;
