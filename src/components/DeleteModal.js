import PropTypes from "prop-types";
import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { Button, Divider, Input, Modal } from "semantic-ui-react";
import "./ConfigurationsDetails.scss";
import { useTranslation } from "react-i18next";
import { useHistory } from "react-router-dom";
import { deleteConfiguration } from "../AppActions";

const DeleteModal = ({ item, open, setOpen }) => {
	const [confirm, setConfirm] = useState("");
	const { t } = useTranslation();

	const dispatch = useDispatch();
	const history = useHistory();

	const closeModal = () => {
		setOpen(false);
	};

	const onConfirm = () => {
		dispatch(deleteConfiguration(item.id));
		closeModal();
		history.push("/configurations");
	};

	return (
		<Modal
			size="small"
			open={open}
			className="wrapper-deleteConfigForm"
			onClose={closeModal}
		>
			<Modal.Content>
				<button type="button" className="close-btn" onClick={closeModal} />
				<label className="title-deleteForm">{t("deleteConfiguration")}</label>
				<div className="descr-deleteForm">
					<span>{t("deleteMessage")}</span>
					<span className="nameAccount">{item.name}?</span>
				</div>
				<div className="warning">
					<span>{t("deleteConfigurationWarn")}</span>
				</div>
			</Modal.Content>
			<Divider />
			<Modal.Content style={{ paddingTop: "1rem" }}>
				<div className="confirm-form" style={{ marginBottom: "1rem" }}>
					<span>{t("type")}</span>
					<span>{item.name}</span>
					<span>{t("toConfirm")}</span>
				</div>
				<Input
					value={confirm}
					onChange={(e) => setConfirm(e.currentTarget.value)}
					style={{ width: "50%" }}
				/>
			</Modal.Content>
			<Modal.Actions align="right">
				<Button content={t("cancel")} onClick={closeModal} />
				<Button
					negative
					disabled={confirm != item.name}
					content={t("delete")}
					onClick={onConfirm}
				/>
			</Modal.Actions>
		</Modal>
	);
};

DeleteModal.propTypes = {
	t: PropTypes.any,
	item: PropTypes.object,
	open: PropTypes.bool,
	setOpen: PropTypes.func,
};

export default DeleteModal;
