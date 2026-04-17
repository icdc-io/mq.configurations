import { useFetchData } from "container/Api";
import { engineTypesUrl, getFullUrl } from "../AppConstants";

export const getEngineTypesList = (options = {}) =>
	useFetchData({
		endpoint: getFullUrl(engineTypesUrl()),
		...options,
	});
