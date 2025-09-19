import icLoader from '@/assets/images/loader2.svg';
interface LoadingProps {
  cssClassName?: string;
  color?: string;
}

export const SmallLoading: React.FC<LoadingProps> = ({
  color = '',
  cssClassName = '',
}) => (
  <div className="flex items-center pl-4 justify-center">
    <div
      className={`${cssClassName} animate-spin rounded-full h-4 w-4 border-t-2 border-b-2 ${
        color || 'border-blue-500'
      }`}
    ></div>
  </div>
);

const Loading = () => {
  return (
    <div className="h-[calc(100vh-60px)] flex justify-center items-center">
      <div>
        {/* Image at the bottom */}
        <div className="flex items-center justify-center mb-4 gap-3">
          <img className="w-36 h-36" src={icLoader} alt="Loading..." />
        </div>

        {/* Loader at the top */}
        <div className="flex items-center justify-center mt-4">
          <div className="dot-falling mr-5"></div>
        </div>
      </div>
    </div>
  );
};

export default Loading;
