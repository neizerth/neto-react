import { Message } from "./Message";

export const ErrorMessage = (props) => {
	return <Message {...props} type="error" />;
};
