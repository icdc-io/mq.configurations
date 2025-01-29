export const CONFIGURATIONS_FETCH = "CONFIGURATIONS_FETCH";
export const CONFIGURATION_FETCH = "CONFIGURATION_FETCH";
export const CONFIGURATION_CREATE = "CONFIGURATION_CREATE";
export const CONFIGURATION_DELETE = "CONFIGURATION_DELETE";
export const ENGINES_FETCH = "ENGINES_FETCH";
export const PARENT_CONFIGS_FETCH = "PARENT_CONFIGS_FETCH";
export const CONFIGURATION_FILE_FETCH = "CONFIGURATION_FILE_FETCH";
export const CONFIGURATION_FILE_UPDATE = "CONFIGURATION_FILE_UPDATE";
export const getFullUrl = (url) => `/api/mq/v1${url}`;

export const configurationsUrl = () => "/configurations";
export const configurationUrl = (conf_id) => `/configurations/${conf_id}`;
export const configurationFileUrl = (conf_id) =>
	`/configurations/${conf_id}/file`;
export const enginesUrl = () => "/engines";
export const parentConfigsUrl = (engine_id) =>
	`/configurations?engine=${engine_id}`;

export const notificationMessages = {
	en: {
		sucEditNotif: "Changes saved",
		errNotif: "An error has occurred",
		sucDeleteNotif: "Deletion completed.",
		sucCreateNotif: "Creation completed.",
		errDeleteNotif: "Deletion failed.",
		sucInstallNotif: "Installation completed.",
		errInstallNotif: "Installation failed.",
		sucUpdateNotif: "Update completed.",
		errUpdateNotif: "Update failed.",
		sucDowngradeNotif: "Downgrade completed.",
		errDowngradeNotif: "Downgrade failed.",
		sucReleaseNotif: "Release completed.",
		errReleaseNotif: "Release failed",
	},
	ru: {
		sucEditNotif: "Изменения сохранены",
		errNotif: "Произошла ошибка",
		sucDeleteNotif: "Удаление завершено.",
		errDeleteNotif: "Удаление не удалось.",
		sucInstallNotif: "Установка завершена.",
		sucCreateNotif: "Создание завершено.",
		errInstallNotif: "Установка не удалась",
		sucUpdateNotif: "Обновление завершено.",
		errUpdateNotif: "Обновление не удалось.",
		sucDowngradeNotif: "Откат завершен.",
		errDowngradeNotif: "Откат не удался.",
		sucReleaseNotif: "Release completed.",
		errReleaseNotif: "Release failed",
	},
};
