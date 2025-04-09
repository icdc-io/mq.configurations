import { Button } from "container/Button";
import PropTypes from "prop-types";
import React from "react";
import { Link } from "react-router-dom";

const ButtonBack = ({ back, path }) => {
	return (
		<Link to={path}>
			<Button
				variant="back"
				// className="back back__top"
				// labelPosition="left"
				// icon="left chevron"
			>
				{back}
			</Button>
		</Link>
	);
};

ButtonBack.propTypes = {
	back: PropTypes.string,
	path: PropTypes.any,
};

export default ButtonBack;
