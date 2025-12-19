import Loader from "container/Loader";
import React, { useEffect, useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import "./App.scss";

const ConfigurationsList = React.lazy(
	() => import("./pages/ConfigurationsList"),
);
const ConfigurationDetails = React.lazy(
	() => import("./pages/ConfigurationDetails"),
);

const Configurations = () => {
	const [isLoaded, setIsLoaded] = useState(false);

	useEffect(() => {
		setIsLoaded(true);
	}, []);

	return isLoaded ? (
		<Routes>
			<Route path={"/"} Component={ConfigurationsList} />
			<Route path={":id"} Component={ConfigurationDetails} />
			<Route path="*" element={<Navigate to={"/"} replace />} />
		</Routes>
	) : (
		<Loader />
	);
};

export default Configurations;
