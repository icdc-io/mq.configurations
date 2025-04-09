import {
	createData,
	deleteData,
	fetchData,
	showErrorNotification,
	showSuccessNotification,
	updateData,
} from "container/Api";
import _ from "lodash";
import * as ActionTypes from "./AppConstants";

export const fetchConfigurations = () => ({
	type: ActionTypes.CONFIGURATIONS_FETCH,
	payload: fetchData(
		ActionTypes.getFullUrl(ActionTypes.configurationsUrl()),
	).then((response) => response),
});

export const fetchConfiguration = (conf_id) => ({
	type: ActionTypes.CONFIGURATION_FETCH,
	payload: fetchData(
		ActionTypes.getFullUrl(ActionTypes.configurationUrl(conf_id)),
	).then((response) => response),
});

const createConfigurationAC = (payload) => ({
	type: ActionTypes.CONFIGURATION_CREATE,
	payload: createData(
		ActionTypes.getFullUrl(ActionTypes.configurationsUrl()),
		payload,
	),
});

export const createConfiguration = (payload) => (dispatch) => {
	const response = dispatch(createConfigurationAC(payload));
	response.then(
		() => {
			showSuccessNotification("sucCreateNotif");
		},
		(error) => showErrorNotification("errNotif"),
	);
};

const deleteConfigurationAC = (conf_id) => ({
	type: ActionTypes.CONFIGURATION_DELETE,
	payload: deleteData(
		ActionTypes.getFullUrl(ActionTypes.configurationUrl(conf_id)),
	).then((response) => response),
});

export const deleteConfiguration = (conf_id) => (dispatch) => {
	const response = dispatch(deleteConfigurationAC(conf_id));
	response.then(
		() => {
			dispatch(fetchConfigurations());
			showSuccessNotification("sucDeleteNotif");
		},
		(error) => showErrorNotification("errDeleteNotif"),
	);
};

export const fetchEngines = () => ({
	type: ActionTypes.ENGINES_FETCH,
	payload: fetchData(ActionTypes.getFullUrl(ActionTypes.enginesUrl())).then(
		(response) => response,
	),
});

export const fetchParentConfigs = (engine_id) => ({
	type: ActionTypes.PARENT_CONFIGS_FETCH,
	payload: fetchData(
		ActionTypes.getFullUrl(ActionTypes.parentConfigsUrl(engine_id)),
	).then((response) => response),
});

export const fetchConfigurationFile = (conf_id) => ({
	type: ActionTypes.CONFIGURATION_FILE_FETCH,
	payload: fetchData(
		ActionTypes.getFullUrl(ActionTypes.configurationFileUrl(conf_id)),
	).then(async (response) => {
		const text = await response.text();
		console.log(text);
		return text;
	}),
});

const updateConfigurationFileAC = (conf_id, payload) => ({
	type: ActionTypes.CONFIGURATION_FILE_UPDATE,
	payload: updateData(
		ActionTypes.getFullUrl(ActionTypes.configurationFileUrl(conf_id)),
		payload,
	).then(async (response) => {
		const text = await response.json();
		return text;
	}),
});

export const updateConfigurationFile = (conf_id, payload) => (dispatch) => {
	const response = dispatch(updateConfigurationFileAC(conf_id, payload));
	response.then(
		() => {
			showSuccessNotification("sucEditNotif");
		},
		(error) => showErrorNotification("errNotif"),
	);
};
