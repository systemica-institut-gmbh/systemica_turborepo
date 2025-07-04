"use client";

import { useEffect, useState } from "react";
import TextField from "@ui-mui/textField";
import { Box, Button, Grid, Typography } from "@mui/material";
import toast from "react-hot-toast";
import axiosInstance from "@utils/axiosInstance";
import { SOMETHING_WRONG } from "@constants/index";
import ModelDialogue from "@ui-mui/modelDialogue";
import { useLoading } from "@context/loading.context";
import { UserData } from "@app-types/user";
import { useRouter } from "next/navigation";

const Admin = () => {
  const { setLoading } = useLoading();
  const [list, setList] = useState<UserData[]>([]);
  const [searchData, setSearchData] = useState<UserData[]>([]);
  const [open, setOpen] = useState(false);
  const [selectedId, setSelectedId] = useState("");
  const [status, setStatus] = useState(0);

  const router = useRouter();

  async function fetchData() {
    try {
      const response = await axiosInstance.get(`/kontoeinstellungen/all`);
      const responseData = response?.data?.data;
      if (response?.status === 200) {
        setList(responseData);
        setSearchData(responseData);
        setLoading(false);
      } else {
        setLoading(false);
        toast.error(SOMETHING_WRONG);
      }
    } catch (error: any) {
      if (error?.response?.status === 401 || error?.response?.status === 403) {
        router.push("/login");
      } else if (error?.response?.data?.message) {
        setLoading(false);
        toast.error(error?.response?.data?.message);
      } else {
        setLoading(false);
        toast.error(SOMETHING_WRONG);
      }
    }
  }

  useEffect(() => {
    const checkIsAdmin = localStorage.getItem("sv-is-admin");
    if (checkIsAdmin === "1") {
      setLoading(true);
      fetchData();
    } else {
      router.push("/landing");
    }
  }, []);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const searchTerm = e?.target?.value;
    const lowerCaseSearchTerm = searchTerm.toLowerCase();
    const filteredResults = list.filter((item) => {
      const email = item?.email?.toLowerCase();
      const firstName = item?.firstName?.toLowerCase();
      const lastName = item?.lastName?.toLowerCase();
      return (
        email?.includes(lowerCaseSearchTerm) ||
        firstName?.includes(lowerCaseSearchTerm) ||
        lastName?.includes(lowerCaseSearchTerm)
      );
    });
    setSearchData(filteredResults);
  };

  const handleBlockUnBlock = async () => {
    try {
      const response = await axiosInstance.post(`/changeStatus/${selectedId}`, {
        status: status,
      });
      if (response?.status === 200) {
        setSelectedId("");
        setStatus(0);
        fetchData();
      } else {
        setLoading(false);
        toast.error(SOMETHING_WRONG);
      }
    } catch (error: any) {
      if (error?.response?.status === 401 || error?.response?.status === 403) {
        router.push("/login");
      } else if (error?.response?.data?.message) {
        setLoading(false);
        toast.error(error?.response?.data?.message);
      } else {
        setLoading(false);
        toast.error(SOMETHING_WRONG);
      }
    }
  };

  const closeModel = () => {
    setOpen(false);
    setSelectedId("");
    setStatus(0);
  };

  const agreeModel = () => {
    setOpen(false);
    handleBlockUnBlock();
  };

  return (
    <div className='main-content'>
      <ModelDialogue
        className={"admin-model-box"}
        open={open}
        setOpen={setOpen}
        confirmationText="Bitte bestätigen Sie diese Aktion.">
        <Grid container>
          <Grid size={{ xs: 12 }}>
            <Box
              className="pedding-0"
              sx={{
                display: "flex",
                flexDirection: "row",
                gap: 2,
              }}>
              <Button
                color="inherit"
                onClick={closeModel}
                sx={{
                  background: "#E2F2F2",
                  borderRadius: 28,
                  color: "var(--color-primary)",
                  width: 111,
                  height: 42,
                  "fontFamily": "Inter"
                }}>
                Abbrechen
              </Button>
              <Button
                onClick={agreeModel}
                type="button"
                sx={{
                  "&:hover": {
                    background: "var(--color-primary)",
                  },
                  "background": "var(--color-primary)",
                  "borderRadius": 28,
                  "color": "#fff",
                  "width": 111,
                  "height": 42,
                  "fontFamily": "Inter"
                }}>
                Bestätigen
              </Button>
            </Box>
          </Grid>
        </Grid>
      </ModelDialogue>
      <div className="user-main-content !px-4 !py-8 !md:px-8 !lg:px-20 !xl:px-44 w-full flex flex-col items-center bg-f8f8f8">
        <div className='admin-form'>
          <Grid container sx={{ display: "flex", justifyContent: "space-between", width: "100%" }}>
            <Grid size={{ xs: 12, sm: 6, md: 6, xl: 6 }}>
              <Typography
                sx={{
                  mt: 0,
                  fontWeight: 700,
                  fontSize: 36,
                  lineHeight: 1.6,
                  color: "#363F4A",
                  fontFamily: "Metropolis",
                  fontStyle: "normal",
                }}
              >
                Supervisor:innen
              </Typography>
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 3 }} sx={{ display: 'flex', justifyContent: 'flex-end', mt: [2, 0] }}>
              <TextField
                className='searchBox'
                name='search'
                type='text'
                focusColor='#005859'
                id='search'
                label='Suche'
                variant='outlined'
                slotProps={{
                  input: { className: "interFonts" },
                }}
                onChange={handleSearch}
              />
            </Grid>
          </Grid>
          {searchData?.length > 0 &&
            searchData.map((item, i) => (
              <div
                key={item._id}
                className='flex flex-col md:flex-row justify-between items-start md:items-center w-full gap-4'
                style={{
                  marginTop: i === 0 ? 60 : 25,
                  borderRadius: 4,
                  border: "1px solid #8E959D",
                  padding: 10,
                  lineHeight: 2,
                }}
              >
                <div className='flex flex-col md:flex-row w-full sm:w-[60%] gap-2 sm:gap-4'>
                  <div className="w-full sm:w-[60%]">
                    <p
                      style={{
                        fontSize: 16,
                        fontFamily: "Inter",
                        color: "#363F4A",
                      }}
                      className='xs:ml-0 md:ml-2 xs:mr-0 sm:mr-4'
                    >
                      {item?.email}
                    </p>
                  </div>
                  <div className="w-full sm:w-[40%]">
                    <p
                      style={{
                        fontSize: 16,
                        fontFamily: "Inter",
                        color: "#6F7680",
                      }}
                    >
                      {item?.firstName} {item?.lastName}
                    </p>
                  </div>
                </div>
                <div className='w-full md:w-[40%] flex flex-col md:flex-row justify-end gap-2'>
                  <div className='flex-1 flex justify-end'>
                    {item?.status === 1 && (
                      <Button
                        color="inherit"
                        onClick={() => {
                          setStatus(2);
                          setSelectedId(item?._id || "");
                          setOpen(true);
                        }}
                        sx={{
                          backgroundColor: "#E2F2F2",
                          borderRadius: "28px",
                          color: "var(--color-primary)",
                          fontFamily: "Inter",
                          fontWeight: 500,
                          width: "100%"
                        }}>
                        Account sperren {/* Block Account */}
                      </Button>
                    )}
                    {(item.status === 0 || item.status === 2) && (
                      <Button
                        color="inherit"
                        onClick={() => {
                          setStatus(1);
                          setSelectedId(item?._id || "");
                          setOpen(true);
                        }}
                        sx={{
                          backgroundColor: "#E2F2F2",
                          borderRadius: "28px",
                          color: "var(--color-primary)",
                          fontFamily: "Inter",
                          fontWeight: 500,
                          width: "100%"
                        }}>
                        Account entsperren {/* Unblock Account */}
                      </Button>
                    )}
                  </div>
                  <div className='flex-1 flex justify-end'>
                    <Button
                      className="!customRedBtn"
                      onClick={() => {
                        setStatus(3);
                        setSelectedId(item?._id || "");
                        setOpen(true);
                      }}
                      sx={{
                        borderRadius: "28px",
                        backgroundColor: "#fbd6d8",
                        color: "#eb303c",
                        fontFamily: "Inter",
                        fontWeight: 500,
                        width: "100%"
                      }}>
                      Account löschen {/* Delete Account */}
                    </Button>
                  </div>
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};
export default Admin;
