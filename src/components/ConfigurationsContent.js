import _ from "lodash";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./configurationsContent.scss";
import { Button } from "container/Button";
import { Input } from "container/Input";
import Loader from "container/Loader";
import { Segment } from "container/Segment";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "container/Table";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { fetchConfigurations } from "../AppActions";
import configIcon from "../assets/configIcon.svg";
import { configurationsListheaders } from "../constants/initialData";
import { onSearch } from "../utils/search";
import ConfigApiButton from "./ConfigApiButton";
import NewConfigurationModal from "./NewConfigurationModal";

const ConfigurationsContent = () => {
	const { t } = useTranslation();
	const dispatch = useDispatch();

	const [search, setSearch] = useState("");
	const [direction, setDirection] = useState("ascending");
	const [column, setColumn] = useState(null);
	const [filteredData, setFilteredData] = useState([]);
	const [openCreateModal, setOpenCreateModal] = useState(false);

	const user = useSelector((state) => state.host.user);
	const configurations = useSelector(
		(state) => state.ConfigurationsStore.configurations,
	);
	const configurationsFetchStatus = useSelector(
		(state) => state.ConfigurationsStore.configurationsFetchStatus,
	);

	useEffect(() => {
		setFilteredData(onSearch(configurations, search));
	}, [search, configurations]);

	useEffect(() => {
		dispatch(fetchConfigurations());
	}, [dispatch, user]);

	const handleSort = (columnName) => {
		if (column !== columnName) {
			setColumn(columnName);
			setFilteredData(_.sortBy(filteredData, [columnName]));
			setDirection("ascending");
			return;
		}

		direction === "ascending"
			? setDirection("descending")
			: setDirection("ascending");
		setFilteredData(filteredData.reverse());
	};

	const displayHeaders = configurationsListheaders.map((item, key) => (
		<TableHead
			key={key}
			sorted={column === item.name ? direction : null}
			onSort={
				item.sortable
					? () => {
							if (item.sortable) {
								handleSort(item.name);
							}
						}
					: undefined
			}
		>
			{item.headerName ? t(item.headerName) : ""}
		</TableHead>
	));

	const tableCells = (parameter) => {
		const tableRow = configurationsListheaders.map((header, key) => {
			let content = parameter[header.name];

			if (header.name === "name") {
				content = (
					<div>
						<Link
							to={`${parameter.id}`}
							className="name-cell flex gap-2 items-center"
						>
							<img src={configIcon} width={26} alt="Config" />
							{content}
						</Link>
					</div>
				);
			}

			return (
				<TableCell key={key} align="left" width={header.width}>
					{content || "—"}
				</TableCell>
			);
		});
		return tableRow;
	};

	const displayTableData = filteredData.map((el, key) => (
		<TableRow key={key}>{tableCells(el)}</TableRow>
	));

	const configurationsNotFound = (
		<TableRow className="configurations-not-found">
			<TableCell colSpan="8">
				<div className="configurations-not-found-item">
					<p>{t("no_configurations_found")}</p>
					<br />
					<Button onClick={() => setOpenCreateModal(true)}>
						{t("newConfiguration")}
					</Button>
				</div>
			</TableCell>
		</TableRow>
	);

	if (!configurationsFetchStatus || configurationsFetchStatus === "pending")
		return <Loader />;

	return (
		<Segment className="configurations">
			<div className="configurations-header">
				<div className="configurations-header-item">
					<h2>{t("configurations")}</h2>
					<div className="mark">{configurations.length}</div>
				</div>
				<p>{t("configurationsDescript")}</p>
			</div>
			<div className="configurations-actions">
				<Input
					containerClassName="small-input"
					variant="search"
					placeholder={t("searchByKeyword")}
					onChange={(event) => setSearch(event.target.value)}
					value={search}
				/>
				<div className="flex">
					<ConfigApiButton />
					<Button onClick={() => setOpenCreateModal(true)}>
						{t("newConfiguration")}
					</Button>
				</div>
			</div>
			<div className="table-container">
				<Table className="configurations-list-table">
					<TableHeader>
						<TableRow>{displayHeaders}</TableRow>
					</TableHeader>
					<TableBody>
						{filteredData.length === 0
							? configurationsNotFound
							: displayTableData}
					</TableBody>
				</Table>
			</div>
			{openCreateModal && (
				<NewConfigurationModal
					open={openCreateModal}
					setOpen={setOpenCreateModal}
				/>
			)}
		</Segment>
	);
};

export default ConfigurationsContent;
