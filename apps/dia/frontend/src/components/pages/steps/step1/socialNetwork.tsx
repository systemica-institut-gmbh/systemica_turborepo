import { Grid, IconButton, Typography } from "@mui/material";
import { SocialNetworkItem } from "@app-types/social-network";

const SocialNetworkStep1 = () => {
  const positiveSampleData: SocialNetworkItem[] = [
    {
      name: "Gabi F.",
      gender: "Weiblich",
      age: "46",
      contactFrequency: "moderat",
      relationshipType: "Freundin",
      relationshipDuration: "mehrjährig",
      relationshipQuality: "gut",
    },
    {
      name: "Heinrich V.",
      gender: "Männlich",
      age: "75",
      contactFrequency: "stark",
      relationshipType: "Bekannte",
      relationshipDuration: "ewig",
      relationshipQuality: "sehr gut",
    },
    {
      name: "Philip E.",
      gender: "Männlich",
      age: "30",
      contactFrequency: "stark",
      relationshipType: "Kollege",
      relationshipDuration: "kurz",
      relationshipQuality: "eher gut",
    },
    {
      name: "Christina Z. ",
      gender: "Weiblich",
      age: "25",
      contactFrequency: "",
      relationshipType: "Nachbarin",
      relationshipDuration: "mehrjährig",
      relationshipQuality: "eher gut",
    },
    {
      name: "Kim H. ",
      gender: "Divers",
      age: "19",
      contactFrequency: "",
      relationshipType: "Nichte",
      relationshipDuration: "ewig",
      relationshipQuality: "gut",
    },
  ];

  const negativeSampleData: SocialNetworkItem[] = [
    {
      name: "Angelika O.",
      gender: "Weiblich",
      age: "50",
      contactFrequency: "stark",
      relationshipType: "Vorgesetzte",
      relationshipDuration: "kurz",
      relationshipQuality: "belastend",
    },
    {
      name: "Sabine M.",
      gender: "Weiblich",
      age: "73",
      contactFrequency: "stark",
      relationshipType: "Mutter",
      relationshipDuration: "ewig",
      relationshipQuality: "eher belastend",
    },
    {
      name: "Johannes G.",
      gender: "Männlich",
      age: "35",
      contactFrequency: "",
      relationshipType: "Kollege",
      relationshipDuration: "kurz",
      relationshipQuality: "sehr belastend",
    },
  ];

  return (
    <>
      <Grid container>
        <Grid
          size={{ xs: 12, sm: 12, md: 6, xl: 6 }}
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
        <Grid size={{ xs: 12, sm: 12, md: 8, xl: 8 }}>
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
            Im Folgenden möchten wir Ihnen einige Fragen zu Ihrem sozialen
            Umfeld stellen. Es ist dabei bekannt, dass das soziale Umfeld einen
            wesentlichen Anteil zur Entstehung und Aufrechterhaltung von
            psychischen Symptomen beiträgt. Ihr soziales Umfeld lässt sich dabei
            typischerweise sowohl durch die Anzahl bedeutsamer Personen, als
            auch die daraus resultierende Beziehungsqualität beschreiben.
          </Typography>
        </Grid>
      </Grid>
      <Grid container>
        <Grid size={{ xs: 12, sm: 12, md: 8, xl: 8 }}>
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
            Bitte benennen Sie die Personen mit Ihrem Vornamen und der Abkürzung
            Ihres Nachnamens. Bspw. „
            <span className='font-medium' style={{ color: "#1E9091" }}>
              Martin D.
            </span>
            “
          </Typography>
        </Grid>
      </Grid>
      <Grid container>
        <Grid
          size={{ xs: 12, sm: 12, md: 6, xl: 6 }}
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
            Beispiel
          </Typography>
        </Grid>
      </Grid>
      <Grid container>
        <Grid size={{ xs: 12, sm: 12, md: 10, xl: 8 }}>
          <Typography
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
            className='pedding-0'
          >
            Wer unterstützt Sie, wer gibt Ihnen Sicherheit und löst in Ihnen
            Wohlbefinden aus?
          </Typography>
        </Grid>
      </Grid>
      <div className='scrollable-box-container'>
        <div className='input-group flex gap-2 pt-4'>
          <div className='flex-col justify-start items-center inline-flex gap-3'>
            <div className='text-gray-700 text-md font-semibold metropolisFonts pb-2.5'>
              Name
            </div>
            {positiveSampleData?.map((sData) => {
              return (
                <div
                  key={sData?.name}
                  className='px-3 py-4 bg-white rounded-lg justify-start items-center gap-2.5 inline-flex'
                  style={{
                    width: 120,
                    height: 56,
                    boxShadow: "0px 0px 10px 0px rgba(17, 17, 17, 0.15)",
                  }}
                >
                  <div className='text-gray-500 text-base font-normal leading-normal tracking-tight'>
                    {sData?.name}
                  </div>
                </div>
              );
            })}
          </div>
          <div className='flex-col justify-start items-center inline-flex gap-3'>
            <div className='text-gray-700 text-md font-semibold metropolisFonts'>
              <p className='text-center'>Geschlecht</p>
              <p className='pinnerText' style={{ marginTop: "-5px" }}>
                (mwd)
              </p>
            </div>
            {positiveSampleData?.map((sData) => {
              return (
                <input
                  key={sData?.name}
                  value={sData?.gender}
                  type='text'
                  disabled
                  className='text-gray-500 px-2 py-4 bg-white rounded-lg box-wdth-hgt text-center'
                  style={{ width: 88 }}
                />
              );
            })}
          </div>
          <div className='flex-col justify-start items-center inline-flex gap-3'>
            <div className='text-gray-700 text-md font-semibold metropolisFonts'>
              <p className='text-center pb-2.5'>Alter</p>
            </div>
            {positiveSampleData?.map((sData) => {
              return (
                <input
                  key={sData?.name}
                  value={sData?.age}
                  type='text'
                  disabled
                  className='text-gray-500 px-3 py-4 bg-white rounded-lg box-wdth-hgt text-center'
                  style={{ width: 51 }}
                />
              );
            })}
          </div>
          <div className='flex-col justify-start items-center inline-flex gap-3'>
            <div className='text-gray-700 text-md font-semibold metropolisFonts'>
              <p className='text-center'>Kontakthäufigkeit</p>
              <p className='pinnerText' style={{ marginTop: "-5px" }}>
                (gering, moderat, stark)
              </p>
            </div>
            {positiveSampleData?.map((sData) => {
              return (
                <input
                  key={sData?.name}
                  value={sData?.contactFrequency}
                  type='text'
                  disabled
                  className='text-gray-500 px-3 py-4 bg-white rounded-lg box-wdth-hgt'
                  style={{ width: 134 }}
                />
              );
            })}
          </div>
          <div className='flex-col justify-start items-center inline-flex gap-3'>
            <div className='text-gray-700 text-md font-semibold metropolisFonts'>
              <p className='text-center'>Beziehungsverhältnis</p>
              <p className='pinnerText' style={{ marginTop: "-5px" }}>
                (Bekannte:r, Kolleg:in, Freund:in,...)
              </p>
            </div>
            {positiveSampleData?.map((sData) => {
              return (
                <input
                  key={sData?.name}
                  value={sData?.relationshipType}
                  type='text'
                  disabled
                  className='text-gray-500 px-3 py-4 bg-white rounded-lg box-wdth-hgt'
                  style={{ width: 165 }}
                />
              );
            })}
          </div>
          <div className='flex-col justify-start items-center inline-flex gap-3'>
            <div className='text-gray-700 text-md font-semibold metropolisFonts'>
              <p className='text-center'>Beziehungsdauer</p>
              <p className='pinnerText' style={{ marginTop: "-5px" }}>
                (kurz, mehrjährig, ewig)
              </p>
            </div>
            {positiveSampleData?.map((sData) => {
              return (
                <input
                  key={sData?.name}
                  value={sData?.relationshipDuration}
                  type='text'
                  disabled
                  className='text-gray-500 px-3 py-4 bg-white rounded-lg box-wdth-hgt'
                  style={{ width: 215 }}
                />
              );
            })}
          </div>
          <div className='flex-col justify-start items-center inline-flex gap-3'>
            <div className='text-gray-700 text-md font-semibold metropolisFonts'>
              <p className='text-center'>Qualität der Unterstützung</p>
              <p className='pinnerText' style={{ marginTop: "-5px" }}>
                (eher gut, gut, sehr gut)
              </p>
            </div>
            {positiveSampleData?.map((sData) => {
              return (
                <input
                  key={sData?.name}
                  value={sData?.relationshipQuality}
                  type='text'
                  disabled
                  className='text-gray-500 px-3 py-4 bg-white rounded-lg box-wdth-hgt'
                  style={{ width: 220 }}
                />
              );
            })}
          </div>
          <div className='flex-col justify-start items-center inline-flex gap-3'>
            <div className={`text-center ml-[-40px]`}>
              <IconButton
                sx={{ backgroundColor: "transparent !important" }}
                color='error'
                aria-label='Remove'
              ></IconButton>
            </div>
          </div>
        </div>
      </div>

      <Grid container>
        <Grid size={{ xs: 12, sm: 12, md: 12, xl: 12 }}>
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
              fontStyle: "italic",
              lineHeight: 1.6,
            }}
          >
            Was macht Philip Wie wirkt es auf Sie? Wie fühlen Sie sich dadurch?
            Was bewirkt es?
          </Typography>
        </Grid>
      </Grid>
      <Grid container>
        <Grid size={{ xs: 12, sm: 12, md: 12, xl: 12 }}>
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
            Er grüßt immer freundlich, in der Mittagspause setzt er sich zu mir
            und unterhält sich mit mir. Letzte Woche hat er für mich ein
            schwieriges Kundengespräch übernommen.
            <br />
            Mich freut das, es sorgt dafür, dass ich mich wohl fühle und
            Anschluss finde. Ich habe ihm dafür letzte Woche Schokolade
            mitgebracht.
          </Typography>
        </Grid>
      </Grid>

      <Grid container>
        <Grid size={{ xs: 12, sm: 12, md: 12, xl: 12 }}>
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
              fontStyle: "italic",
              lineHeight: 1.6,
            }}
          >
            Wie gut sind Sie im Kontakt mit Philipp? Wie gut können Sie den
            Kontakt und die Nähe selbst bestimmen? Können Sie auch schwierige
            Situationen gemeinsam überstehen?
          </Typography>
        </Grid>
      </Grid>
      <Grid container>
        <Grid size={{ xs: 12, sm: 12, md: 12, xl: 12 }}>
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
            Wir kennen uns noch nicht so lange, es ist noch nicht so oft
            vorgekommen, dass ich mich abgrenzen wollte oder musste. Aber wenn
            es sein müsste glaube ich, dass ich das mit ihm besprechen könnte.
          </Typography>
        </Grid>
      </Grid>

      <Grid container sx={{ pt: 1.5 }}>
        <Grid size={{ xs: 12, sm: 12, md: 8, xl: 8 }}>
          <Typography
            sx={{
              pl: 1,
              pr: 1,
              mt: 5,
              fontWeight: 400,
              fontSize: 18,
              color: "#6F7680",
              fontFamily: "Inter",
              fontStyle: "normal",
              lineHeight: 1.6,
            }}
            className='pedding-0'
          >
            Wen oder was erleben Sie als problematisch, herausfordernd,
            schwierig und belastend, sodass Sie sich eine Veränderung wünschen?
          </Typography>
        </Grid>
      </Grid>
      <div className='scrollable-box-container'>
        <div className='input-group flex gap-2 pt-4'>
          <div className='flex-col justify-start items-center inline-flex gap-2.5'>
            <div className='text-gray-700 text-md font-semibold metropolisFonts pb-2.5'>
              Name
            </div>
            {negativeSampleData?.map((nData) => {
              return (
                <div
                  key={nData?.name}
                  className='px-2 py-4 bg-white rounded-lg justify-start items-start gap-2.5 inline-flex'
                  style={{
                    width: 120,
                    height: 56,
                    boxShadow: "0px 0px 10px 0px rgba(17, 17, 17, 0.15)",
                    marginTop: "2px",
                  }}
                >
                  <div className='text-gray-500 text-base font-normal leading-normal tracking-tight'>
                    {nData?.name}
                  </div>
                </div>
              );
            })}
          </div>
          <div className='flex-col justify-start items-center inline-flex gap-3'>
            <div className='text-gray-700 text-md font-semibold metropolisFonts'>
              <p className='text-center'>Geschlecht</p>{" "}
              <p className='pinnerText' style={{ marginTop: "-5px" }}>
                (mwd)
              </p>
            </div>
            {negativeSampleData?.map((nData) => {
              return (
                <input
                  key={nData?.name}
                  value={nData?.gender}
                  type='text'
                  disabled
                  className='text-gray-500 px-2.5 py-4 bg-white rounded-lg shadow'
                  style={{
                    width: 88,
                    height: 56,
                    boxShadow: "0px 0px 10px 0px rgba(17, 17, 17, 0.15)",
                  }}
                />
              );
            })}
          </div>
          <div className='flex-col justify-start items-center inline-flex gap-3'>
            <div className='text-gray-700 text-md font-semibold metropolisFonts'>
              <p className='text-center pb-2.5'>Alter</p>
            </div>
            {negativeSampleData?.map((nData) => {
              return (
                <input
                  key={nData?.name}
                  value={nData?.age}
                  type='text'
                  disabled
                  className='text-gray-500 px-3 py-4 bg-white rounded-lg shadow text-center'
                  style={{
                    width: 51,
                    height: 56,
                    boxShadow: "0px 0px 10px 0px rgba(17, 17, 17, 0.15)",
                  }}
                />
              );
            })}
          </div>
          <div className='flex-col justify-start items-center inline-flex gap-3'>
            <div className='text-gray-700 text-md font-semibold metropolisFonts'>
              <p className='text-center'>Kontakthäufigkeit</p>
              <p className='pinnerText' style={{ marginTop: "-5px" }}>
                (gering, moderat, stark)
              </p>
            </div>
            {negativeSampleData?.map((nData) => {
              return (
                <input
                  key={nData?.name}
                  value={nData?.contactFrequency}
                  type='text'
                  disabled
                  className='text-gray-500 px-3 py-4 bg-white rounded-lg shadow'
                  style={{
                    width: 134,
                    height: 56,
                    boxShadow: "0px 0px 10px 0px rgba(17, 17, 17, 0.15)",
                  }}
                />
              );
            })}
          </div>
          <div className='flex-col justify-start items-center inline-flex gap-3'>
            <div className='text-gray-700 text-md font-semibold metropolisFonts'>
              <p className='text-center'>Beziehungsverhältnis</p>
              <p className='pinnerText' style={{ marginTop: "-5px" }}>
                (Bekannte:r, Kolleg:in, Freund:in,..)
              </p>
            </div>
            {negativeSampleData?.map((nData) => {
              return (
                <input
                  key={nData?.name}
                  value={nData?.relationshipType}
                  type='text'
                  disabled
                  className='text-gray-500 px-3 py-4 bg-white rounded-lg shadow'
                  style={{
                    width: 165,
                    height: 56,
                    boxShadow: "0px 0px 10px 0px rgba(17, 17, 17, 0.15)",
                  }}
                />
              );
            })}
          </div>
          <div className='flex-col justify-start items-center inline-flex gap-3'>
            <div className='text-gray-700 text-md font-semibold metropolisFonts'>
              <p className='text-center'>Beziehungsdauer</p>
              <p className='pinnerText' style={{ marginTop: "-5px" }}>
                (kurz, mehrjährig, ewig)
              </p>
            </div>
            {negativeSampleData?.map((nData) => {
              return (
                <input
                  key={nData?.name}
                  value={nData?.relationshipDuration}
                  type='text'
                  disabled
                  className='text-gray-500 px-3 py-4 bg-white rounded-lg shadow'
                  style={{
                    width: 215,
                    height: 56,
                    boxShadow: "0px 0px 10px 0px rgba(17, 17, 17, 0.15)",
                  }}
                />
              );
            })}
          </div>
          <div className='flex-col justify-start items-center inline-flex gap-3'>
            <div className='text-gray-700 text-md font-semibold metropolisFonts'>
              <p className='text-center'>Qualität der Belastung</p>
              <p className='pinnerText' style={{ marginTop: "-5px" }}>
                (eher belastend, belastend, sehr belastend)
              </p>
            </div>
            {negativeSampleData?.map((nData) => {
              return (
                <input
                  key={nData?.name}
                  value={nData?.relationshipQuality}
                  type='text'
                  disabled
                  className='text-gray-500 px-3 py-4 bg-white rounded-lg shadow'
                  style={{
                    width: 220,
                    height: 56,
                    boxShadow: "0px 0px 10px 0px rgba(17, 17, 17, 0.15)",
                  }}
                />
              );
            })}
          </div>
          <div className='flex-col justify-start items-center inline-flex gap-3'>
            <div className={`text-center ml-[-40px]`}>
              <IconButton
                sx={{ backgroundColor: "transparent !important" }}
                color='error'
                aria-label='Remove'
              ></IconButton>
            </div>
          </div>
        </div>
      </div>

      <Grid container>
        <Grid size={{ xs: 12, sm: 12, md: 12, xl: 12 }}>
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
              fontStyle: "italic",
              lineHeight: 1.6,
            }}
          >
            Was macht Angelika O.? Wie wirkt es auf Sie? Wie fühlen Sie sich
            dadurch? Was bewirkt es?
          </Typography>
        </Grid>
      </Grid>
      <Grid container>
        <Grid size={{ xs: 12, sm: 12, md: 12, xl: 12 }}>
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
            Sie wirkt die meiste Zeit sehr gestresst, das wirkt einschüchternd
            auf mich – ich fühle mich dadurch unwohl, traue mich nicht so recht
            ihr gegenüber etwas anzusprechen. Ich werde dadurch fahriger und
            mache mehr Fehler.
          </Typography>
        </Grid>
      </Grid>

      <Grid container>
        <Grid size={{ xs: 12, sm: 12, md: 12, xl: 12 }}>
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
              fontStyle: "italic",
              lineHeight: 1.6,
            }}
          >
            Wie gut sind Sie im Kontakt mit Angelika O.? Wie gut können Sie den
            Kontakt und die Nähe selbst bestimmen? Können Sie auch schwierige
            Situationen gemeinsam überstehen?
          </Typography>
        </Grid>
      </Grid>
      <Grid container>
        <Grid size={{ xs: 12, sm: 12, md: 12, xl: 12 }}>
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
            Wir kennen uns kaum – manchmal ist sie unvermittelt da, durch das
            Arbeitssetting kann ich auch die Nähe und Distanz nicht so richtig
            bestimmen.
          </Typography>
        </Grid>
      </Grid>
    </>
  );
};
export default SocialNetworkStep1;
