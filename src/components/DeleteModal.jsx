import { useQueryClient } from "@tanstack/react-query";
import { useMutateData } from "container/Api";
import { Button } from "container/Button";
import { Input } from "container/Input";
import {
	Dialog,
	DialogClose,
	DialogContent,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from "container/Modal";
import { forwardRef, useImperativeHandle, useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { configurationUrl, getFullUrl } from "../AppConstants";
import { getConfigById } from "../queries/getConfigById";
import { getConfigsList } from "../queries/getConfigsList";

// import "./ConfigurationsDetails.scss";

const DeleteModal = (_props, ref) => {
	const [confirm, setConfirm] = useState("");
	const { t } = useTranslation();
	const [item, setItem] = useState(null);
	const [open, setOpen] = useState(false);
	const navigate = useNavigate();
	const { mutateAsync } = useMutateData({});
	const queryClient = useQueryClient();
	const { queryKey: configsQueryKey } = getConfigsList();
	const { queryKey: configQueryKey } = getConfigById();

	useImperativeHandle(ref, () => ({
		handleClick: (instance) => {
			setItem(instance);
			setOpen(true);
		},
	}));

	const closeModal = () => {
		setConfirm("");
		setOpen(false);
	};

	if (!item) return null;

	const onConfirm = () => {
		mutateAsync({
			method: "DELETE",
			endpoint: getFullUrl(configurationUrl(item.id)),
		}).then(() => {
			queryClient.setQueryData(configsQueryKey, (cachedConfigs) =>
				cachedConfigs.filter((cachedConfig) => cachedConfig.id !== item.id),
			);
			queryClient.removeQueries({ queryKey: configQueryKey });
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
