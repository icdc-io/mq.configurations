import { useFetchData } from "container/Api";
import { configurationUrl, getFullUrl } from "../AppConstants";

export const getConfigById = (id, options = {}) =>
	useFetchData({
		endpoint: getFullUrl(configurationUrl(id)),
		enabled: !!id,
		...options,
	});
