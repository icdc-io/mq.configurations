import React, { useEffect, useState } from "react";
import { Modal, Button, Input, TextArea, Select, Form } from "semantic-ui-react";
import PropTypes from "prop-types";
import "./configurationsContent.scss";
import { initParameterGroupData } from "../constants/initialData";
import { useDispatch, useSelector } from "react-redux";
import { createConfiguration, fetchParentConfigs } from "../AppActions";
import {  fetchEngines } from "../AppActions";

const NewConfigurationModal = ({ t, open, setOpen }) => {
  const dispatch = useDispatch();

  const engines = useSelector((state) => state.ConfigurationsStore.engines);
  const parentConfigs = useSelector((state) => state.ConfigurationsStore.parentConfigs);

  const [configurrationData, setConfigurrationData] = useState(initParameterGroupData);

  useEffect(() => {
    dispatch(fetchEngines());
  }, [dispatch]);

  useEffect(() => {
    configurrationData.engine && dispatch(fetchParentConfigs(configurrationData.engine));
  }, [dispatch, configurrationData.engine]);

  const onChangeInputHandler = (field) => (e) => setConfigurrationData({ ...configurrationData, [field]: e.target.value });
  const onChangeSelectHandler =
    (field) =>
    (e, { value }) =>
      setConfigurrationData({ ...configurrationData, [field]: value });

  const closeModal = () => {
    setOpen(false);
  };

  const createNewInstance = () => {
    dispatch(createConfiguration(configurrationData));
    closeModal();
  };

  const engineOptions = engines.map((el) => ({ key: el.id, value: el.id, text: el.name }));
  const parentConfigsOptions = parentConfigs.map((el) => ({ key: el.id, value: el.id, text: el.name }));

  const nameRegex = /^[A-Za-z0-9\-]*$/;

  return (
    <Modal size="small" open={open} className="new-configuration" onClose={closeModal} style={{ width: 384 }}>
      <Modal.Content>
        <div className="close-btn" onClick={closeModal}></div>
        <h2>{t("newConfiguration")}</h2>
        <Form className="new-configuration-form">
          <div className="new-configuration-item">
            <Form.Field
              control={Input}
              label={t("name")}
              placeholder={t("configurationNamePlaceholder")}
              value={configurrationData.name}
              onChange={onChangeInputHandler("name")}
              error={
                !nameRegex.test(configurrationData.name)
                  ? { content: t("nameParamGroupValidationText") }
                  : configurrationData.name.length > 255
                  ? { content: t("nameParamGroupValidationLengthText") }
                  : null
              }
            />
          </div>
          <div className="new-configuration-item">
            <label>{t("brokerType")}</label>
            <Select value={configurrationData.engine} options={engineOptions} onChange={onChangeSelectHandler("engine")} />
          </div>
          <div className="new-configuration-item">
            <label>{t("parentConfiguration")}</label>
            <Select value={configurrationData.inherit_from} options={parentConfigsOptions} onChange={onChangeSelectHandler("inherit_from")} />
          </div>
          <div className="new-configuration-item">
            <Form.Field
              control={TextArea}
              label={t("description")}
              value={configurrationData.description}
              onChange={onChangeInputHandler("description")}
              placeholder={t("configurationDescrPlaceholder")}
              error={configurrationData.description.length > 255 ? { content: t("descriptionValidationText") } : null}
            />
          </div>
        </Form>
      </Modal.Content>

      <Modal.Actions align="right" style={{borderTop: "none"}}>
        <Button content={t("cancel")} onClick={closeModal} />
        <Button
          primary
          content={t("create")}
          onClick={createNewInstance}
          disabled={!configurrationData.name || !configurrationData.engine || !configurrationData.inherit_from || !configurrationData.description}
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
