import * as ActionTypes from "./AppConstants";
import { fetchData, deleteData, createData, updateData } from "container/Api";
import cogoToast from "cogo-toast";
import _ from "lodash";

const notificationOptions = { position: "top-right" };

export const errorNotification = (key) => {
  cogoToast.error(ActionTypes.notificationMessages[localStorage.getItem("icdc-lang") || "en"][key], notificationOptions);
};

export const successNotification = (key) => cogoToast.success(ActionTypes.notificationMessages[localStorage.getItem("icdc-lang") || "en"][key], notificationOptions);

export const infoNotification = (msg) => cogoToast.info(msg, notificationOptions);

export const fetchConfigurations = () => ({
  type: ActionTypes.CONFIGURATIONS_FETCH,
  payload: fetchData(ActionTypes.configurationsUrl()).then((response) => response),
});

export const fetchConfiguration = (conf_id) => ({
  type: ActionTypes.CONFIGURATION_FETCH,
  payload: fetchData(ActionTypes.configurationUrl(conf_id)).then((response) => response),
});

const createConfigurationAC = (payload) => ({
  type: ActionTypes.CONFIGURATION_CREATE,
  payload: createData(ActionTypes.configurationsUrl(), payload),
});

export const createConfiguration = (payload) => (dispatch) => {
  const response = dispatch(createConfigurationAC(payload));
  response.then(
    () => {
      successNotification("sucCreateNotif");
    },
    (error) => errorNotification("errNotif")
  );
};

const deleteConfigurationAC = (conf_id) => ({
  type: ActionTypes.CONFIGURATION_DELETE,
  payload: deleteData(ActionTypes.configurationUrl(conf_id)).then((response) => response),
});

export const deleteConfiguration = (conf_id) => (dispatch) => {
  const response = dispatch(deleteConfigurationAC(conf_id));
  response.then(
    () => {
      successNotification("sucDeleteNotif");
    },
    (error) => errorNotification("errDeleteNotif")
  );
};


export const fetchEngines = () => ({
  type: ActionTypes.ENGINES_FETCH,
  payload: fetchData(ActionTypes.enginesUrl()).then((response) => response),
});

export const fetchParentConfigs = (engine_id) => ({
  type: ActionTypes.PARENT_CONFIGS_FETCH,
  payload: fetchData(ActionTypes.parentConfigsUrl(engine_id)).then((response) => response),
});

export const fetchConfigurationFile = (conf_id) => ({
  type: ActionTypes.CONFIGURATION_FILE_FETCH,
  payload: fetchData(ActionTypes.configurationFileUrl(conf_id)).then((response) => response),
});

const updateConfigurationFileAC = (conf_id, payload) => ({
  type: ActionTypes.CONFIGURATION_FILE_UPDATE,
  payload: updateData(ActionTypes.configurationFileUrl(conf_id), payload, {"Content-Type": "text/html; charset=utf-8"}),
});
export const updateConfigurationFile = (conf_id, payload) => (dispatch) => {
  const response = dispatch(updateConfigurationFileAC(conf_id, payload));
  response.then(
    () => {
      successNotification("sucEditNotif");
    },
    (error) => errorNotification("errNotif")
  );
};
