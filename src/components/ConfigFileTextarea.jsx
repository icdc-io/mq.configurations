import { useEffect } from "react";
import { getConfigById } from "../queries/getConfigById";
import { TextareaFormField } from "./TextareaFormField";

const ConfigFileTextarea = ({ form }) => {
	const parentId = form.watch("parent_id");
	const { refetch } = getConfigById(parentId);

	useEffect(() => {
		if (!parentId) return;

		refetch().then((response) => {
			form.setValue("data", response.data.data);
			return response;
		});
	}, [parentId]);

	return (
		<TextareaFormField
			form={form}
			fieldInfo={{
				name: "data",
				label: "configurationFile",
				placeholder: "configurationFile",
				rows: 9,
			}}
		/>
	);
};

export default ConfigFileTextarea;
