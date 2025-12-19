import { useFetchData } from "container/Api";
import { configurationsUrl, getFullUrl } from "../AppConstants";

export const getConfigsList = (options = {}) =>
	useFetchData({
		endpoint: getFullUrl(configurationsUrl()),
		...options,
	});
