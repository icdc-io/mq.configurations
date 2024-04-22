import React, { useEffect, useState } from "react";
import PropTypes from "prop-types";
import _ from "lodash";
import { withRouter, Link } from "react-router-dom";
import "./configurationsContent.scss";
import { Button, Input, Segment, Table } from "semantic-ui-react";
import { useDispatch, useSelector } from "react-redux";
import { configurationsListheaders } from "../constants/initialData";
import { fetchConfigurations,  } from "../AppActions";
import { onSearch } from "../utils/search";
import NewConfigurationModal from "./NewConfigurationModal";
import configIcon from "../assets/configIcon.svg";
const ApiButton = React.lazy(() => import("container/ApiButton"));

const ConfigurationsContent = ({ t, history }) => {
  window.goToRootRoute = () => history.push("/cinfigurations");

  const dispatch = useDispatch();

  const [search, setSearch] = useState("");
  const [direction, setDirection] = useState("ascending");
  const [column, setColumn] = useState(null);
  const [filteredData, setFilteredData] = useState([]);
  const [openCreateModal, setOpenCreateModal] = useState(false);

  const user = useSelector((state) => state.host.user);
  const configurations = useSelector((state) => state.ConfigurationsStore.configurations);
  const baseUrls = useSelector((state) => state.host.baseUrls);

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

    direction === "ascending" ? setDirection("descending") : setDirection("ascending");
    setFilteredData(filteredData.reverse());
  };

  const displayHeaders = configurationsListheaders.map((item, key) => (
    <Table.HeaderCell
      key={key}
      sorted={column === item.name ? direction : null}
      onClick={() => {
        if (item.sortable) {
          handleSort(item.name);
        }
      }}
    >
      {item.headerName ? t(item.headerName) : ""}
    </Table.HeaderCell>
  ));

  const tableCells = (parameter) => {
    const tableRow = configurationsListheaders.map((header, key) => {
      let content = parameter[header.name];

      if (header.name === "name") {
        content = (
          <div>
            <Link to={`configurations/${parameter.id}`} className="name-cell"><img src={configIcon} width={26} />{content}</Link>
          </div>
        );
      }

      return (
        <Table.Cell key={key} textAlign="left" width={header.width}>
          {content || "—"}
        </Table.Cell>
      );
    });
    return tableRow;
  };

  const displayTableData = filteredData.map((el, key) => <Table.Row key={key}>{tableCells(el)}</Table.Row>);

  const configurationsNotFound = (
    <Table.Row className="configurations-not-found">
      <Table.Cell colSpan="8" >
        <div className="configurations-not-found-item">
          <p>{t("no_configurations_found")}</p>
          <Button primary onClick={() => setOpenCreateModal(true)}>
            {t("newConfiguration")}
          </Button>
        </div>
      </Table.Cell>
    </Table.Row>
  );
  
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
        <Input className="small-input" icon="search" placeholder={t("searchByKeyword")} onChange={(event) => setSearch(event.target.value)} value={search} />
        <div style={{ display: "flex" }}>
          <ApiButton element="configurations" user={user} locationUrl={baseUrls[user.location]} />
          <Button primary onClick={() => setOpenCreateModal(true)}>
            {t("newConfiguration")}
          </Button>
        </div>
      </div>
      <div className="table-container" style={{ minHeight: 590 }}>
        <Table className="configurations-list-table" selectable={false} sortable>
          <Table.Header>
            <Table.Row>{displayHeaders}</Table.Row>
          </Table.Header>
          <Table.Body>
            {filteredData.length === 0 ? configurationsNotFound : displayTableData}
          </Table.Body>
        </Table>
      </div>
      {openCreateModal && <NewConfigurationModal t={t} open={openCreateModal} setOpen={setOpenCreateModal} />}
    </Segment>
  );
};

ConfigurationsContent.propTypes = {
  t: PropTypes.func,
  history: PropTypes.any,
};

export default withRouter(ConfigurationsContent);
