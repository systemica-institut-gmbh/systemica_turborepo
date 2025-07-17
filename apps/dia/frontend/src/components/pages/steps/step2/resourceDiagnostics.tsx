import { Box, Grid, IconButton, Typography } from "@mui/material";
import React, { useContext, useEffect, useState } from "react";
import { Delete } from "@mui/icons-material";
import { StepsContext } from "@context/steps.context";
import CssTextField from "@components/common/cssTextField";
import type { ResourceItem, ResourceArrayItem, ResourceStep } from "@app-types/resource";

interface Props {
  nextClicked: boolean;
  setNextClicked: (value: boolean) => void;
}

const ResourceDiagnosticsStep2: React.FC<Props> = ({ nextClicked, setNextClicked }) => {
  const { state, dispatch } = useContext(StepsContext);

  const initialResources: ResourceArrayItem[] = Array.from({ length: 12 }, (_, i) => ({
    rowIndex: i === 11 ? "R" : i,
    value: "",
  }));
  const [ressourcendiagnostik, setRessourcendiagnostik] = useState<ResourceItem[]>(
    state?.step1?.data && Array.isArray(state.step1.data) && state.step1.data.length > 0
      ? state.step1.data
      : [{ resource: "", otherArray: initialResources }]
  );

  const addMore = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    setRessourcendiagnostik(prev => [...prev, { resource: "", otherArray: initialResources }]);
  };

  const remove = (event: React.MouseEvent<HTMLButtonElement>, r: number) => {
    event.preventDefault();
    setRessourcendiagnostik(prev => prev.filter((_, i) => i !== r));
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    index: number,
    o: number | null = null
  ) => {
    const value = e.target.value;
    const inputName = e.target.name;

    if (value) {
      setNextClicked(false);
    }

    setRessourcendiagnostik(prev => {
      const newState = [...prev];
      const item = newState[index];

      if (!item) return prev;

      if (inputName === "resource") {
        item.resource = value;
      } else if (o !== null && item.otherArray) {
        const arrayItem = item.otherArray[o];
        if (arrayItem) {
          arrayItem.value = value;
        }
      }

      return newState;
    });
  };

  useEffect(() => {
    if (state?.step1) {
      dispatch({
        type: "STEP1",
        payload: {
          ...state.step1,
          data: ressourcendiagnostik,
        } as ResourceStep,
      });
    }
  }, [ressourcendiagnostik]);

  const containsAPZ = (arr: ResourceArrayItem[]) => {
    const values = arr
      .filter(
        (item) =>
          typeof item.rowIndex === "number" && item.rowIndex >= 0 && item.rowIndex <= 10
      )
      .map((item) => item.value)
      .join("");

    const aCount = values.split("A").length - 1;
    const pCount = values.split("P").length - 1;
    const zCount = values.split("Z").length - 1;

    return aCount === 1 && pCount === 1 && zCount === 1;
  };

  return (
    <Box>
      <Grid container>
        <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }}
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
            Bitte tragen Sie in die folgende Tabelle{" "}
            <span className='font-medium' style={{ color: "#1E9091" }}>
              12-20 Ihrer individuellen Ressourcen
            </span>{" "}
            in die erste Spalte ein. Kennzeichen Sie in den weiteren Spalten
            bitte die Stärke und Ausprägung der jeweiligen Ressource [0 –
            schwach ausgeprägt, 10 stark ausgeprägt], wie folgt:
          </Typography>
        </Grid>
      </Grid>
      <Grid container>
        <Grid size={{ xs: 12, sm: 12, md: 10, xl: 8 }}>
          <div className='flex justify-start items-center pl-2 mt-6 text-gray-500 pedding-0'>
            <div
              className='bg-white shadow-lg p-1 rounded-lg flex items-center justify-center'
              style={{ boxShadow: "0px 0px 10px 0px rgba(17, 17, 17, 0.15)" }}
            >
              <p
                className='text-center w-9 h-9 flex items-center font-medium justify-center'
                style={{ fontSize: 18 }}
              >
                A
              </p>
            </div>
            <div
              className='ml-3 font-normal text-gray-500 leading-6 interFonts'
              style={{ fontSize: 18 }}
            >
              für{" "}
              <span className='font-medium' style={{ color: "#1E9091" }}>
                Ausgangszustand
              </span>
              , also den Durchschnitt über die letzten 3 Monate
            </div>
          </div>
        </Grid>
      </Grid>
      <Grid container>
        <Grid size={{ xs: 12, sm: 12, md: 10, xl: 8 }}>
          <div className='flex justify-start items-center pl-2 mt-3 text-gray-500 pedding-0'>
            <div
              className='bg-white shadow-lg p-1 rounded-lg flex items-center justify-center'
              style={{ boxShadow: "0px 0px 10px 0px rgba(17, 17, 17, 0.15)" }}
            >
              <p
                className='text-center w-9 h-9 flex items-center font-medium justify-center'
                style={{ fontSize: 18 }}
              >
                P
              </p>
            </div>
            <div
              className='ml-3 font-normal text-gray-500 leading-6 interFonts'
              style={{ fontSize: 18 }}
            >
              für{" "}
              <span className='font-medium' style={{ color: "#1E9091" }}>
                Potential
              </span>
              , also der von Ihnen eingeschätzte maximal mögliche
              Erreichungsgrad, in anderen Worten, das was Sie sich maximal
              zutrauen zu erreichen
            </div>
          </div>
        </Grid>
      </Grid>
      <Grid container>
        <Grid size={{ xs: 12, sm: 12, md: 10, xl: 8 }}>
          <div className='flex justify-start items-center pl-2 mt-3 text-gray-500 pedding-0'>
            <div
              className='bg-white shadow-lg p-1 rounded-lg flex items-center justify-center'
              style={{ boxShadow: "0px 0px 10px 0px rgba(17, 17, 17, 0.15)" }}
            >
              <p
                className='text-center w-9 h-9 flex font-medium items-center justify-center'
                style={{ fontSize: 18 }}
              >
                Z
              </p>
            </div>
            <div
              className='ml-3 font-normal text-gray-500 leading-6 interFonts'
              style={{ fontSize: 18 }}
            >
              für{" "}
              <span className='font-medium' style={{ color: "#1E9091" }}>
                Zielzustand
              </span>
              , also der von Ihnen gewünschte Zielzustand nach der Behandlung
            </div>
          </div>
        </Grid>
      </Grid>
      <Grid container>
        <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }}
          className='pedding-0'
          sx={{ pl: 1, pr: 1 }}
        >
          <Typography
            sx={{
              ml: 0,
              mt: 5,
              fontWeight: 700,
              fontSize: 20,
              lineHeight: 1.6,
              color: "#363F4A",
              fontFamily: "Metropolis",
              fontStyle: "normal",
            }}
          >
            Ressourcendiagnostik
          </Typography>
        </Grid>
      </Grid>
      <Grid container>
        <Grid size={{ xs: 12, sm: 12, md: 12, xl: 12 }}>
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
            In der Spalte{" "}
            <span className='font-medium' style={{ color: "#1E9091" }}>
              Relevanz
            </span>
            , sollen Sie von 0-10 einschätzen, inwieweit die Ressource und deren
            gewünschter Zielzustand eine Bedeutung für Sie und die Behandlung
            hat [0 – wenig bedeutsam, 10 – sehr bedeutsam].
          </Typography>
        </Grid>
      </Grid>
      <div className='scrollable-box-container'>
        {ressourcendiagnostik.map((item, r) => {
          const isZeroToTenFilled = item?.otherArray?.some(
            (arr) => arr?.rowIndex !== "R" && arr?.value !== ""
          );
          const containsAPZa =
            isZeroToTenFilled && containsAPZ(item?.otherArray); // if 0 to 10 filled and contains APZ then returns true
          const valueR = item?.otherArray[item?.otherArray?.length - 1]?.value;
          const parseIntValue = parseInt(
            valueR || ""
          ); // R value

          const contains0to10Ra =
            typeof parseIntValue === "number" &&
            !isNaN(parseIntValue) &&
            parseIntValue >= 0 &&
            parseIntValue <= 10; // if R is between 0 to 10 then returns true

          const isResourceEmpty = item?.resource.trim() === "";
          const isResourceNotValid =
            (isResourceEmpty && (isZeroToTenFilled || valueR !== "")) ||
            (nextClicked && isResourceEmpty && r === 0);
          return (
            <div
              className={`input-group flex gap-2 pt-4 items-center`}
              key={`resource${r}`}
            >
              <div className='flex-col justify-start items-center inline-flex gap-5'>
                {r === 0 && (
                  <div className='text-gray-700 text-lg font-semibold metropolisFonts'>
                    Index
                  </div>
                )}
                <input
                  disabled
                  type='text'
                  className='px-2 py-4 bg-white rounded-lg box-wdth-hgt gap-2.5 text-gray-500 text-center interFonts'
                  value={r + 1}
                />
              </div>
              <div className='flex-col justify-start items-center inline-flex gap-5'>
                {r === 0 && (
                  <div className='text-gray-700 text-lg font-semibold metropolisFonts'>
                    Ressource
                  </div>
                )}
                <CssTextField
                  sx={{
                    "& legend": { display: "none" },
                    "& fieldset": {
                      top: 0,
                      borderWidth: "2px",
                      borderColor: isResourceNotValid
                        ? "#d32f2f"
                        : "transparent",
                    },
                    "& .MuiOutlinedInput-root:hover fieldset": {
                      borderColor: isResourceNotValid ? "#d32f2f" : "#44A6A7",
                    },
                    "& .MuiOutlinedInput-root.Mui-focused fieldset": {
                      borderColor: isResourceNotValid ? "#d32f2f" : "#44A6A7",
                    },
                    "& input": {
                      textAlign: "center",
                    },
                  }}
                  name='resource'
                  type='text'
                  className='px-2 py-4 bg-white rounded-lg shadow gap-2.5 text-gray-500'
                  style={{
                    width: 142,
                    minHeight: 56,
                    height: "auto",
                    boxShadow: "0px 0px 10px 0px rgba(17, 17, 17, 0.15)",
                  }}
                  onChange={(e) => handleChange(e, r)}
                  value={item?.resource}
                  multiline
                  rows={1}
                />
              </div>
              {item?.otherArray?.map((arr, o) => {
                const tenAndRCondi =
                  (arr?.rowIndex !== "R" && !containsAPZa) ||
                  (arr?.rowIndex === "R" && !contains0to10Ra);
                const checkValidBox =
                  ((isZeroToTenFilled || !isResourceEmpty || valueR !== "") &&
                    tenAndRCondi) ||
                  (nextClicked && tenAndRCondi && r === 0);
                return (
                  <div
                    className='flex-col justify-start items-center inline-flex gap-5'
                    key={`gr${o}`}
                  >
                    {r === 0 && (
                      <div className='text-gray-700 text-lg font-semibold metropolisFonts'>
                        {arr.rowIndex}
                      </div>
                    )}
                    <CssTextField
                      sx={{
                        "& legend": { display: "none" },
                        "& fieldset": {
                          top: 0,
                          borderWidth: "2px",
                          borderColor: checkValidBox
                            ? "#d32f2f"
                            : "transparent",
                        },
                        "& .MuiOutlinedInput-root:hover fieldset": {
                          borderColor: checkValidBox ? "#d32f2f" : "#44A6A7",
                        },
                        "& .MuiOutlinedInput-root.Mui-focused fieldset": {
                          borderColor: checkValidBox ? "#d32f2f" : "#44A6A7",
                        },
                        "& input": {
                          textAlign: "center",
                        },
                      }}
                      name='otherArray'
                      type='text'
                      className='px-2 py-4 bg-white rounded-lg box-wdth-hgt text-gray-500 text-center'
                      onChange={(e) => handleChange(e, r, o)}
                      value={arr?.value}
                    />
                  </div>
                );
              })}
              <div
                className={`flex-col justify-center items-center inline-flex h-full ${r === 0 ? "mt-0 mb-[-50px] ml-[-17px]" : "ml-[-10px]"
                  }`}
                key={`remove${r}`}
              >
                <IconButton
                  sx={{ backgroundColor: "transparent !important" }}
                  color='error'
                  aria-label='Remove'
                  onClick={(event) => r > 0 && remove(event, r)}
                >
                  {r > 0 && <Delete />}
                </IconButton>
              </div>
            </div>
          );
        })}
      </div>

      <div className='flex-col justify-start items-center inline-flex gap-5 btnwhitebg pt-4 w-full addMore'>
        <button
          className='border font-normal border-dashed border-gray-300 rounded-lg bg-white py-2 interFonts w-full text-gray-500 h-14'
          onClick={(event) => addMore(event)}
          style={{ lineHeight: "20px" }}
        >
          Bitte klicken, um eine Ressource hinzuzufügen
        </button>
      </div>
    </Box>
  );
};

export default ResourceDiagnosticsStep2;