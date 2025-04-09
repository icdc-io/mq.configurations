export const configurationsListheaders = [
	{ name: "name", headerName: "name", sortable: true, width: 2 },
	{ name: "engine_name", headerName: "isType", sortable: false, width: 3 },
	{
		name: "inherit_from_name",
		headerName: "parentConfiguration",
		sortable: false,
		width: 3,
	},
	{ name: "description", headerName: "description", sortable: false, width: 6 },
];

const groupInfoContent = {
	engine_name: "brokerType",
	inherit_from_name: "parentConfiguration",
	description: "description",
};

export const groupInfoContentCells = Object.entries(groupInfoContent);

export const paramsListDetailsHeaders = [
	{ name: "parameterkey_config_name", headerName: "name", sortable: true },
	{ name: "value", headerName: "value", sortable: false, width: 2 },
	{
		name: "parameterkey_allowed_values",
		headerName: "allowedValues",
		sortable: false,
	},
	{
		name: "parameterkey_modifiable",
		headerName: "modifiable",
		sortable: false,
	},
	{ name: "parameterkey_data_type", headerName: "dataType", sortable: false },
	{ name: "parameterkey_apply_type", headerName: "applyType", sortable: false },
	{
		name: "parameterkey_description",
		headerName: "description",
		sortable: false,
		width: 4,
	},
];

export const initParameterGroupData = {
	description: "",
	engine: "",
	inherit_from: "",
	name: "",
};
