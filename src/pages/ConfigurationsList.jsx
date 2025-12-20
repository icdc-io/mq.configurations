import { Button } from "container/Button";
import ErrorScreen from "container/ErrorScreen";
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
import { useLocalStorage } from "container/useLocalStorage";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { CONFIGS_BROKERS_SORT_DIRECTION } from "../AppConstants";
import ConfigApiButton from "../components/ConfigApiButton";
import NewConfigurationModal from "../components/NewConfigurationModal";
import { configurationsListHeaders } from "../constants/initialData";
import { getConfigsList } from "../queries/getConfigsList";
import { onSearch } from "../utils/search";
import "../styles/ConfigurationsList.scss";
import { fieldGetter } from "container/fieldGetter";
import { sortByParams } from "container/sortByParams";
import { getEnginesList } from "../queries/getEnginesList";

const ConfigurationsList = () => {
	const { t } = useTranslation();

	const [search, setSearch] = useState("");
	const [column, setColumn] = useState(configurationsListHeaders[0].name);
	const [direction, setConfigsDirection] = useLocalStorage(
		CONFIGS_BROKERS_SORT_DIRECTION,
		"",
	);
	const [openCreateModal, setOpenCreateModal] = useState(false);
	const { data: configurations, isLoading, isError, error } = getConfigsList();
	const { data: engines } = getEnginesList();
	const filteredData = sortByParams(
		onSearch(
			configurations,
			search,
			configurationsListHeaders.map((header) => header.name),
		),
		{ column, direction },
	);

	const handleSort = (columnName) => {
		if (column !== columnName) {
			setColumn(columnName);
			setConfigsDirection("ascending");
			return;
		}

		setConfigsDirection(direction === "ascending" ? "descending" : "ascending");
	};

	const displayHeaders = configurationsListHeaders.map((item) => (
		<TableHead
			key={item.name}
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
		const tableRow = configurationsListHeaders.map((headerInfo) => {
			const content = headerInfo.render
				? headerInfo.render(parameter, engines)
				: fieldGetter(parameter, headerInfo.name);

			return (
				<TableCell key={headerInfo.name} align="left" width={headerInfo.width}>
					{content || "—"}
				</TableCell>
			);
		});
		return tableRow;
	};

	const displayTableData = filteredData.map((el) => (
		<TableRow key={el.id}>{tableCells(el)}</TableRow>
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

	return (
		<Segment className="configurations">
			<div className="configurations-header">
				<div className="configurations-header-item">
					<h2>{t("configurations")}</h2>
					{configurations?.length && (
						<div className="mark">{configurations.length}</div>
					)}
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
				<Table
					className={`configurations-list-table ${isLoading || isError ? "empty_table" : ""}`}
				>
					<TableHeader>
						<TableRow>{displayHeaders}</TableRow>
					</TableHeader>
					<TableBody>
						{isError ? (
							<TableCell colSpan={100}>
								<ErrorScreen message={error.message} />
							</TableCell>
						) : isLoading ? (
							<TableRow>
								<TableCell colSpan={100}>
									<Loader />
								</TableCell>
							</TableRow>
						) : filteredData.length === 0 ? (
							configurationsNotFound
						) : (
							displayTableData
						)}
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

export default ConfigurationsList;
