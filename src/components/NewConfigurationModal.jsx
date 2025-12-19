import { useQueryClient } from "@tanstack/react-query";
import { useMutateData } from "container/Api";
import { Button } from "container/Button";
import { Form, useForm } from "container/Form";
import {
	Dialog,
	DialogClose,
	DialogContent,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from "container/Modal";
import { useAppSelector } from "container/ReduxActions";
import PropTypes from "prop-types";
import { useTranslation } from "react-i18next";
import { configurationsUrl, getFullUrl } from "../AppConstants";
import { initParameterGroupData } from "../constants/initialData";
import { getConfigsList } from "../queries/getConfigsList";
import ConfigFileTextarea from "./ConfigFileTextarea";
import EngineSelect from "./EngineSelect";
import { InputFormField } from "./InputFormField";
import ParentConfigSelect from "./ParentConfigSelect";
import { TextareaFormField } from "./TextareaFormField";

const MAX_LENGTH = 255;
const nameRegex = /^[A-Za-z0-9-]*$/;

const NewConfigurationModal = ({ open, setOpen }) => {
	const { t } = useTranslation();
	const form = useForm({
		defaultValues: initParameterGroupData,
	});
	const account = useAppSelector((state) => state.host.email);
	const { mutateAsync } = useMutateData({});
	const queryClient = useQueryClient();
	const { queryKey: configsQueryKey } = getConfigsList();

	console.log(form.getValues());

	const closeModal = () => {
		form.reset();
		setOpen(false);
	};

	const createNewConf = (values) => {
		const body = {
			...values,
			namespace_name: account,
		};
		mutateAsync({
			method: "POST",
			endpoint: getFullUrl(configurationsUrl()),
			body,
		}).then((response) => {
			queryClient.setQueryData(configsQueryKey, (cachedConfigs) => [
				...cachedConfigs,
				response,
			]);
			closeModal();
		});
	};

	return (
		<Dialog open={open} onOpenChange={closeModal}>
			<DialogContent className="new-configuration ">
				<DialogHeader>
					<DialogTitle>{t("newConfiguration")}</DialogTitle>
				</DialogHeader>
				<Form {...form}>
					<form
						className="new-configuration-form"
						onSubmit={form.handleSubmit(createNewConf)}
					>
						<InputFormField
							form={form}
							fieldInfo={{
								name: "name",
								label: "name",
								placeholder: "configurationNamePlaceholder",
								rules: {
									required: "required",
									pattern: {
										value: nameRegex,
										message: "nameConfigValidationText",
									},
									maxLength: {
										value: MAX_LENGTH,
										message: "nameConfigValidationLengthText",
									},
								},
							}}
						/>
						<EngineSelect form={form} />
						<ParentConfigSelect form={form} />
						<TextareaFormField
							form={form}
							fieldInfo={{
								name: "description",
								label: "description",
								placeholder: "configurationDescrPlaceholder",
								rules: {
									required: "required",
									maxLength: {
										value: MAX_LENGTH,
										message: "descriptionValidationText",
									},
								},
							}}
						/>
						<ConfigFileTextarea form={form} />
						<DialogFooter>
							<DialogClose asChild>
								<Button type="button" variant="secondary" onClick={closeModal}>
									{t("cancel")}
								</Button>
							</DialogClose>
							<Button type="submit">{t("create")}</Button>
						</DialogFooter>
					</form>
				</Form>
			</DialogContent>
		</Dialog>
	);
};

NewConfigurationModal.propTypes = {
	open: PropTypes.bool,
	setOpen: PropTypes.func,
};

export default NewConfigurationModal;
