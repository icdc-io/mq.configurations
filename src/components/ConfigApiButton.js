import ApiButton, { ActionTypes } from "container/ApiButton";
import React from "react";
import {
	configurationUrl,
	configurationsUrl,
	getFullUrl,
} from "../AppConstants";

const configurationCreate = {
	description: "Default parameter group for rabbitmq",
	engine: 1,
	inherit_from: 1,
	name: "default.rabbitmq",
};

const ConfigApiButton = () => {
	const headers = [["x-auth-group", "%ACCOUNT.%ROLE"]];
	const TOKEN = { actionType: ActionTypes.TOKEN };
	const GET = {
		actionType: ActionTypes.GET,
		headers,
		url: getFullUrl(configurationsUrl()),
	};
	const CREATE = {
		actionType: ActionTypes.CREATE,
		headers,
		url: getFullUrl(configurationsUrl()),
		body: JSON.stringify(configurationCreate),
	};
	const DELETE = {
		actionType: ActionTypes.DELETE,
		headers,
		url: getFullUrl(configurationUrl(":id")),
	};

	return <ApiButton actions={[TOKEN, GET, CREATE, DELETE]} />;
};

export default ConfigApiButton;
