import type { PageParam, PageResult } from '@vben/request';

import { requestClient } from '#/api/request';

export namespace AiPlatformApi {
  /** 平台配置信息 */
  export interface Platform {
    id: any;
    name?: string; // 平台名称
    code?: string; // 平台编号
    icon?: string; // 平台图标
    baseUrl?: string; // 基础URL
    systemKeys: string; // 兜底配置
    systemModels: string; // 兜底模型
    enabled?: boolean; // 是否启用
    sortOrder?: number; // 排序
  }
}

/** 查询平台配置分页 */
export function getPlatformPage(params: PageParam) {
  return requestClient.get<PageResult<AiPlatformApi.Platform>>(
    '/ai/platform/page',
    { params },
  );
}

/** 查询平台配置详情 */
export function getPlatform(id: number) {
  return requestClient.get<AiPlatformApi.Platform>(`/ai/platform/get?id=${id}`);
}

/** 新增平台配置 */
export function createPlatform(data: AiPlatformApi.Platform) {
  return requestClient.post('/ai/platform/create', data);
}

/** 修改平台配置 */
export function updatePlatform(data: AiPlatformApi.Platform) {
  return requestClient.put('/ai/platform/update', data);
}

/** 删除平台配置 */
export function deletePlatform(id: number) {
  return requestClient.delete(`/ai/platform/delete?id=${id}`);
}

/** 批量删除平台配置 */
export function deletePlatformList(ids: number[]) {
  return requestClient.delete(`/ai/platform/delete-list?ids=${ids.join(',')}`);
}

/** 导出平台配置 */
export function exportPlatform(params: any) {
  return requestClient.download('/ai/platform/export-excel', { params });
}
