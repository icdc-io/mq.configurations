import Loader from "container/Loader";
import React, { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { Route, Routes } from "react-router-dom";
import { ConfigurationsStore } from "./AppReducer";
import "./App.scss";

const ConfigurationsContent = React.lazy(
	() => import("./components/ConfigurationsContent"),
);
const ConfigurationsDetails = React.lazy(
	() => import("./components/ConfigurationsDetails"),
);

const Configurations = ({ store }) => {
	const [isLoaded, setIsLoaded] = useState(false);

	useEffect(() => {
		store.injectReducer("ConfigurationsStore", ConfigurationsStore);
		setIsLoaded(true);
	}, []);

	return isLoaded ? (
		<Routes>
			<Route path={"/"} Component={ConfigurationsContent} />
			<Route path={":id"} Component={ConfigurationsDetails} />
			<Route path="*" element={<Navigate to={"/"} replace />} />
		</Routes>
	) : (
		<Loader />
	);
};

export default Configurations;
