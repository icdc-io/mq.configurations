import React, { useEffect, useState } from "react";
import PropTypes from "prop-types";
import _ from "lodash";
import { withRouter } from "react-router-dom";
import "./ConfigurationsDetails.scss";
import ButtonBack from "../general/ButtonBack";
import { Button, Card, Divider, Loader, Segment, TextArea } from "semantic-ui-react";
import { useDispatch, useSelector } from "react-redux";
import { groupInfoContentCells } from "../constants/initialData";
import { fetchConfiguration, fetchConfigurationFile, fetchConfigurationFileList, updateConfigurationFile } from "../AppActions";
import { useParams } from "react-router-dom";
import DeleteModal from "./DeleteModal";
import { onSearch } from "../utils/search";

const ApiButton = React.lazy(() => import("container/ApiButton"));

const ConfigurationsDetails = ({ t, history }) => {
  window.goToRootRoute = () => history.push("/brokers");

  const { id } = useParams();

  const dispatch = useDispatch();

  const user = useSelector((state) => state.host.user);
  const configuration = useSelector((state) => state.ConfigurationsStore.configuration);
  const configurationFile = useSelector((state) => state.ConfigurationsStore.configurationFile);
  const configurationFileFetchStatus = useSelector((state) => state.ConfigurationsStore.configurationFileFetchStatus);
  const baseUrls = useSelector((state) => state.host.baseUrls);

  const [openDeleteModal, setOpenDeleteModal] = useState(false);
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

  return (
    <div className="configuration-details">
      <ButtonBack back={t("back")} path={"/configurations"} />
      <div className="configuration-details-title">
        <h2>{configuration.name}</h2>
        <ApiButton element="configurations" user={user} locationUrl={baseUrls[user.location]} />
      </div>

      <Segment>
        <h4>{t("configurationInfo")}</h4>
        <Divider />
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
          <Divider />
          <TextArea value={config} onChange={(e) => setConfig(e.currentTarget.value)} spellCheck={false} />
          <Button primary disabled={configurationFile === config} onClick={saveFile}>
            {t("save")}
          </Button>
        </Segment>
      ) : (
        <Segment className="temp-loader">
          <Loader />
        </Segment>
      )}

      {!isDefaultConfig && <Segment className="configuration-details-delete">
        <div>
          <h3>{t("deleteConfiguration")}</h3>
          <p>{t("cannotBeUndone")}</p>
        </div>
        <Button basic color="red" onClick={() => setOpenDeleteModal(true)}>
          {t("delete")}
        </Button>
      </Segment>}
      
      {openDeleteModal && <DeleteModal t={t} item={configuration} open={openDeleteModal} setOpen={setOpenDeleteModal} />}
    </div>
  );
};

ConfigurationsDetails.propTypes = {
  t: PropTypes.func,
  history: PropTypes.any,
};

export default withRouter(ConfigurationsDetails);
