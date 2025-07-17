import { Grid, IconButton, Typography } from "@mui/material";

const BiographicalLifelineStep1 = () => {
  const sampleData = [
    {
      Index: "1",
      Stichwort: "Geburt",
      Lebensjahr: "0",
      Valenz: "neutral",
      Intensität: "0",
      Beschreibung: "geplanter Kaiserschnitt",
    },
    {
      Index: "2",
      Stichwort: "Einschulung",
      Lebensjahr: "6",
      Valenz: "positiv",
      Intensität: "5",
      Beschreibung: "aufregender erster Tag, ganze Familie war da",
    },
    {
      Index: "3",
      Stichwort: "Umzug",
      Lebensjahr: "8",
      Valenz: "negativ",
      Intensität: "3",
      Beschreibung: "Schulwechsel und Wohnungswechsel",
    },
    {
      Index: "4",
      Stichwort: "9. Klasse",
      Lebensjahr: "15",
      Valenz: "negativ",
      Intensität: "8",
      Beschreibung: "Viel Streit und Ausgrenzung",
    },
    {
      Index: "5",
      Stichwort: "Abschluss",
      Lebensjahr: "16",
      Valenz: "positiv",
      Intensität: "6",
      Beschreibung: "endlich Realschulabschluss!",
    },
    {
      Index: "6",
      Stichwort: "Erste Partnerschaft",
      Lebensjahr: "17",
      Valenz: "positiv",
      Intensität: "8",
      Beschreibung: "Im Tanzkurs kennengelernt",
    },
    {
      Index: "7",
      Stichwort: "Ausbildung",
      Lebensjahr: "17",
      Valenz: "positiv",
      Intensität: "5",
      Beschreibung: "Mechatroniker",
    },
    {
      Index: "8",
      Stichwort: "Moped-Unfall",
      Lebensjahr: "18",
      Valenz: "negativ",
      Intensität: "8",
      Beschreibung: "2 Wochen Krankenhaus",
    },
    {
      Index: "9",
      Stichwort: "Abschluss",
      Lebensjahr: "21",
      Valenz: "positiv",
      Intensität: "6",
      Beschreibung: "Guter Abschluss",
    },
    {
      Index: "10",
      Stichwort: "Arbeitsbeginn",
      Lebensjahr: "21",
      Valenz: "positiv",
      Intensität: "3",
      Beschreibung: "Übernahme durch Ausbildung",
    },
    {
      Index: "11",
      Stichwort: "Zusammenziehen",
      Lebensjahr: "23",
      Valenz: "positiv",
      Intensität: "8",
      Beschreibung: "Erste gemeinsame Wohnung",
    },
    {
      Index: "12",
      Stichwort: "Trennung",
      Lebensjahr: "25",
      Valenz: "negativ",
      Intensität: "10",
      Beschreibung: "Sie ist fremdgegangen",
    },
    {
      Index: "13",
      Stichwort: "Krankheitstage",
      Lebensjahr: "25",
      Valenz: "negativ",
      Intensität: "8",
      Beschreibung: "Längere Arbeitsunfähigkeit",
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
            Bitte füllen Sie mindestens für 10 bis 15 für Sie zentrale
            Lebensereignisse die folgenden Angaben aus und lassen Sie
            sich dabei ausreichend Zeit.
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
            Für uns von Interesse sind besonders einschneidende oder auch
            prägende Lebensereignisse mit nachhaltigen Auswirkungen, die Ihnen
            bis heute gut in Erinnerung geblieben sind. Zusätzlich sollen Sie
            angeben, ob Sie das jeweilige Lebensereignis als positiv oder
            negativ bewerten.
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
            Falls Sie Ihre Einschulung als prägendes Lebensereignis benennen möchten,
            könnten Sie als Stichwort „Einschulung“ wählen und unter „Lebensjahr“ das
            6. Lebensjahr eingeben. Das Lebensereignis könnten Sie als positiv
            bewerten und eine Intensität zwischen 0 und 10 wählen - in diesem Fall
            beispielsweise 5. Zuletzt könnten Sie unter Beschreibung etwas formulieren,
            wie: „aufregender erster Tag, ganze Familie war da“.
          </Typography>
        </Grid>
      </Grid>
      <div className='scrollable-box-container !pt-5'>
        {sampleData?.map((sData, i) => {
          return (
            <div className='input-group flex gap-2' key={`${sData?.Index}-${i}`}>
              <div className='flex-col justify-start items-center text-center gap-5'>
                {i === 0 && (
                  <div className='text-gray-700 text-md font-semibold metropolisFonts pb-5'>
                    Index
                  </div>
                )}
                <input
                  disabled
                  type='text'
                  className='px-3 py-4 bg-white rounded-lg shadow text-gray-500'
                  style={{
                    width: 59,
                    height: 56,
                    boxShadow: "0px 0px 10px 0px rgba(17, 17, 17, 0.15)",
                    textAlign: "center",
                  }}
                  value={sData?.Index}
                />
              </div>
              <div className='flex-col justify-start items-center text-center gap-5'>
                {i === 0 && (
                  <div className='text-gray-700 text-md font-semibold metropolisFonts pb-5'>
                    Stichwort
                  </div>
                )}
                <div
                  className='px-9 py-4 bg-white rounded-lg justify-start items-start gap-2.5 text-center'
                  style={{
                    width: 250,
                    height: 56,
                    boxShadow: "0px 0px 10px 0px rgba(17, 17, 17, 0.15)",
                  }}
                >
                  <div className='text-gray-500 text-base font-normal leading-normal tracking-tight'>
                    {sData?.Stichwort}
                  </div>
                </div>
              </div>
              <div className='flex-col justify-start items-center text-center gap-5'>
                {i === 0 && (
                  <div className='text-gray-700 text-md font-semibold metropolisFonts pb-5'>
                    Lebensjahr
                  </div>
                )}
                <input
                  value={sData?.Lebensjahr}
                  type='text'
                  disabled
                  className='text-gray-500 px-3 py-4 bg-white rounded-lg shadow text-center'
                  style={{
                    width: 100,
                    height: 56,
                    boxShadow: "0px 0px 10px 0px rgba(17, 17, 17, 0.15)",
                  }}
                />
              </div>
              <div className='flex-col justify-start items-center text-center gap-5'>
                {i === 0 && (
                  <div className='text-gray-700 text-md font-semibold metropolisFonts pb-2'>
                    <p className='text-center'>Valenz</p>
                    <p className='pinnerText' style={{ marginTop: -3 }}>
                      (positiv, negativ)
                    </p>
                  </div>
                )}
                <input
                  value={sData?.Valenz}
                  type='text'
                  disabled
                  className='text-gray-500 px-3 py-4 bg-white rounded-lg shadow'
                  style={{
                    width: 80,
                    height: 56,
                    boxShadow: "0px 0px 10px 0px rgba(17, 17, 17, 0.15)",
                  }}
                />
              </div>
              <div className='flex-col justify-start items-center text-center gap-5'>
                {i === 0 && (
                  <div className='text-gray-700 text-md font-semibold metropolisFonts pb-2'>
                    <p className='text-center'>Intensität</p>
                    <p className='pinnerText' style={{ marginTop: -3 }}>
                      (0 bis 10)
                    </p>
                  </div>
                )}
                <input
                  value={sData?.Intensität}
                  type='text'
                  disabled
                  className='text-gray-500 px-3 py-4 bg-white rounded-lg shadow text-center'
                  style={{
                    width: 80,
                    height: 56,
                    boxShadow: "0px 0px 10px 0px rgba(17, 17, 17, 0.15)",
                  }}
                />
              </div>
              <div className='flex-col justify-start items-center text-center gap-5'>
                {i === 0 && (
                  <div className='text-gray-700 text-md font-semibold metropolisFonts pb-5'>
                    <p className='text-center'>Beschreibung</p>
                  </div>
                )}
                <textarea
                  value={sData?.Beschreibung}
                  disabled
                  className='text-gray-500 px-3 py-4 bg-white rounded-lg shadow'
                  style={{
                    width: 400,
                    height: 56,
                    boxShadow: "0px 0px 10px 0px rgba(17, 17, 17, 0.15)",
                    resize: "none", // Prevent resizing
                  }}
                />
              </div>

              <div
                className={`flex-col justify-center items-center inline-flex h-full mt-0 ml-[-40px]`}
                key={`remove1`}
              >
                <IconButton
                  sx={{ backgroundColor: "transparent !important" }}
                  color='error'
                  aria-label='Remove'
                ></IconButton>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
};
export default BiographicalLifelineStep1;
