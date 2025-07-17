import { Box, Modal, IconButton } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

const Help = ({ open, setOpen }: { open: boolean, setOpen: (open: boolean) => void }) => {
  const modelStyle = {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    bgcolor: "background.paper",
    border: "1px solid #fff",
    borderRadius: "10px",
    boxShadow: 24,
    overflowY: "auto",
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <Modal
      keepMounted
      open={open}
      onClose={() => handleClose()}
      aria-labelledby='keep-mounted-modal-title'
      aria-describedby='keep-mounted-modal-description'
    >
      <Box sx={modelStyle} className='model-box'>
        <div className='help-main'>
          <div className='help-content'>
            <IconButton
              edge='end'
              color='inherit'
              aria-label='close'
              onClick={handleClose}
              className='modelCloseIcon'
              sx={{
                position: "absolute",
                top: 10,
                mr: 0,
                backgroundColor: "#eff8f8 !important",
              }}
            >
              <CloseIcon />
            </IconButton>
            <svg
              width='16'
              height='16'
              viewBox='0 0 16 16'
              fill='none'
              xmlns='http://www.w3.org/2000/svg'
            >
              <path
                fillRule='evenodd'
                clipRule='evenodd'
                d='M8 0C3.5888 0 0 3.5888 0 8C0 12.4112 3.5888 16 8 16C12.4112 16 16 12.4112 16 8C16 3.5888 12.4112 0 8 0ZM8 3.28C8.57438 3.28 9.04 3.74562 9.04 4.32C9.04 4.89438 8.57438 5.36 8 5.36C7.42562 5.36 6.96 4.89438 6.96 4.32C6.96 3.74562 7.42562 3.28 8 3.28ZM9.92 12.32H6.4C6.04654 12.32 5.76 12.0335 5.76 11.68C5.76 11.3265 6.04654 11.04 6.4 11.04H7.52V7.52H6.88C6.52654 7.52 6.24 7.23346 6.24 6.88C6.24 6.52654 6.52654 6.24 6.88 6.24H8.16C8.51346 6.24 8.8 6.52654 8.8 6.88V11.04H9.92C10.2735 11.04 10.56 11.3265 10.56 11.68C10.56 12.0335 10.2735 12.32 9.92 12.32Z'
                fill='#1E9091'
              />
            </svg>
            <div style={{ paddingLeft: 8 }} className='modelHeader'>
              Mögliche Ideen für Individuelle Ressourcen in verschiedenen
              Bereichen
            </div>
          </div>
          <div
            className='helpModelMainBox'
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 16,
              overflowX: "auto",
              paddingLeft: 6,
              paddingRight: 6,
            }}
          >
            <div className='content text-left'>
              <table width='100%'>
                <thead>
                  <tr className='tableRow flex w-full'>
                    <td
                      className='tableHeadTr text-left metropolisFonts font-semibold icon-btn block'
                      style={{ width: "40%" }}
                    >
                      Beispielressource
                    </td>
                    <td
                      className='tableHeadTr text-left metropolisFonts font-semibold icon-btn block'
                      style={{ width: "60%" }}
                    >
                      Mögliche Fragestellungen zur Ressource
                    </td>
                  </tr>

                  <tr className='tableRow flex w-full'>
                    <td
                      className='text-left InterFonts text-base font-normal inline-flex gap-10 py-2 items-start'
                      style={{ color: "#6f7680", width: "40%" }}
                    >
                      gute and günstige Lebensbedingungen
                    </td>
                    <td
                      className='text-left InterFonts text-base font-normal inline-flex gap-10 py-2 items-start'
                      style={{ color: "#6f7680", width: "60%" }}
                    >
                      Welche Bereiche in Ihrem Berufs- und/ oder Privatleben
                      erleben oder erlebten Sie zufriedenstellend und
                      befriedigend?
                    </td>
                  </tr>

                  <tr className='tableRow flex w-full'>
                    <td
                      className='text-left InterFonts text-base font-normal inline-flex gap-10 py-2 items-start'
                      style={{ color: "#6f7680", width: "40%" }}
                    >
                      angemessene Lebensziele und Motivation
                    </td>
                    <td
                      className='text-left InterFonts text-base font-normal inline-flex gap-10 py-2 items-start'
                      style={{ color: "#6f7680", width: "60%" }}
                    >
                      Was möchten Sie erreichen und verwirklichen? Wie weit sind
                      Sie bereits? Zu was sind Sie motiviert
                    </td>
                  </tr>

                  <tr className='tableRow flex w-full'>
                    <td
                      className='text-left InterFonts text-base font-normal inline-flex gap-10 py-2 items-start'
                      style={{ color: "#6f7680", width: "40%" }}
                    >
                      bewusste Selbstreflexion
                    </td>
                    <td
                      className='text-left InterFonts text-base font-normal inline-flex gap-10 py-2 items-start'
                      style={{ color: "#6f7680", width: "60%" }}
                    >
                      Welches Wissen, Kenntnisse und Ideen haben Sie über Ihre
                      Problementstehung?
                    </td>
                  </tr>

                  <tr className='tableRow flex w-full'>
                    <td
                      className='text-left InterFonts text-base font-normal inline-flex gap-10 py-2 items-start'
                      style={{ color: "#6f7680", width: "40%" }}
                    >
                      herausragende Fähigkeiten
                    </td>
                    <td
                      className='text-left InterFonts text-base font-normal inline-flex gap-10 py-2 items-start'
                      style={{ color: "#6f7680", width: "60%" }}
                    >
                      Welche Fähigkeiten haben Sie, die sie von anderen
                      unterscheidet?
                    </td>
                  </tr>

                  <tr className='tableRow flex w-full'>
                    <td
                      className='text-left InterFonts text-base font-normal inline-flex gap-10 py-2 items-start'
                      style={{ color: "#6f7680", width: "40%" }}
                    >
                      wenig problemassoziierte Bereiche
                    </td>
                    <td
                      className='text-left InterFonts text-base font-normal inline-flex gap-10 py-2 items-start'
                      style={{ color: "#6f7680", width: "60%" }}
                    >
                      In welchen Lebensbereichen fühlen Sie sich wohl? Welche
                      schönen Erinnerungen haben Sie?
                    </td>
                  </tr>

                  <tr className='tableRow flex w-full'>
                    <td
                      className='text-left InterFonts text-base font-normal inline-flex gap-10 py-2 items-start'
                      style={{ color: "#6f7680", width: "40%" }}
                    >
                      Ausnahmen oder abgeschwächte Symptome
                    </td>
                    <td
                      className='text-left InterFonts text-base font-normal inline-flex gap-10 py-2 items-start'
                      style={{ color: "#6f7680", width: "60%" }}
                    >
                      In welchen Bereichen erleben Sie Ihre Probleme schwächer
                      oder gar nicht? Ist das Problematische Erleben und
                      Verhalten auf bestimmte Orte, Zeitpunkte oder Stimmungen
                      beschränkt?
                    </td>
                  </tr>

                  <tr className='tableRow flex w-full'>
                    <td
                      className='text-left InterFonts text-base font-normal inline-flex gap-10 py-2 items-start'
                      style={{ color: "#6f7680", width: "40%" }}
                    >
                      Problembewältigungsideen
                    </td>
                    <td
                      className='text-left InterFonts text-base font-normal inline-flex gap-10 py-2 items-start'
                      style={{ color: "#6f7680", width: "60%" }}
                    >
                      Gibt es positive Gedanken und Überzeugungen, die es Ihnen
                      erleichtern, sich schwierigen Situationen auszusetzen?
                    </td>
                  </tr>

                  <tr className='tableRow flex w-full'>
                    <td
                      className='text-left InterFonts text-base font-normal inline-flex gap-10 py-2 items-start'
                      style={{ color: "#6f7680", width: "40%" }}
                    >
                      Hilfreiche zwischenmenschliche Beziehungun
                    </td>
                    <td
                      className='text-left InterFonts text-base font-normal inline-flex gap-10 py-2 items-start'
                      style={{ color: "#6f7680", width: "60%" }}
                    >
                      Haben Sie Wichtige Bezugspersonen, Familie und
                      Freundschaften?
                    </td>
                  </tr>
                </thead>
              </table>
            </div>
          </div>
        </div>
      </Box>
    </Modal>
  );
};

export default Help;
