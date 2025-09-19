import { icCirclePlus } from '@/assets/images';
import AntButton from '@/components/AntButton';
import { PrlInput } from '@/components/form-fields';
import { accessibleOnClick } from '@/helpers/accesibleOnClick.helper';
import { toastSuccess } from '@/helpers/notification.helper';
import { createTemplateAction } from '@/store/aggrid-template/aggridTemplateAction';
import { useAppDispatch } from '@/store';
import { yupResolver } from '@hookform/resolvers/yup';
import { AgGridReact } from 'ag-grid-react';
import { ConfigProvider, Modal } from 'antd';
import { FC, useCallback, useMemo } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { object, string } from 'yup';

interface Props {
  open: boolean;
  setOpen: any;
  title?: string;
  currentFilterModel?: unknown;
  grid?: AgGridReact<unknown>;
  moduleTemplate: string;
}

const defaultValues = {
  templateName: '',
};

const validationTemplate = object({
  templateName: string().required('Template name is required').max(128),
});

const TemplateModal: FC<Props> = (props) => {
  const { open, setOpen, title, currentFilterModel, grid, moduleTemplate } =
    props;
  const {
    control,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: defaultValues,
    resolver: yupResolver(validationTemplate),
  });
  const dispatch = useAppDispatch();
  const renderHeader = useMemo(() => {
    return (
      <div className="bg-primary px-5 py-4 rounded-t-[8px] flex justify-between">
        <span className="text-white">{title || ''}</span>
        <img
          src={icCirclePlus}
          alt=""
          className="transform rotate-45 hover:cursor-pointer"
          {...accessibleOnClick(() => {
            setOpen(false);
            setValue('templateName', '');
          })}
        />
      </div>
    );
  }, [setOpen, setValue, title]);

  const onSubmit = useCallback(
    (value) => {
      const params = {
        module: moduleTemplate,
        type: title.toLocaleLowerCase().includes('global')
          ? 'global'
          : 'template',
        name: value?.templateName,
        defaultTemplate: JSON.stringify({
          columns: grid?.api?.getColumnDefs(),
          filterModel: currentFilterModel,
        }),
        template: JSON.stringify({
          columns: grid?.api?.getColumnDefs(),
          filterModel: currentFilterModel,
        }),
      };

      dispatch(
        createTemplateAction({
          ...params,
          onSuccess: (message: string) => {
            toastSuccess(message);
            setOpen(false);
            setValue('templateName', '');
          },
        }),
      );
    },
    [
      currentFilterModel,
      dispatch,
      grid,
      moduleTemplate,
      setOpen,
      setValue,
      title,
    ],
  );

  const customFooter = useMemo(() => {
    return (
      <div className="pb-5 px-5">
        <AntButton
          onClick={() => {
            setOpen(false);
            setValue('templateName', '');
          }}
        >
          Cancel
        </AntButton>
        <AntButton
          type="primary"
          loading={isSubmitting}
          onClick={handleSubmit(onSubmit)}
        >
          Save
        </AntButton>
      </div>
    );
  }, [handleSubmit, isSubmitting, onSubmit, setOpen, setValue]);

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
        closeIcon={false}
        styles={{
          body: {
            padding: 20, // Your desired body padding
          },
        }}
        centered
        footer={customFooter}
        getContainer={() =>
          document.getElementById(`agGridTableTheme${moduleTemplate}`)
        }
      >
        <form onSubmit={handleSubmit(onSubmit)}>
          <Controller
            name="templateName"
            control={control}
            render={({ field }) => (
              <PrlInput
                label="Template Name"
                required
                placeholder="Enter Template Name"
                error={errors.templateName}
                maxLength={128}
                {...field}
              />
            )}
          />
        </form>
      </Modal>
    </ConfigProvider>
  );
};

export default TemplateModal;
