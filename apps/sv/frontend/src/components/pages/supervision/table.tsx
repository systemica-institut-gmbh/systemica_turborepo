import React, { useState } from "react";
import {
  Typography,
  TextField,
  MenuItem,
  Select,
  FormControl,
} from "@mui/material";
import { DesktopDatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { useEffect } from "react";
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs from "dayjs";
import {
  SupervisionItem,
  SupervisionErrorItem,
  SupervisionTableProps
} from '@app-types/supervision';

const Table = ({
  finalData,
  setFinalData,
  error,
  setError,
}: SupervisionTableProps) => {
  const [errorData, setErrorData] = useState<{ key: number; object: SupervisionErrorItem }[]>([]);

  const hasDuplicateDatumSettingAndTotalErrors = (array: SupervisionItem[]) => {
    const combinationsMap = new Map();
    const totalErrors: { key: number; object: SupervisionErrorItem }[] = [];

    for (let i = 0; i < array.length; i++) {
      const obj = array[i];
      if (!obj) continue;

      // Handle duplicates
      if (obj.date) {
        const combination = `${obj.date}-${obj.setting}`;

        if (combinationsMap.has(combination)) {
          const { index, existingObject } = combinationsMap.get(combination);
          const duplicateObj: SupervisionErrorItem = {
            date: obj.date,
            setting: obj.setting,
            value: obj.value,
            total: obj.total,
            firstName: obj.firstName,
            lastName: obj.lastName,
            superviseeId: obj.superviseeId,
            totalError: false
          };
          const existingObj: SupervisionErrorItem = {
            date: existingObject.date,
            setting: existingObject.setting,
            value: existingObject.value,
            total: existingObject.total,
            firstName: existingObject.firstName,
            lastName: existingObject.lastName,
            superviseeId: existingObject.superviseeId,
            totalError: false
          };
          totalErrors.push({ key: i, object: duplicateObj });
          totalErrors.push({ key: index, object: existingObj });
        } else {
          combinationsMap.set(combination, {
            index: i,
            existingObject: obj,
          });
        }
      }

      // Handle total errors
      if (
        obj?.date &&
        ((obj.setting === "Einzel" && obj.total < 1) ||
          (obj.setting === "Gruppe" && obj.total <= 1))
      ) {
        const totalErrorObj: SupervisionErrorItem = {
          date: obj.date,
          setting: obj.setting,
          value: obj.value,
          total: obj.total,
          firstName: obj.firstName,
          lastName: obj.lastName,
          superviseeId: obj.superviseeId,
          totalError: true
        };
        totalErrors.push({ key: i, object: totalErrorObj });
      }
    }

    return totalErrors.length > 0 ? totalErrors : null;
  };

  useEffect(() => {
    const updatedData = finalData?.map((nestedArray) =>
      nestedArray.map((item) => ({
        ...item,
        total: nestedArray.reduce(
          (acc, currItem) => acc + (currItem.value || 0),
          0
        ),
      }))
    );

    if (JSON.stringify(updatedData) !== JSON.stringify(finalData)) {
      setFinalData(updatedData);
    }

    const firstObjectsArray = finalData.map((subArray) => subArray[0]) as SupervisionItem[];
    const commonErrors = hasDuplicateDatumSettingAndTotalErrors(firstObjectsArray);

    if (commonErrors) {
      setErrorData(commonErrors);
      setError(true);
    } else {
      setErrorData([]);
      setError(false);
    }
  }, [finalData]);

  const handleAppend = () => {
    setFinalData((prevData) => [
      ...prevData,
      prevData[prevData.length - 1]?.map((item) => ({
        ...item,
        date: "",
        setting: "Einzel",
        value: 0,
        total: 0,
      })) || [],
    ]);
  };

  const handleChange = (
    e: any,
    name: "date" | "setting" | "value",
    index: number,
    i: string | number = "-1"
  ) => {
    setFinalData((prevData) => {
      const newData = prevData.map((nestedArray, arrayIndex) => {
        if (index !== arrayIndex) return nestedArray;

        return nestedArray.map((item, itemIndex) => {
          if (name === "date") {
            if (e === null || e === "Invalid Date") {
              return { ...item, date: "" };
            } else {
              // Handle dayjs object from DesktopDatePicker
              const dateObj = dayjs.isDayjs(e) ? e : dayjs(e);
              const formattedDate = dateObj.format('YYYY-MM-DD') + 'T00:00:00.000Z';
              return { ...item, date: formattedDate };
            }
          }

          if (name === "setting") {
            return { ...item, setting: e?.target?.value };
          }

          if (name === "value" && i !== "-1" && itemIndex === parseInt(String(i))) {
            return { ...item, value: e };
          }

          return item;
        });
      });
      return newData;
    });
  };

  const handleError = (index: number) => {
    const checkExist = errorData?.find(
      (item) => item?.key === index && item?.object?.totalError === false
    );
    return !!checkExist;
  };

  const handleTotalError = (index: number) => {
    const checkExist = errorData?.find(
      (item) =>
        ((item.object?.setting === "Einzel" && item.object.total < 1) ||
          (item.object?.setting === "Gruppe" && item.object.total <= 1)) &&
        item.key === index &&
        item.object?.totalError === true
    );
    return checkExist ? index : false;
  };

  return (
    <div className="w-full pt-12 overflow-x-auto">
      <div className="flex flex-row">
        <div className="flex flex-col">
          <div
            className={`w-[269px] p-7 h-[76px] border-r border-y border-solid border-[#e5e7eb] md:w-[269px] `}
            style={{ display: "flex", alignItems: "center" }}
          >
            <Typography
              sx={{
                fontWeight: 600,
                fontSize: "18px",
                lineHeight: "18px",
                color: "#363F4A",
              }}
            >
              Datum
            </Typography>
          </div>
          <div
            className={`w-[269px] p-7 h-[76px] border-r border-y border-solid border-[#e5e7eb] md:w-[269px] border-t-0`}
            style={{ display: "flex", alignItems: "center" }}
          >
            <Typography
              sx={{
                fontWeight: 600,
                fontSize: "18px",
                lineHeight: "18px",
                color: "#363F4A",
              }}
            >
              Setting
            </Typography>
          </div>
          <div
            className={`w-[269px] p-7 h-[76px] border-r border-y border-solid border-[#e5e7eb] md:w-[269px] border-t-0`}
            style={{ display: "flex", alignItems: "center" }}
          >
            <Typography
              sx={{
                fontWeight: 600,
                fontSize: "18px",
                lineHeight: "18px",
                color: "#363F4A",
              }}
            >
              Supervisand:innen
            </Typography>
          </div>
        </div>
        <LocalizationProvider dateAdapter={AdapterDayjs}>
          {finalData?.map((arr, index) => {
            return (
              <div className="flex flex-col" key={index}>
                <div
                  className={`flex items-center justify-around h-[76px] border-r border-y border-solid border-[#e5e7eb] md:w-[200px] p-4 pb-6`}
                >
                  <DesktopDatePicker
                    name="date"
                    value={arr[0]?.date ? dayjs(arr[0].date) : null}
                    orientation="portrait"
                    format="DD.MM.YY"
                    maxDate={dayjs()}
                    onChange={(e) => handleChange(e, "date", index)}
                    slotProps={{
                      textField: {
                        margin: "normal",
                        placeholder: "TT.MM.JJ",
                        error: error && handleError(index),
                        sx: {
                          "& legend": { display: "none" },
                          "& button svg": { fontSize: 16 },
                          width: 113,
                          height: 40,
                          "& .MuiPickersOutlinedInput-root": {
                            background: "#fff",
                            borderRadius: "8px",
                            boxShadow: "0px 0px 10px 0px rgba(17, 17, 17, 0.15)",
                            height: "40px !important",
                            "&:hover": {
                              boxShadow: error && handleError(index)
                                ? "0px 0px 10px 0px rgba(17, 17, 17, 0.15), inset 0 0 0 2px transparent"
                                : "0px 0px 10px 0px rgba(17, 17, 17, 0.15), inset 0 0 0 2px #44A6A7",
                              borderRadius: "4px",
                            },
                            "&.MuiPickers-focused": {
                              border: "2px solid transparent !important",
                            },
                            "&.MuiPickers-error": {
                              border: "2px solid #d32f2f",
                            },
                            "& fieldset": {
                              border: "none !important",
                            },
                          },
                          "& input": {
                            textAlign: "center",
                            fontSize: "1.5rem",
                            color: "#6F7680",
                            fontFamily: "Inter",
                          },
                          "& .MuiInputAdornment-root": {
                            marginLeft: 0,
                          },
                        },
                        InputProps: {
                          style: {
                            height: 40,
                            border: error && handleError(index) ? "2px solid #d32f2f" : "none",
                            borderRadius: "4px",
                            color: "#6f7680",
                            fontFamily: "Inter"
                          },
                        },
                      },
                    }}
                  />
                </div>

                <div
                  className={`flex items-center justify-around h-[76px] border-r border-y border-solid border-[#e5e7eb] md:w-[200px] border-t-0`}
                >
                  <FormControl>
                    <Select
                      value={arr[0]?.setting}
                      onChange={(event) => {
                        handleChange(event, "setting", index);
                      }}
                      className="bg-white rounded-lg shadow custom-select"
                      style={{
                        boxShadow: "0px 0px 10px 0px rgba(17, 17, 17, 0.15)",
                        borderRadius: error && handleError(index) ? "4px" : "0.5rem",
                        borderWidth: "2px",
                        borderColor: error && handleError(index) ? "#d32f2f" : "transparent",
                        width: "113px",
                        height: 40,
                        color: "rgb(107 114 128)",
                      }}
                    >
                      {["Einzel", "Gruppe"].map((option) => (
                        <MenuItem value={option} key={option}>
                          {option}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </div>

                <div
                  className={`flex items-center justify-around h-[76px] border-r border-y border-solid border-[#e5e7eb] md:w-[200px] border-t-0`}
                >
                  <FormControl>
                    <button
                      className={`text-center inline-flex justify-center items-center flex-row cursor-pointer bg-[#E2F2F2] ${handleTotalError(index) === index &&
                        handleTotalError(index) !== false &&
                        "customRedBtn"
                        }`}
                      style={{
                        width: 113,
                        height: 40,
                        borderRadius: 8,
                        color: "#005859",
                      }}
                      type="button"
                    >
                      <Typography
                        className="interFonts leading-6"
                        sx={{
                          fontWeight: 600,
                          fontSize: "1rem",
                        }}
                      >
                        {arr[0]?.total ? `Total ${arr[0]?.total}` : "{{}}"}
                      </Typography>
                    </button>
                  </FormControl>
                </div>
              </div>
            );
          })}
        </LocalizationProvider>

        <div className="flex flex-col w-full">
          <div
            className={`p-7 flex h-[76px] border-y border-solid border-[#e5e7eb] items-center w-full`}
          >
            <button
              className={"opacity-100 cursor-pointer"}
              style={{
                border: "dotted",
                borderColor: "#D9D9D9",
                borderRadius: "8px",
                backgroundColor: "white !important",
                color: "#6F7680",
                width: "113px",
                height: 40,
              }}
              onClick={handleAppend}
              type="button"
            >
              +
            </button>
          </div>
          <div
            className={`p-7 flex h-[76px] border-y border-solid border-[#e5e7eb] items-center w-full border-t-0`}
          >
            <button
              className={"opacity-100 cursor-pointer"}
              style={{
                border: "dotted",
                borderColor: "#D9D9D9",
                borderRadius: "8px",
                backgroundColor: "white !important",
                color: "#6F7680",
                width: "113px",
                height: 40,
              }}
              onClick={handleAppend}
              type="button"
            >
              +
            </button>
          </div>
          <div
            className={`p-7 flex h-[76px] border-y border-solid border-[#e5e7eb] items-center w-full border-t-0`}
          >
            <button
              className={"opacity-100 cursor-pointer"}
              style={{
                border: "dotted",
                borderColor: "#D9D9D9",
                borderRadius: "8px",
                backgroundColor: "white !important",
                color: "#6F7680",
                width: "113px",
                height: 40,
              }}
              onClick={handleAppend}
              type="button"
            >
              +
            </button>
          </div>
        </div>
      </div>

      <div className="flex flex-row">
        {finalData?.map((arr, i) => {
          return (
            <>
              {i == 0 && (
                <div className="flex flex-col">
                  {arr?.map((data, j) => {
                    return (
                      <div
                        className={`w-[269px] p-7 h-[76px] border-r border-y border-solid border-[#e5e7eb] md:w-[269px] border-t-0`}
                        key={"sqq" + j}
                        style={{ display: "flex", alignItems: "center" }}
                      >
                        <Typography
                          className={`suparvisand-box`}
                          sx={{
                            fontWeight: 600,
                            fontSize: "18px",
                            lineHeight: "18px",
                            color: "#6F7680",
                          }}
                        >
                          {data?.firstName + " " + data?.lastName}
                        </Typography>
                      </div>
                    );
                  })}
                </div>
              )}
              <div className="flex flex-col sd">
                {arr?.map((data, ii) => {
                  return (
                    <div
                      className={`flex items-center justify-around h-[76px] border-r border-y border-solid border-[#e5e7eb] md:w-[200px] p-4 border-t-0`}
                      key={ii}
                    >
                      <TextField
                        sx={{
                          "& legend": { display: "none" },
                          "& fieldset": {
                            top: 0,
                            borderWidth: "2px",
                            borderColor: "transparent",
                          },
                          "& .MuiOutlinedInput-root:hover fieldset": {
                            borderColor: "#44A6A7",
                          },
                          "& .MuiOutlinedInput-root.Mui-focused fieldset": {
                            borderColor: "#44A6A7",
                          },
                          "& input": {
                            textAlign: "center",
                            height: "0.4375em",
                            color: "#1E9091",
                            fontFamily: "Inter",
                            fontSize: 16,
                            fontWeight: 600,
                          },
                        }}
                        onChange={(e) => {
                          const value =
                            e?.target?.value >= "0"
                              ? parseInt(e?.target?.value)
                              : "";

                          handleChange(value, "value", i, ii);
                        }}
                        value={data?.value}
                        name="value"
                        type="number"
                        className="bg-white rounded-lg shadow"
                        style={{
                          width: 113,
                          height: 40,
                          boxShadow: "0px 0px 10px 0px rgba(17, 17, 17, 0.15)",
                          boxSizing: "border-box",
                          color: "rgb(107 114 128)",
                        }}
                      />
                    </div>
                  );
                })}
              </div>
            </>
          );
        })}
        <div className="flex flex-col w-full">
          {finalData?.[0]?.map((_, index) => {
            return (
              <div
                key={index}
                className={`p-7 flex h-[76px] border-y border-solid border-[#e5e7eb] items-center w-full border-t-0`}
              >
                <button
                  type="button"
                  className="opacity-0 hover:opacity-100 cursor-pointer"
                  style={{
                    border: "dotted",
                    borderColor: "#D9D9D9",
                    borderRadius: "8px",
                    backgroundColor: "white !important",
                    color: "#6F7680",
                    width: "113px",
                    height: 40,
                  }}
                  onClick={handleAppend}
                >
                  +
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Table;
