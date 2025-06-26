import { useContext, useEffect, useState } from "react";
import { Checkbox, FormControlLabel } from "@mui/material";
import dayjs from "dayjs";
import Image from "next/image";
import { Privatfahrzeug } from "@constants/index";
import { FormContext } from "@context/forms.context";
import { TravelExpenseFormData } from "@app-types/forms";

const TravelExpense = ({ todaysDate }: { todaysDate: string }) => {
  const { state } = useContext(FormContext);
  const travelExpenseData = (state?.stepAll as TravelExpenseFormData) || {};
  const date = new Date();

  const [grandTotalRegular, setGrandTotalRegular] = useState(0);
  const [grandTotalIncreased, setGrandTotalIncreased] = useState(0);

  const parseDate = (dateStr: string) => {
    if (!dateStr) return new Date();
    const [datePart, timePart] = dateStr.split(" ");
    if (!datePart || !timePart) return new Date();
    const [day, month, year] = datePart.split(".");
    const [hours, minutes] = timePart.split(":");

    return new Date(
      parseInt(year || '0'),
      parseInt(month || '1') - 1,
      parseInt(day || '1'),
      parseInt(hours || '0'),
      parseInt(minutes || '0')
    );
  };

  const today = new Date();
  const today_day = String(today.getDate()).padStart(2, "0");
  const today_month = String(today.getMonth() + 1).padStart(2, "0");
  const today_year = today.getFullYear();

  let companyVehicleAmount = 0;
  let accommodationCostsAmount =
    travelExpenseData?.reimbursementType === "Pauschale" && travelExpenseData?.end && travelExpenseData?.start
      ? Math.ceil((parseDate(travelExpenseData.end).getTime() - parseDate(travelExpenseData.start).getTime()) / (1000 * 60 * 60 * 24) - 1) * parseFloat(travelExpenseData?.overnightAllowance || '0')
      : 0;
  const multiplier = parseFloat(travelExpenseData?.multiplier || '0');

  let travelIncidentalCostsAmount = 0;
  let mealAllowanceTotal = 0;
  let mealAllowanceTotalIncreased = 0;
  let privateVehicleAmount = 0;
  let transportAmount = 0;

  useEffect(() => {
    setGrandTotalRegular(
      parseFloat(
        (companyVehicleAmount + accommodationCostsAmount + travelIncidentalCostsAmount + mealAllowanceTotal + privateVehicleAmount + transportAmount).toFixed(2)
      )
    );
    setGrandTotalIncreased(
      parseFloat(
        (companyVehicleAmount + accommodationCostsAmount + travelIncidentalCostsAmount + mealAllowanceTotalIncreased + privateVehicleAmount + transportAmount).toFixed(2)
      )
    );
  }, [
    companyVehicleAmount,
    travelIncidentalCostsAmount,
    transportAmount,
    mealAllowanceTotal,
    mealAllowanceTotalIncreased,
    privateVehicleAmount,
    accommodationCostsAmount,
  ]);

  return (
    <>
      <div className="content !pb-8">
        <div className="tworowpa toppaimp">
          <table className="tworowpart vertoptd">
            <tbody>
              <tr>
                <td className="auslagenerstattungsbeleg-pre w67">Reisekostenformular</td>
                <td className="systemica-header-logo hidden md:table-cell">
                  <a href="https://systemica-institut.de/">
                    <Image
                      src="data:image/png;base64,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"
                      alt="Systemica Docs"
                    />
                  </a>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="tworowpa">
          <table className="tworowpart vertoptd">
            <tbody>
              <tr>
                <td className="w67">
                  <div>
                    <div className="objecpa2">
                      <div className="angaben" style={{ paddingTop: "10px" }}>
                        Persönliche Angaben
                      </div>
                      <div className="spanText c6f7680">
                        <div className="headerLeftText">
                          {travelExpenseData?.title} {travelExpenseData?.firstName} {travelExpenseData?.lastName}
                          <br />
                          {travelExpenseData?.iban ? `IBAN: ${travelExpenseData?.iban}` : ""}
                          <br />
                        </div>
                      </div>
                    </div>
                  </div>
                </td>
                <td>
                  <div className="font8c drkgrecol" style={{ paddingTop: "12px" }}>
                    Systemisch-integrative Psychotherapie
                    <div className="spanText font8c">
                      <div className="smbma">
                        Anerkannte Ausbildungsstätte nach § 6 des
                        <br />
                        Psychotherapeutengesetzes
                      </div>
                    </div>
                  </div>

                  <div className="datepaim">{todaysDate}</div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="tworowpa pt-6">
          <div className="flex justify-between">
            <table className="auslagenerstat w-[90%]">
              <tbody>
                <tr>
                  <td width="36%" className="align-top">
                    <span className="angaben">Belegnummer</span>
                  </td>
                  <td>
                    <span className="spanText c6f7680">
                      {"RF" +
                        date.getDate().toString().padStart(2, "0") +
                        (date.getMonth() + 1).toString().padStart(2, "0") +
                        date.getFullYear().toString().slice(-2) +
                        "XX"}
                    </span>
                    <span className="spanText c6f7680 pl-8">
                      {travelExpenseData?.increasedMealAllowance === "true" && multiplier > 0 ? grandTotalIncreased : grandTotalRegular}€
                    </span>
                  </td>
                </tr>
                {multiplier > 0 && travelExpenseData?.increasedMealAllowance === "true" && (
                  <tr>
                    <td width="36%" className="align-top">
                      <span className="angaben">Multiplikator</span>
                    </td>
                    <td>
                      <span className="spanText c6f7680">{multiplier}</span>
                    </td>
                  </tr>
                )}
                <tr>
                  <td className="align-top">
                    <span className="angaben break-all">Reiseinformationen</span>
                  </td>
                  <td>
                    <span className="spanText c6f7680">{travelExpenseData?.travelType}</span>
                    <span className="spanText c6f7680 pl-8">
                      {travelExpenseData?.start} - {travelExpenseData?.end}
                    </span>
                  </td>
                </tr>
                <tr>
                  <td className="align-top">
                    <span className="angaben">Anlass</span>
                  </td>
                  <td>
                    <span className="spanText c6f7680">{travelExpenseData?.purpose}</span>
                  </td>
                </tr>
                <tr>
                  <td className="align-top">
                    <span className="angaben">Reiseziele</span>
                  </td>
                  <td>
                    <span className="spanText c6f7680">{travelExpenseData?.destinations}</span>
                  </td>
                </tr>
                <tr>
                  <td className="flex align-top">
                    <span className="angaben">Pauschalen</span>
                  </td>
                  <td>
                    <span className="spanText c6f7680">
                      Verpflegung {travelExpenseData?.mealAllowance24h}€/24h
                      <br />
                      Verpflegung {travelExpenseData?.mealAllowance8h}€/8h
                      <br />
                      Übernachtung {travelExpenseData?.overnightAllowance}€
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
            <Image
              alt="Systemica Docs"
              width="100"
              className="hidden sm:block"
              style={{ height: "fit-content" }}
              src="data:image/png;base64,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"
            />
          </div>
          <div className="pt-2">
            <table className="auslagenerstat w-full">
              <tbody>
                <tr>
                  <td width="30%" height="10%">
                    <span className="angaben">Fahrtkosten</span>
                  </td>
                  <td></td>
                </tr>
                {travelExpenseData?.companyVehicle?.map((item, index) => {
                  if (item?.amount) {
                    companyVehicleAmount += item?.amount ? parseFloat(item?.amount) : 0;
                    return (
                      <tr key={index}>
                        <td width="30%" className="align-top">
                          {index === 0 && <span className="angaben400">Firmenfahrzeug</span>}
                        </td>
                        <td className="align-top flex justify-between">
                          <span className="spanText c6f7680 w-full">{item?.fuelReceipt?.name}</span>
                          <span className="text-right align-top spanText c6f7680">{parseFloat(item?.amount).toFixed(2)}€</span>
                        </td>
                      </tr>
                    );
                  } else {
                    return null;
                  }
                })}
                {companyVehicleAmount > 0 && (
                  <tr>
                    <td colSpan={2} className="align-top">
                      <div className="text-right w-full">
                        <span className="spanText text-center c363f4a">{companyVehicleAmount.toFixed(2)}€</span>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
            <table className="auslagenerstat1 w-full">
              <tbody>
                <tr>
                  <td width="30%">
                    <span className="angaben400 align-top break-all">Privatfahrzeug</span>
                  </td>
                  <td colSpan={3}>
                    <span className="spanText c6f7680 break-all">{travelExpenseData?.licensePlate}</span>
                  </td>
                </tr>
                {travelExpenseData?.privateVehicle?.map((item) => {
                  const privateVehicle = Number(item?.mileage) * Privatfahrzeug;
                  privateVehicleAmount += privateVehicle ? privateVehicle : 0;
                  return (
                    <>
                      {item?.date && item?.startLocation && item?.endLocation && item?.mileage && (
                        <tr>
                          <td width="30%"></td>
                          <td>
                            <span className="spanText c6f7680 break-all">{dayjs(item?.date).format("DD.MM.YYYY")}</span>
                          </td>
                          <td>
                            <span className="spanText c6f7680 break-all">
                              {item?.startLocation} - {item?.endLocation}
                            </span>
                          </td>
                          <td>
                            <span className="spanText c6f7680">{item?.mileage} km</span>
                          </td>
                          <td className="text-right">
                            <span className="spanText c6f7680">{Number(privateVehicle).toFixed(2)}€</span>
                          </td>
                        </tr>
                      )}
                    </>
                  );
                })}

                {privateVehicleAmount > 0 && (
                  <tr>
                    <td colSpan={5} className="align-top angaben400">
                      <div className="text-right w-full">
                        <span className="spanText c363f4a">{privateVehicleAmount.toFixed(2)}€</span>
                      </div>
                    </td>
                  </tr>
                )}

                {travelExpenseData?.taxi?.map((item, index) => {
                  const transport = parseFloat(item?.amount || "0") ? parseFloat(item?.amount || "0") : 0;
                  transportAmount += transport;
                  return (
                    <>
                      <tr>
                        <td width="30%" className="align-top">
                          {index === 0 && <span className="angaben400">Öffentliche Verkehrsmittel</span>}
                        </td>
                        <td className="align-top">
                          <span className="spanText c6f7680">{item?.type}</span>
                        </td>
                        <td className="align-top" colSpan={2}>
                          <span className="spanText c6f7680 break-all">{item?.receipts?.name}</span>
                        </td>
                        <td></td>
                      </tr>
                      {item?.date && item?.startLocation && item?.endLocation && (
                        <tr>
                          <td width="30%"></td>
                          <td className="align-top">
                            <span className="spanText c6f7680">{dayjs(item?.date).format("DD.MM.YYYY")}</span>
                          </td>
                          <td className="align-top" colSpan={2}>
                            <span className="spanText c6f7680">
                              {item?.startLocation} - {item?.endLocation}
                            </span>
                          </td>
                          <td className="text-right align-top">
                            <span className="spanText c6f7680">{transport.toFixed(2)}€</span>
                          </td>
                        </tr>
                      )}
                    </>
                  );
                })}

                {transportAmount > 0 && (
                  <tr>
                    <td colSpan={5} className="align-top angaben400">
                      <div className="text-right w-full">
                        <span className="spanText c363f4a">{transportAmount.toFixed(2)}€</span>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
            <table className="auslagenerstat1 w-full mt-4">
              <tbody>
                {travelExpenseData?.mealAllowance && travelExpenseData?.mealAllowance?.length > 0 && (
                  <tr>
                    <td width="19%"></td>
                    <td width="9%"></td>
                    <td width="20%"></td>
                    <td width="8%" className="text-right">
                      {travelExpenseData.increasedMealAllowance === "true" && <span className="angaben400 align-top break-all">Erhöht</span>}
                    </td>
                    <td width="8%" className="text-right">
                      {travelExpenseData.increasedMealAllowance === "true" && <span className="angaben400 align-top break-all">Regulär</span>}
                    </td>
                  </tr>
                )}
                {travelExpenseData?.mealAllowance?.map((item, index) => {
                  const value =
                    index === 0 || travelExpenseData?.mealAllowance?.length === index + 1 ? travelExpenseData?.mealAllowance8h : travelExpenseData?.mealAllowance24h;
                  const valueNum = parseFloat(value || '0');
                  const breakfastAmount = item?.breakfast ? (valueNum * 20) / 100 : 0;
                  const lunchAmount = item?.lunch ? (valueNum * 40) / 100 : 0;
                  const dinnerAmount = item?.dinner ? (valueNum * 40) / 100 : 0;
                  const totalAmt = valueNum - (breakfastAmount + lunchAmount + dinnerAmount) || 0;
                  const finalAmount = totalAmt > 0 ? totalAmt : 0;
                  mealAllowanceTotal += finalAmount ? finalAmount : 0;
                  const increased = travelExpenseData.increasedMealAllowance === "true" && multiplier > 0 ? finalAmount * multiplier : finalAmount;
                  mealAllowanceTotalIncreased += increased ? increased : 0;
                  return (
                    <tr key={index}>
                      <td width="19%">{index === 0 && <span className="angaben break-all">Verpflegung</span>}</td>
                      <td width="9%">
                        <span className="spanText c6f7680 break-all">{item?.mealDate}</span>
                      </td>
                      <td width="20%">
                        <div className="flex flex-col sm:flex-row">
                          <FormControlLabel
                            sx={{ mr: "20px" }}
                            disabled
                            control={
                              <Checkbox
                                checked={item.breakfast ? true : false}
                                name={`mealAllowance[${index}].breakfast`}
                                icon={
                                  <span
                                    style={{
                                      width: "14px",
                                      height: "14px",
                                      display: "inline-block",
                                      border: "1px solid #a4a4a4",
                                      borderRadius: "2px",
                                    }}
                                  />
                                }
                                checkedIcon={
                                  <span
                                    style={{
                                      width: "14px",
                                      height: "14px",
                                      display: "flex",
                                      justifyContent: "center",
                                      alignItems: "center",
                                      border: "1px solid #1E9091",
                                      borderRadius: "2px",
                                      backgroundColor: "#1E9091",
                                    }}>
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" width="10px" height="10px">
                                      <path d="M20.285 5.57a.996.996 0 00-1.41 0L9 15.44l-3.88-3.88a.996.996 0 10-1.41 1.41l4.59 4.58a.996.996 0 001.41 0l10.57-10.58a.996.996 0 000-1.41z" />
                                    </svg>
                                  </span>
                                }
                                sx={{
                                  "&.Mui-disabled": {
                                    padding: "4px",
                                  },
                                  "& .MuiCheckbox-root": { display: "none" },
                                }}
                              />
                            }
                            label={
                              <span
                                style={{
                                  fontSize: 14,
                                  fontWeight: 400,
                                  color: "#6F7680",
                                  fontFamily: "Inter",
                                  padding: "0px !important",
                                }}>
                                Früh
                              </span>
                            }
                          />

                          <FormControlLabel
                            sx={{ mr: "20px" }}
                            disabled
                            control={
                              <Checkbox
                                checked={item.lunch ? true : false}
                                name={`mealAllowance[${index}].lunch`}
                                icon={
                                  <span
                                    style={{
                                      width: "14px",
                                      height: "14px",
                                      display: "inline-block",
                                      border: "1px solid #a4a4a4",
                                      borderRadius: "2px",
                                    }}
                                  />
                                }
                                checkedIcon={
                                  <span
                                    style={{
                                      width: "14px",
                                      height: "14px",
                                      display: "flex",
                                      justifyContent: "center",
                                      alignItems: "center",
                                      border: "1px solid #1E9091",
                                      borderRadius: "2px",
                                      backgroundColor: "#1E9091",
                                    }}>
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" width="10px" height="10px">
                                      <path d="M20.285 5.57a.996.996 0 00-1.41 0L9 15.44l-3.88-3.88a.996.996 0 10-1.41 1.41l4.59 4.58a.996.996 0 001.41 0l10.57-10.58a.996.996 0 000-1.41z" />
                                    </svg>
                                  </span>
                                }
                                sx={{
                                  "&.Mui-disabled": {
                                    padding: "4px",
                                  },
                                  "& .MuiCheckbox-root": { display: "none" },
                                }}
                              />
                            }
                            label={
                              <>
                                <span
                                  style={{
                                    fontSize: 14,
                                    fontWeight: 400,
                                    color: "#6F7680",
                                    fontFamily: "Inter",
                                  }}>
                                  Mittag
                                </span>
                              </>
                            }
                          />

                          <FormControlLabel
                            sx={{ mr: "20px" }}
                            disabled
                            control={
                              <Checkbox
                                checked={item.dinner ? true : false}
                                name={`mealAllowance[${index}].dinner`}
                                icon={
                                  <span
                                    style={{
                                      width: "14px",
                                      height: "14px",
                                      display: "inline-block",
                                      border: "1px solid #a4a4a4",
                                      borderRadius: "2px",
                                    }}
                                  />
                                }
                                checkedIcon={
                                  <span
                                    style={{
                                      width: "14px",
                                      height: "14px",
                                      display: "flex",
                                      justifyContent: "center",
                                      alignItems: "center",
                                      border: "1px solid #1E9091",
                                      borderRadius: "2px",
                                      backgroundColor: "#1E9091",
                                    }}>
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" width="10px" height="10px">
                                      <path d="M20.285 5.57a.996.996 0 00-1.41 0L9 15.44l-3.88-3.88a.996.996 0 10-1.41 1.41l4.59 4.58a.996.996 0 001.41 0l10.57-10.58a.996.996 0 000-1.41z" />
                                    </svg>
                                  </span>
                                }
                                sx={{
                                  "&.Mui-disabled": {
                                    padding: "4px",
                                  },
                                  "& .MuiCheckbox-root": { display: "none" },
                                }}
                              />
                            }
                            label={
                              <>
                                <span
                                  style={{
                                    fontSize: 14,
                                    fontWeight: 400,
                                    color: "#6F7680",
                                    fontFamily: "Inter",
                                  }}>
                                  Abend
                                </span>
                              </>
                            }
                          />
                        </div>
                      </td>
                      <td width="8%" className="text-right">
                        {travelExpenseData.increasedMealAllowance === "true" && <span className="spanText c6f7680">{increased.toFixed(2)}€</span>}
                      </td>
                      <td width="8%" className="text-right">
                        <span className="spanText c6f7680">{finalAmount.toFixed(2)}€</span>
                      </td>
                    </tr>
                  );
                })}

                {mealAllowanceTotal > 0 && (
                  <tr>
                    <td width="48%" colSpan={3}></td>
                    <td width="8%" className="text-right">
                      {travelExpenseData.increasedMealAllowance === "true" && (
                        <span className="spanText c363f4a">{mealAllowanceTotalIncreased.toFixed(2)}€</span>
                      )}
                    </td>
                    <td width="8%" className="text-right">
                      <span className="spanText c363f4a">{mealAllowanceTotal.toFixed(2)}€</span>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
            <table className="auslagenerstat1 w-full mt-4">
              <tbody>
                <tr>
                  <td width="30%" className="align-top">
                    <span className="angaben break-all">Übernachtung</span>
                  </td>
                  <td className="align-top" colSpan={2}>
                    {travelExpenseData?.reimbursementType && <span className="spanText c6f7680 break-all">Erstattungsart {travelExpenseData?.reimbursementType}</span>}
                  </td>
                </tr>
                {travelExpenseData?.reimbursementType === "Pauschale" && (
                  <tr>
                    <td width="30%"></td>
                    <td>
                      <span className="spanText c6f7680">
                        {Math.ceil((parseDate(travelExpenseData?.end || '').getTime() - parseDate(travelExpenseData?.start || '').getTime()) / (1000 * 60 * 60 * 24) - 1)} x{" "}
                        {travelExpenseData?.overnightAllowance}
                      </span>
                    </td>
                    <td className="text-right">
                      <span className="spanText c6f7680">{accommodationCostsAmount.toFixed(2)}€</span>
                    </td>
                  </tr>
                )}
                {travelExpenseData?.reimbursementType === "Tatsächliche Kosten" &&
                  travelExpenseData?.accommodationCosts?.map((item) => {
                    let costs = 0;
                    const meals = item?.meals ? parseFloat(item?.meals) : 0;
                    if (meals === 0) {
                      const checkInDate = dayjs(item?.checkIn).format("DD.MM.YYYY");
                      const mealAllowanceItem = travelExpenseData?.mealAllowance?.find((mealItem) => mealItem.mealDate === checkInDate);

                      if (mealAllowanceItem) {
                        const minusPerc = (mealAllowanceItem.breakfast ? 20 : 0) + (mealAllowanceItem.lunch ? 40 : 0) + (mealAllowanceItem.dinner ? 40 : 0);
                        const minusVal = (parseFloat(travelExpenseData?.mealAllowance24h || '0') * minusPerc) / 100;
                        costs = parseFloat(item?.costs || '0') > minusVal ? parseFloat(item?.costs || '0') - minusVal : 0;
                      } else {
                        costs = parseFloat(item?.costs || '0');
                      }
                    } else if (meals > 0) {
                      costs = parseFloat(item?.costs || '0') > meals ? parseFloat(item?.costs || '0') - meals : 0;
                    }

                    if (costs > 0) {
                      accommodationCostsAmount += costs > 0 ? costs : 0;
                    }
                    return (
                      <>
                        <tr>
                          <td width="30%"></td>
                          <td width="30%" className="align-top">
                            <span className="spanText c6f7680">{item?.receipts?.name}</span>
                          </td>
                        </tr>
                        <tr>
                          <td width="30%"></td>
                          <td width="30%" className="align-top">
                            <span className="spanText c6f7680">
                              {dayjs(item?.checkIn).format("DD.MM.YYYY")} - {dayjs(item?.checkOut).format("DD.MM.YYYY")}
                            </span>
                          </td>
                          <td className="align-top flex justify-between ml-[-40px] ">
                            <span className="spanText c6f7680 break-all">{parseFloat(item?.meals || "0") > 0 && `abzgl. ${item?.meals}€ Verpflegung`}</span>
                            <span className="spanText c6f7680">{costs.toFixed(2)}€</span>
                          </td>
                        </tr>
                      </>
                    );
                  })}

                {travelExpenseData?.reimbursementType === "Tatsächliche Kosten" && accommodationCostsAmount > 0 && (
                  <tr>
                    <td colSpan={3} className="align-top angaben400">
                      <div className="text-right w-full">
                        <span className="spanText c363f4a">{accommodationCostsAmount.toFixed(2)}€</span>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
            <table className="auslagenerstat1 w-full mt-4">
              <tbody>
                {travelExpenseData?.travelIncidentalCosts?.map((item, index) => {
                  travelIncidentalCostsAmount += item?.costs ? parseFloat(item?.costs) : 0;
                  return (
                    <tr key={index}>
                      <td width="30%" className="align-top">
                        {index === 0 && <span className="angaben break-all">Reisenebenkosten</span>}
                      </td>
                      <td width="20%" className="align-top">
                        <span className="spanText c6f7680 break-words">{item?.type}</span>
                      </td>
                      <td width="30%" className="align-top">
                        <span className="spanText c6f7680 break-words">{item?.receipts?.name}</span>
                      </td>
                      <td width="20%" className="text-right align-top">
                        <span className="spanText c6f7680">{parseFloat(item?.costs || "0").toFixed(2)}€</span>
                      </td>
                    </tr>
                  );
                })}
                {travelIncidentalCostsAmount > 0 && (
                  <tr>
                    <td colSpan={5} className="align-top angaben400">
                      <div className="text-right w-full">
                        <span className="spanText c363f4a">{travelIncidentalCostsAmount.toFixed(2)}€</span>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>

            <table className="auslagenerstat1 w-full mt-4">
              <tbody>
                <tr>
                  <td width="75%"></td>
                  <td className="text-right">
                    {travelExpenseData.increasedMealAllowance === "true" && <span className="angaben400 align-top break-all">Erhöht</span>}
                  </td>
                  <td className="text-right">
                    {travelExpenseData.increasedMealAllowance === "true" && <span className="angaben400 align-top break-all">Regulär</span>}
                  </td>
                </tr>
                <tr>
                  <td width="75%">
                    <span className="angaben">Gesamtbetrag</span>
                  </td>
                  <td className="text-right">
                    {travelExpenseData.increasedMealAllowance === "true" && (
                      <span className="spanText c6f7680">
                        {travelExpenseData.increasedMealAllowance === "true" && multiplier > 0 ? grandTotalIncreased : grandTotalRegular}€
                      </span>
                    )}
                  </td>
                  <td className="text-right">
                    <span className="spanText c6f7680">{grandTotalRegular}€</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="pt-10">
            <span className="spanText c6f7680">Die beantragende Person hat die Akkuratheit bestätigt.</span>
            <br />
            <span className="spanText c6f7680">{`${today_day}.${today_month}.${today_year}`}</span>
          </div>
        </div>
      </div>
    </>
  );
};
export default TravelExpense;