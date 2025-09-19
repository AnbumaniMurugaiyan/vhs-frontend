import { icCirclePlus } from '@/assets/images';
import AntButton from '@/components/AntButton';
import { TailwindTheme } from '@/config';
import { accessibleOnClick } from '@/helpers/accesibleOnClick.helper';
import { toastError, toastSuccess } from '@/helpers/notification.helper';
import { deleteTemplateAction } from '@/store/aggrid-template/aggridTemplateAction';
import { useAppDispatch, useAppSelector } from '@/store';
import { ConfigProvider, Modal, Table } from 'antd';
import { ColumnsType } from 'antd/es/table';
import { FC, useCallback, useMemo, useState } from 'react';

interface Props {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  moduleTemplate: string;
}

interface DataType {
  key: React.Key;
  template: string;
}

const ModalDeleteList: FC<Props> = (props) => {
  const { open, setOpen, moduleTemplate } = props;
  const dispatch = useAppDispatch();
  const [selectedRowKeys, setSelectedRowKeys] = useState<string[]>([]);
  const { gridTemplates } = useAppSelector((state) => state.templateAggrid);
  const cancelAction = useCallback(() => {
    setOpen(false);
    setSelectedRowKeys([]);
  }, [setOpen]);
  const handleDelete = useCallback(() => {
    dispatch(
      deleteTemplateAction({
        ...selectedRowKeys,
        onSuccess: (message: string) => {
          toastSuccess(message);
          setOpen(false);
          setSelectedRowKeys([]);
        },
        onError: (message: string) => {
          toastError(message);
          setSelectedRowKeys([]);
          setOpen(false);
        },
      }),
    )
      // .then(() =>
      //   dispatch(
      //     fetchListTemplateAction({
      //       content: moduleTemplate,
      //     }),
      //   ),
      // )
      .catch((err) => toastError(err));
  }, [dispatch, selectedRowKeys, setOpen]);
  const renderHeader = useMemo(() => {
    return (
      <div className="bg-primary px-5 py-4 rounded-t-[8px] flex justify-between">
        <span className="text-white">Delete Template</span>
        <img
          src={icCirclePlus}
          alt=""
          className="transform rotate-45 hover:cursor-pointer"
          {...accessibleOnClick(cancelAction)}
        />
      </div>
    );
  }, [cancelAction]);

  const customFooter = useMemo(() => {
    return (
      <div className="pb-5 px-5">
        <AntButton onClick={cancelAction}>Cancel</AntButton>
        <AntButton
          type="primary"
          disabled={!selectedRowKeys?.length}
          onClick={handleDelete}
          color={TailwindTheme.colors.danger['DEFAULT']}
        >
          Delete
        </AntButton>
      </div>
    );
  }, [cancelAction, handleDelete, selectedRowKeys]);

  const onSelectChange = useCallback((newSelectedRowKeys) => {
    setSelectedRowKeys(newSelectedRowKeys);
  }, []);

  const rowSelection = useMemo(() => {
    return {
      selectedRowKeys,
      onChange: onSelectChange,
    };
  }, [onSelectChange, selectedRowKeys]);

  const columns: ColumnsType<DataType> = useMemo(() => {
    return [
      {
        title: 'Template',
        dataIndex: 'template',
      },
    ];
  }, []);

  const data: DataType[] = useMemo(() => {
    return gridTemplates?.[moduleTemplate]?.data.map((item) => {
      return {
        key: item.id,
        template: item.name,
      };
    });
  }, [gridTemplates, moduleTemplate]);

  return (
    <ConfigProvider
      theme={{
        token: {
          paddingMD: 0,
          paddingContentHorizontalLG: 0,
        },
      }}
    >
      <Modal
        title={renderHeader}
        open={open}
        // centered
        closeIcon={false}
        styles={{
          body: {
            padding: 20, // Your desired body padding
          },
        }}
        footer={customFooter}
        getContainer={() =>
          document.getElementById(`agGridTableTheme${moduleTemplate}`)
        }
      >
        <div>
          <div className="pb-2 font-bold">List of templates</div>
          <Table
            rowSelection={rowSelection}
            columns={columns}
            dataSource={data}
            pagination={false}
            scroll={{ y: 500 }}
          />
        </div>
      </Modal>
    </ConfigProvider>
  );
};

export default ModalDeleteList;
