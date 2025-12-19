import { fieldGetter } from "container/fieldGetter";
import { getEnginesList } from "../queries/getEnginesList";
import { SelectFormField } from "./SelectFormField";

const EngineSelect = ({ form }) => {
	const { data: engines = [] } = getEnginesList();

	const uniqueEngines = engines.reduce((acc, curr) => {
		const id = fieldGetter(curr, "config_group.id");
		if (acc[id]) return acc;
		acc[id] = fieldGetter(curr, "name");
		return acc;
	}, {});

	const engineOptions = Object.entries(uniqueEngines).map((el) => ({
		key: el[1],
		value: `${el[0]}`,
		text: el[1],
	}));

	console.log(engineOptions);

	return (
		<SelectFormField
			form={form}
			fieldInfo={{
				name: "config_group_id",
				label: "brokerType",
				placeholder: "brokerType",
				options: engineOptions,
				rules: {
					required: "required",
				},
			}}
		/>
	);
};

export default EngineSelect;
