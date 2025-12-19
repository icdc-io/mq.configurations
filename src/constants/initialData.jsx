import { fieldGetter } from "container/fieldGetter";
import { Link } from "react-router-dom";
import configIcon from "../assets/configIcon.svg";

export const configurationsListHeaders = [
	{
		name: "name",
		headerName: "name",
		sortable: true,
		width: 2,
		render: function (configParam) {
			return (
				<Link
					to={`${configParam.id}`}
					className="name-cell flex gap-2 items-center"
				>
					<img src={configIcon} width={26} alt="Config" />
					{fieldGetter(configParam, this.name)}
				</Link>
			);
		},
	},
	{
		name: "config_group_id",
		headerName: "isType",
		sortable: false,
		width: 3,
		render: function (configParam, engines) {
			if (!configParam || !engines) return "-";
			return engines.find(
				(engine) =>
					fieldGetter(engine, "config_group.id") ===
					fieldGetter(configParam, this.name),
			);
		},
	},
	{
		name: "parent.name",
		headerName: "parentConfiguration",
		sortable: false,
		width: 3,
	},
	{ name: "description", headerName: "description", sortable: false, width: 6 },
];

const groupInfoContent = {
	brokerType: "config_group.name",
	parentConfiguration: "parent.name",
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
	config_group_id: "",
	name: "",
	default: false,
	parent_id: "",
	data: "",
	// parent_id:
};
