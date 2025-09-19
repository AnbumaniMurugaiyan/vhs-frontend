import { icArrowChevronUp } from '@/assets/images';
import cx from 'classnames';
const CollapseUI = ({
  isOpen,
  className = '',
  content,
  collapseHeaderClassName,
  toggle,
  title,
  collapseClassName = '',
  badges = null,
  customHeaderButton = null,
}) => {
  return (
    <div className={cx('collapse-ui bg-white w-full', className)}>
      <button
        className={cx(
          'w-full flex justify-between items-center px-3 py-1 rounded-t-md transition-all',
          'bg-[#3B9FF3] text-white',
          collapseHeaderClassName,
        )}
        onClick={toggle}
        aria-expanded={isOpen}
      >
        <div className="flex justify-between items-center w-full">
          <p className="font-semibold text-[11px] truncate">{title}</p>
          <div className="flex items-center space-x-2">
            {customHeaderButton && (
              <div className="mr-2">{customHeaderButton}</div>
            )}
            {badges && <div className="flex flex-wrap">{badges}</div>}
            <img
              className={cx(
                'border bg-gray-200  rounded-md w-5 h-5 transition-transform duration-300',
                {
                  'rotate-180': isOpen,
                },
              )}
              src={icArrowChevronUp}
              alt="Toggle Collapse"
            />
          </div>
        </div>
      </button>

      <div
        className={cx(
          'border-t bg-white',
          `${isOpen ? 'visible' : 'hidden'}`,
          collapseClassName,
        )}
      >
        {content}
      </div>
    </div>
  );
};

export default CollapseUI;
