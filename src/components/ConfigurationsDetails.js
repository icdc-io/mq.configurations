import _ from "lodash";
import React, { useEffect, useRef, useState } from "react";
import "./ConfigurationsDetails.scss";
import { Button } from "container/Button";
import Loader from "container/Loader";
import { Segment } from "container/Segment";
import { Textarea } from "container/Textarea";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import {
	fetchConfiguration,
	fetchConfigurationFile,
	fetchConfigurationFileList,
	updateConfigurationFile,
} from "../AppActions";
import { groupInfoContentCells } from "../constants/initialData";
import ButtonBack from "../general/ButtonBack";
// import { onSearch } from "../utils/search";
import ConfigApiButton from "./ConfigApiButton";
import DeleteModal from "./DeleteModal";

const ApiButton = React.lazy(() => import("container/ApiButton"));

const ConfigurationsDetails = () => {
	const { t } = useTranslation();

	const { id } = useParams();
	const ref = useRef();

	const dispatch = useDispatch();

	const configuration = useSelector(
		(state) => state.ConfigurationsStore.configuration,
	);
	const configurationFile = useSelector(
		(state) => state.ConfigurationsStore.configurationFile,
	);
	const configurationFileFetchStatus = useSelector(
		(state) => state.ConfigurationsStore.configurationFileFetchStatus,
	);

	const [config, setConfig] = useState("");

	useEffect(() => {
		dispatch(fetchConfiguration(id));
		dispatch(fetchConfigurationFile(id));
	}, [dispatch, id]);

	useEffect(() => {
		configurationFile && setConfig(configurationFile);
	}, [configurationFile]);

	const saveFile = () => {
		dispatch(updateConfigurationFile(id, config));
	};

	const isDefaultConfig = configuration.default;

	const onDelete = (instance) => (_e) => {
		if (ref.current) {
			ref.current.handleClick(instance);
		}
	};

	return (
		<div className="configuration-details">
			<ButtonBack back={t("back")} path={-1} />
			<div className="configuration-details-title">
				<h2>{configuration.name}</h2>
				<ConfigApiButton />
			</div>

			<Segment>
				<h4>{t("configurationInfo")}</h4>
				<br />
				<hr />
				<br />
				<div className="group-info">
					{groupInfoContentCells.map((el, i) => (
						<div key={i} className="group-info-item">
							<p>{t(el[1])}</p>
							<p>{configuration[el[0]]}</p>
						</div>
					))}
				</div>
			</Segment>

			{configurationFileFetchStatus === "fulfilled" ? (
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
					<Button disabled={configurationFile === config} onClick={saveFile}>
						{t("save")}
					</Button>
				</Segment>
			) : (
				<Segment className="temp-loader">
					<Loader />
				</Segment>
			)}

			{!isDefaultConfig && (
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
		</div>
	);
};

export default ConfigurationsDetails;
