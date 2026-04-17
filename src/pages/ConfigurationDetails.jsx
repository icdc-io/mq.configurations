import { useMutateData } from "container/Api";
import { Button } from "container/Button";
import ErrorScreen from "container/ErrorScreen";
import Loader from "container/Loader";
import { Segment } from "container/Segment";
import { Textarea } from "container/Textarea";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { useParams } from "react-router-dom";
import ConfigApiButton from "../components/ConfigApiButton";
import DeleteModal from "../components/DeleteModal";
import { groupInfoContentCells } from "../constants/initialData";
import ButtonBack from "../general/ButtonBack";
import { getConfigById } from "../queries/getConfigById";
import "../styles/ConfigurationDetails.scss";
import { useQueryClient } from "@tanstack/react-query";
import { fieldGetter } from "container/fieldGetter";
import { configurationUrl, getFullUrl } from "../AppConstants";
import { getConfigsList } from "../queries/getConfigsList";

const ConfigurationDetails = () => {
	const { t } = useTranslation();
	const queryClient = useQueryClient();
	const { queryKey: configsQueryKey } = getConfigsList();

	const { id } = useParams();
	const ref = useRef();

	const { mutateAsync } = useMutateData({});

	const {
		data: configuration = {},
		isLoading,
		isError,
		error,
		queryKey,
	} = getConfigById(id);

	const [config, setConfig] = useState("");

	useEffect(() => {
		configuration && setConfig(configuration.data);
	}, [configuration]);

	const saveFile = () => {
		mutateAsync({
			method: "PATCH",
			endpoint: getFullUrl(configurationUrl(id)),
			body: {
				data: config,
			},
		}).then((response) => {
			queryClient.setQueryData(queryKey, () => response);
			queryClient.setQueryData(configsQueryKey, (cachedConfigs) =>
				cachedConfigs.map((cachedConfig) =>
					cachedConfig.id === +id ? response : cachedConfig,
				),
			);
		});
	};

	const onDelete = (instance) => (_e) => {
		if (ref.current) {
			ref.current.handleClick(instance);
		}
	};

	return (
		<div className="configuration-details">
			<ButtonBack back={t("back")} path={".."} />
			{configuration.name && (
				<div className="configuration-details-title">
					<h2>{configuration.name}</h2>
					<ConfigApiButton />
				</div>
			)}

			{isError ? (
				<Segment className="temp-loader">
					<ErrorScreen message={error?.message} />
				</Segment>
			) : isLoading ? (
				<Segment className="temp-loader">
					<Loader />
				</Segment>
			) : (
				<>
					<Segment>
						<h4>{t("configurationInfo")}</h4>
						<br />
						<hr />
						<br />
						<div className="group-info">
							{groupInfoContentCells.map((el, i) => (
								<div key={i} className="group-info-item">
									<p>{t(el[0])}</p>
									<p>{fieldGetter(configuration, el[1]) || "-"}</p>
								</div>
							))}
						</div>
					</Segment>
					<Segment className="configuration-file">
						<h3>{t("configurationFile")}</h3>
						<br />
						<hr />
						<br />
						<Textarea
							value={config}
							onChange={(e) => setConfig(e.target.value)}
							spellCheck={false}
						/>
						<Button disabled={configuration.data === config} onClick={saveFile}>
							{t("save")}
						</Button>
					</Segment>
					{!configuration?.default && (
						<Segment className="configuration-details-delete">
							<div>
								<h3>{t("deleteConfiguration")}</h3>
								<p>{t("cannotBeUndone")}</p>
							</div>
							<Button
								variant="outline"
								color="red"
								onClick={onDelete(configuration)}
							>
								{t("delete")}
							</Button>
						</Segment>
					)}
					<DeleteModal ref={ref} />
				</>
			)}
		</div>
	);
};

export default ConfigurationDetails;
