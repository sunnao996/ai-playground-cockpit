import type { VbenFormSchema } from '#/adapter/form';
import type { VxeTableGridOptions } from '#/adapter/vxe-table';
import type { AiPlatformApi } from '#/api/ai/platform';

import { DICT_TYPE } from '@vben/constants';
import { getDictOptions } from '@vben/hooks';

/** 新增/修改的表单 */
export function useFormSchema(): VbenFormSchema[] {
  return [
    {
      fieldName: 'id',
      component: 'Input',
      dependencies: {
        triggerFields: [''],
        show: () => false,
      },
    },
    {
      fieldName: 'icon',
      label: '平台图标',
      component: 'ImageUpload',
      rules: 'required',
    },
    {
      fieldName: 'name',
      label: '平台名称',
      rules: 'required',
      component: 'Input',
      componentProps: {
        placeholder: '请输入平台名称',
      },
    },
    {
      fieldName: 'code',
      label: '平台编号',
      rules: 'required',
      component: 'Input',
      componentProps: {
        placeholder: '请输入平台编号',
      },
    },
    {
      fieldName: 'baseUrl',
      label: '基础URL',
      rules: 'required',
      component: 'Input',
      componentProps: {
        placeholder: '请输入基础URL',
      },
    },
    {
      fieldName: 'systemKeys',
      label: '兜底配置',
      component: 'Input',
      componentProps: {
        placeholder: '请输入兜底配置',
      },
    },
    {
      fieldName: 'systemModels',
      label: '兜底模型',
      component: 'Input',
      componentProps: {
        placeholder: '请输入兜底模型',
      },
    },
    {
      fieldName: 'enabled',
      label: '是否启用',
      rules: 'required',
      component: 'Select',
      componentProps: {
        options: getDictOptions(DICT_TYPE.INFRA_BOOLEAN_STRING, 'boolean'),
        placeholder: '请选择是否启用',
      },
    },
    {
      fieldName: 'sortOrder',
      label: '排序',
      rules: 'required',
      component: 'Input',
      componentProps: {
        placeholder: '请输入排序',
      },
    },
  ];
}

/** 列表的搜索表单 */
export function useGridFormSchema(): VbenFormSchema[] {
  return [
    {
      fieldName: 'name',
      label: '平台名称',
      component: 'Input',
      componentProps: {
        allowClear: true,
        placeholder: '请输入平台名称',
      },
    },
    {
      fieldName: 'code',
      label: '平台编号',
      component: 'Input',
      componentProps: {
        allowClear: true,
        placeholder: '请输入平台编号',
      },
    },
    {
      fieldName: 'enabled',
      label: '是否启用',
      component: 'Select',
      componentProps: {
        allowClear: true,
        options: getDictOptions(DICT_TYPE.INFRA_BOOLEAN_STRING, 'boolean'),
        placeholder: '请选择是否启用',
      },
    },
  ];
}

/** 列表的字段 */
export function useGridColumns(): VxeTableGridOptions<AiPlatformApi.Platform>['columns'] {
  return [
    { type: 'checkbox', width: 40 },
    {
      field: 'icon',
      title: '平台图标',
      minWidth: 100,
      cellRender: {
        name: 'CellImage',
        props: {
          height: 80,
        },
      },
    },
    {
      field: 'name',
      title: '平台名称',
      minWidth: 120,
    },
    {
      field: 'code',
      title: '平台编号',
      minWidth: 120,
    },
    {
      field: 'baseUrl',
      title: '基础URL',
      minWidth: 120,
    },
    {
      field: 'systemKeys',
      title: '兜底配置',
      minWidth: 120,
    },
    {
      field: 'systemModels',
      title: '兜底模型',
      minWidth: 120,
    },
    {
      field: 'enabled',
      title: '是否启用',
      minWidth: 120,
      cellRender: {
        name: 'CellDict',
        props: { type: DICT_TYPE.INFRA_BOOLEAN_STRING },
      },
    },
    {
      field: 'sortOrder',
      title: '排序',
      minWidth: 120,
    },
    {
      title: '操作',
      width: 200,
      fixed: 'right',
      slots: { default: 'actions' },
    },
  ];
}
