import ReactGA from "react-ga";
import { GoogleAnalitisTrackingId } from "../contants/contants";

export const initGA = () => {
    ReactGA.initialize(GoogleAnalitisTrackingId);
};

export const logPageView = () => {
    ReactGA.set({ page: window.location.pathname });
    ReactGA.pageview(window.location.pathname);
};
