import { fieldGetter } from "container/fieldGetter";
import { useEffect } from "react";
import { getConfigsList } from "../queries/getConfigsList";
import { SelectFormField } from "./SelectFormField";

const ParentConfigSelect = ({ form }) => {
	const engine = form.watch("config_group_id");

	const { data: configs = [] } = getConfigsList();

	const parentConfigsOptions = configs
		.filter((config) => fieldGetter(config, "config_group.id") === +engine)
		.map((config) => ({
			key: config.id,
			value: `${config.id}`,
			text: config.name,
		}));

	useEffect(() => {
		if (engine) {
			form.setValue("parent_id", "");
			form.setValue("data", "");
		}
	}, [engine]);

	return (
		<SelectFormField
			form={form}
			fieldInfo={{
				name: "parent_id",
				label: "parentConfiguration",
				placeholder: "parentConfiguration",
				options: parentConfigsOptions,
				rules: {
					required: "required",
				},
			}}
		/>
	);
};

export default ParentConfigSelect;
