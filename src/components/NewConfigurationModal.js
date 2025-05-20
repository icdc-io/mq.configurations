import PropTypes from "prop-types";
import React, { useEffect } from "react";
import "./configurationsContent.scss";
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
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { createConfiguration, fetchParentConfigs } from "../AppActions";
import { fetchEngines } from "../AppActions";
import { initParameterGroupData } from "../constants/initialData";
import { InputFormField } from "./InputFormField";
import { SelectFormField } from "./SelectFormField";
import { TextareaFormField } from "./TextareaFormField";

const MAX_LENGTH = 255;
const nameRegex = /^[A-Za-z0-9\-]*$/;

const NewConfigurationModal = ({ open, setOpen }) => {
	const dispatch = useDispatch();
	const { t } = useTranslation();
	const form = useForm({
		defaultValues: initParameterGroupData,
	});
	const engine = form.getValues("engine");

	const engines = useSelector((state) => state.ConfigurationsStore.engines);
	const parentConfigs = useSelector(
		(state) => state.ConfigurationsStore.parentConfigs,
	);

	useEffect(() => {
		dispatch(fetchEngines());
	}, [dispatch]);

	useEffect(() => {
		engine && dispatch(fetchParentConfigs(engine));
	}, [dispatch, engine]);

	// const onChangeInputHandler = (field) => (e) =>
	// 	setConfigurationData({ ...configurationData, [field]: e.target.value });
	// const onChangeSelectHandler =
	// 	(field) =>
	// 	(e, { value }) =>
	// 		setConfigurationData({ ...configurationData, [field]: value });

	const closeModal = () => {
		setOpen(false);
	};

	const createNewConf = (values) => {
		const payload = {
			...values,
			engine: +values.engine,
			inherit_from: +values.inherit_from,
		};
		dispatch(createConfiguration(payload));
		closeModal();
	};

	const engineOptions = engines.map((el) => ({
		key: el.id,
		value: `${el.id}`,
		text: el.name,
	}));
	const parentConfigsOptions = parentConfigs.map((el) => ({
		key: el.id,
		value: `${el.id}`,
		text: el.name,
	}));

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
						<SelectFormField
							form={form}
							fieldInfo={{
								name: "engine",
								label: "brokerType",
								options: engineOptions,
								rules: {
									required: "required",
								},
							}}
						/>
						<SelectFormField
							form={form}
							fieldInfo={{
								name: "inherit_from",
								label: "parentConfiguration",
								options: parentConfigsOptions,
								rules: {
									required: "required",
								},
							}}
						/>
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
	t: PropTypes.any,
	open: PropTypes.bool,
	setOpen: PropTypes.func,
};

export default NewConfigurationModal;
