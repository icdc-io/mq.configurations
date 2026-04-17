import { useFetchData } from "container/Api";
import { enginesUrl, getFullUrl } from "../AppConstants";

export const getEnginesList = (options = {}) =>
	useFetchData({
		endpoint: getFullUrl(enginesUrl()),
		...options,
	});
