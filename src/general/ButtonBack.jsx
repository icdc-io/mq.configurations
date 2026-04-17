import { Button } from "container/Button";
import PropTypes from "prop-types";
import { useNavigate } from "react-router-dom";

const ButtonBack = ({ back, path = ".." }) => {
	const navigate = useNavigate();

	const onClick = () => {
		navigate(path);
	};
	return (
		<Button variant="back" type="button" onClick={onClick} className="w-fit">
			{back}
		</Button>
	);
};

ButtonBack.propTypes = {
	back: PropTypes.string,
	path: PropTypes.any,
};

export default ButtonBack;
