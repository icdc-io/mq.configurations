import {
	Dialog,
	DialogClose,
	DialogContent,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from "container/Modal";
import React, { forwardRef, useImperativeHandle, useState } from "react";
import { useDispatch } from "react-redux";
import "./ConfigurationsDetails.scss";
import { Button } from "container/Button";
import { Input } from "container/Input";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { deleteConfiguration } from "../AppActions";

const DeleteModal = (_props, ref) => {
	const [confirm, setConfirm] = useState("");
	const { t } = useTranslation();
	const [item, setItem] = useState(null);
	const [open, setOpen] = useState(false);
	const navigate = useNavigate();

	const dispatch = useDispatch();
	// const navigate = useNavigate();

	useImperativeHandle(ref, () => ({
		handleClick: (instance) => {
			setItem(instance);
			setOpen(true);
		},
	}));

	const closeModal = () => {
		setOpen(false);
	};

	if (!item) return null;

	const onConfirm = () => {
		dispatch(deleteConfiguration(item.id)).then(() => {
			closeModal();
			navigate("..");
		});
	};

	return (
		<Dialog open={open} onOpenChange={closeModal}>
			<DialogContent>
				<DialogHeader>
					<DialogTitle>{t("deleteConfiguration")}</DialogTitle>
				</DialogHeader>
				<div className="descr-deleteForm">
					<span>{t("deleteMessage")}</span>
					<span className="nameAccount">
						<b>{item.name}</b>?
					</span>
				</div>
				<div className="warning">
					<span>{t("deleteConfigurationWarn")}</span>
				</div>
				<hr />
				<div className="confirm-form">
					<span>{t("type")}</span>
					<span>
						<b>{item.name}</b>
					</span>
					<span>{t("toConfirm")}</span>
				</div>
				<Input value={confirm} onChange={(e) => setConfirm(e.target.value)} />
				<DialogFooter>
					<DialogClose asChild>
						<Button variant="secondary" onClick={closeModal}>
							{t("cancel")}
						</Button>
					</DialogClose>
					<Button
						variant="warning"
						disabled={confirm !== item.name}
						onClick={onConfirm}
					>
						{t("delete")}
					</Button>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	);
};

export default forwardRef(DeleteModal);
