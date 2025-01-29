import PropTypes from "prop-types";
import React, { useEffect, useState } from "react";
import {
	Button,
	Form,
	Input,
	Modal,
	Select,
	TextArea,
} from "semantic-ui-react";
import "./configurationsContent.scss";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { createConfiguration, fetchParentConfigs } from "../AppActions";
import { fetchEngines } from "../AppActions";
import { initParameterGroupData } from "../constants/initialData";

const NewConfigurationModal = ({ open, setOpen }) => {
	const dispatch = useDispatch();
	const { t } = useTranslation();

	const engines = useSelector((state) => state.ConfigurationsStore.engines);
	const parentConfigs = useSelector(
		(state) => state.ConfigurationsStore.parentConfigs,
	);

	const [configurationData, setConfigurationData] = useState(
		initParameterGroupData,
	);

	useEffect(() => {
		dispatch(fetchEngines());
	}, [dispatch]);

	useEffect(() => {
		configurationData.engine &&
			dispatch(fetchParentConfigs(configurationData.engine));
	}, [dispatch, configurationData.engine]);

	const onChangeInputHandler = (field) => (e) =>
		setConfigurationData({ ...configurationData, [field]: e.target.value });
	const onChangeSelectHandler =
		(field) =>
		(e, { value }) =>
			setConfigurationData({ ...configurationData, [field]: value });

	const closeModal = () => {
		setOpen(false);
	};

	const createNewConf = () => {
		dispatch(createConfiguration(configurationData));
		closeModal();
	};

	const engineOptions = engines.map((el) => ({
		key: el.id,
		value: el.id,
		text: el.name,
	}));
	const parentConfigsOptions = parentConfigs.map((el) => ({
		key: el.id,
		value: el.id,
		text: el.name,
	}));

	const nameRegex = /^[A-Za-z0-9\-]*$/;

	return (
		<Modal
			size="small"
			open={open}
			className="new-configuration"
			onClose={closeModal}
			style={{ width: 384 }}
		>
			<Modal.Content>
				<button type="button" className="close-btn" onClick={closeModal} />
				<h2>{t("newConfiguration")}</h2>
				<Form className="new-configuration-form">
					<div className="new-configuration-item">
						<Form.Field
							control={Input}
							label={t("name")}
							placeholder={t("configurationNamePlaceholder")}
							value={configurationData.name}
							onChange={onChangeInputHandler("name")}
							error={
								!nameRegex.test(configurationData.name)
									? { content: t("nameConfigValidationText") }
									: configurationData.name.length > 255
										? { content: t("nameConfigValidationLengthText") }
										: null
							}
						/>
					</div>
					<div className="new-configuration-item">
						<label>{t("brokerType")}</label>
						<Select
							value={configurationData.engine}
							options={engineOptions}
							onChange={onChangeSelectHandler("engine")}
						/>
					</div>
					<div className="new-configuration-item">
						<label>{t("parentConfiguration")}</label>
						<Select
							value={configurationData.inherit_from}
							options={parentConfigsOptions}
							onChange={onChangeSelectHandler("inherit_from")}
						/>
					</div>
					<div className="new-configuration-item">
						<Form.Field
							control={TextArea}
							label={t("description")}
							value={configurationData.description}
							onChange={onChangeInputHandler("description")}
							placeholder={t("configurationDescrPlaceholder")}
							error={
								configurationData.description.length > 255
									? { content: t("descriptionValidationText") }
									: null
							}
						/>
					</div>
				</Form>
			</Modal.Content>

			<Modal.Actions align="right" style={{ borderTop: "none" }}>
				<Button content={t("cancel")} onClick={closeModal} />
				<Button
					primary
					content={t("create")}
					onClick={createNewConf}
					disabled={
						!configurationData.name ||
						!configurationData.engine ||
						!configurationData.inherit_from ||
						!configurationData.description
					}
				/>
			</Modal.Actions>
		</Modal>
	);
};

NewConfigurationModal.propTypes = {
	t: PropTypes.any,
	open: PropTypes.bool,
	setOpen: PropTypes.func,
};

export default NewConfigurationModal;
