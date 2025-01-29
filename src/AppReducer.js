import Immutable from "seamless-immutable";
/* eslint camelcase: 0 */
import * as ActionTypes from "./AppConstants";

// eslint-disable-next-line new-cap
const initialState = Immutable({
	configurations: [],
	configurationsFetchStatus: "",
	configuration: {},
	configurationFetchStatus: "",
	configurationCreateStatus: "",
	engines: [],
	enginesFetchStatus: "",
	parentConfigs: [],
	parentConfigsFetchStatus: "",
	configurationFile: [],
	configurationFileFetchStatus: "",
});

export const ConfigurationsStore = (state = initialState, action) => {
	switch (action.type) {
		case `${ActionTypes.CONFIGURATIONS_FETCH}_PENDING`:
			return state.set("configurationsFetchStatus", "pending");
		case `${ActionTypes.CONFIGURATIONS_FETCH}_REJECTED`:
			return state.set("configurationsFetchStatus", "rejected");
		case `${ActionTypes.CONFIGURATIONS_FETCH}_FULFILLED`:
			return Immutable.merge(state, {
				configurations: action.payload,
				configurationsFetchStatus: "fulfilled",
			});

		case `${ActionTypes.CONFIGURATION_FETCH}_PENDING`:
			return state.set("configurationFetchStatus", "pending");
		case `${ActionTypes.CONFIGURATION_FETCH}_REJECTED`:
			return state.set("configurationFetchStatus", "rejected");
		case `${ActionTypes.CONFIGURATION_FETCH}_FULFILLED`:
			return Immutable.merge(state, {
				configuration: action.payload,
				configurationFetchStatus: "fulfilled",
			});

		case `${ActionTypes.CONFIGURATION_FILE_FETCH}_PENDING`:
			return state.set("configurationFileFetchStatus", "pending");
		case `${ActionTypes.CONFIGURATION_FILE_FETCH}_REJECTED`:
			return state.set("configurationFileFetchStatus", "rejected");
		case `${ActionTypes.CONFIGURATION_FILE_FETCH}_FULFILLED`:
			return Immutable.merge(state, {
				configurationFile: action.payload,
				configurationFileFetchStatus: "fulfilled",
			});

		case `${ActionTypes.CONFIGURATION_FILE_UPDATE}_PENDING`:
			return state.set("configurationFileFetchStatus", "pending");
		case `${ActionTypes.CONFIGURATION_FILE_UPDATE}_REJECTED`:
			return state.set("configurationFileFetchStatus", "rejected");
		case `${ActionTypes.CONFIGURATION_FILE_UPDATE}_FULFILLED`:
			return Immutable.merge(state, {
				configurationFile: action.payload,
				configurationFileFetchStatus: "fulfilled",
			});

		case `${ActionTypes.CONFIGURATION_CREATE}_PENDING`:
			return state.set("configurationCreateStatus", "pending");
		case `${ActionTypes.CONFIGURATION_CREATE}_REJECTED`:
			return state.set("configurationCreateStatus", "rejected");
		case `${ActionTypes.CONFIGURATION_CREATE}_FULFILLED`:
			return Immutable.merge(state, {
				configurations: [...state.configurations, action.payload],
				configurationCreateStatus: "fulfilled",
			});

		case `${ActionTypes.CONFIGURATION_DELETE}_FULFILLED`:
			return Immutable.merge(state, {
				configurations: state.configurations.filter(
					(el) => el.id !== action.payload.id,
				),
			});

		case `${ActionTypes.ENGINES_FETCH}_PENDING`:
			return state.set("enginesFetchStatus", "pending");
		case `${ActionTypes.ENGINES_FETCH}_REJECTED`:
			return state.set("enginesFetchStatus", "rejected");
		case `${ActionTypes.ENGINES_FETCH}_FULFILLED`:
			return Immutable.merge(state, {
				engines: action.payload,
				enginesFetchStatus: "fulfilled",
			});

		case `${ActionTypes.PARENT_CONFIGS_FETCH}_PENDING`:
			return state.set("parentConfigsFetchStatus", "pending");
		case `${ActionTypes.PARENT_CONFIGS_FETCH}_REJECTED`:
			return state.set("parentConfigsFetchStatus", "rejected");
		case `${ActionTypes.PARENT_CONFIGS_FETCH}_FULFILLED`:
			return Immutable.merge(state, {
				parentConfigs: action.payload,
				parentConfigsFetchStatus: "fulfilled",
			});

		default:
			return state;
	}
};
