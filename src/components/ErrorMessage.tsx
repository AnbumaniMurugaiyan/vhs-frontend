import { Typography } from 'antd/lib';

const { Text } = Typography;

const ErrorMessage = ({ error }) => {
  return error?.message ? (
    <Text type="danger" className="text-[8px]">
      {error.message.toString()}
    </Text>
  ) : null;
};

export default ErrorMessage;
