/**
 * Mobile 专用 API client
 * 使用统一的 http 层，支持环境自动切换
 */

import { post, get, getAPIConfig } from './http';
import { STORAGE_KEYS, getItem, setItem, removeItem, getJSON, setJSON } from './storage';

// ==================== 类型定义 ====================

export interface MobileUser {
  id: string;
  phone?: string;
  nickname?: string;
  avatar?: string;
  // ... 其他字段
}

export interface LoginResponse {
  access_token: string;
  refresh_token: string;
  user: MobileUser;
}

export interface ApiResult<T = any> {
  code: number;
  message: string;
  data?: T;
}

// ==================== Token 管理 ====================

export const mobileAuth = {
  // 发送验证码
  sendCode: async (phone: string): Promise<ApiResult> => {
    const result = await post('/api/mobile/auth/send-code', { phone });
    return { code: 200, message: result.message, data: result.data };
  },

  // 手机号登录
  phoneLogin: async (phone: string, code: string): Promise<ApiResult<LoginResponse>> => {
    const result = await post<LoginResponse>('/api/mobile/auth/phone-login', { phone, code });

    if (!result.error && result.data) {
      const loginData = result.data as unknown as LoginResponse;
      setItem(STORAGE_KEYS.accessToken, loginData.access_token);
      setItem(STORAGE_KEYS.refreshToken, loginData.refresh_token);
      setJSON(STORAGE_KEYS.user, loginData.user);
      return { code: 200, message: result.message || '登录成功', data: loginData };
    }
    return { code: result.error ? 500 : 200, message: result.message || '登录失败' };
  },

  // 微信登录
  wechatLogin: async (code: string): Promise<ApiResult<LoginResponse>> => {
    const result = await post<LoginResponse>('/api/mobile/auth/wechat-login', { code });

    if (!result.error && result.data) {
      const loginData = result.data as unknown as LoginResponse;
      setItem(STORAGE_KEYS.accessToken, loginData.access_token);
      setItem(STORAGE_KEYS.refreshToken, loginData.refresh_token);
      setJSON(STORAGE_KEYS.user, loginData.user);
      return { code: 200, message: result.message || '登录成功', data: loginData };
    }
    return { code: result.error ? 500 : 200, message: result.message || '登录失败' };
  },

  // 获取当前用户
  getMe: async (): Promise<ApiResult<MobileUser>> => {
    const token = getItem(STORAGE_KEYS.accessToken);
    if (!token) return { code: 401, message: '未登录' };

    const config = getAPIConfig();
    const baseURL = config.baseURL === '/api/v1' ? '' : config.baseURL;
    const url = `${baseURL}/api/mobile/auth/me`;

    const response = await fetch(url, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.json();
  },

  // 登出
  logout: async (): Promise<void> => {
    const token = getItem(STORAGE_KEYS.accessToken);
    if (token) {
      try {
        const config = getAPIConfig();
        const baseURL = config.baseURL === '/api/v1' ? '' : config.baseURL;
        await fetch(`${baseURL}/api/mobile/auth/logout`, {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        });
      } catch {
        // 忽略错误
      }
    }
    removeItem(STORAGE_KEYS.accessToken);
    removeItem(STORAGE_KEYS.refreshToken);
    removeItem(STORAGE_KEYS.user);
  },

  // 检查是否已登录
  isLoggedIn: (): boolean => {
    if (typeof window === 'undefined') return false;
    return !!getItem(STORAGE_KEYS.accessToken);
  },

  // 获取本地用户信息
  getLocalUser: (): MobileUser | null => {
    if (typeof window === 'undefined') return null;
    return getJSON<MobileUser>(STORAGE_KEYS.user);
  },
};

// ==================== 其他 API 模块示例 ====================

/**
 * 服务相关 API
 * 注意：这里使用相对路径，http 层会自动处理环境差异
 */
export const servicesAPI = {
  // 获取服务分类
  getCategories: () => get('/mobile/services/categories'),

  // 获取服务列表
  getServices: (params?: { parent_id?: string; status?: number; page?: number; page_size?: number }) =>
    get('/mobile/services', params),

  // 获取单个服务详情
  getService: (id: string) => get(`/mobile/services/${id}`),
};

/**
 * 页面内容 API
 */
export const pagesAPI = {
  // 获取页面内容
  getPageContent: (slug: string) => get(`/pages/content/${slug}`),
};

/**
 * 知识文章 API
 */
export const knowledgeAPI = {
  // 获取文章列表
  getArticles: (params?: { page?: number; page_size?: number; category_id?: string }) =>
    get('/knowledge/articles', params),

  // 获取文章详情
  getArticle: (id: string) => get(`/knowledge/articles/${id}`),
};

// ==================== 新产品 API (newproduct 表) ====================

/**
 * 新版产品表(2026-06-08 双库同建, 17 条)
 * 一次拉全 + 扁平 categories[].products[] 结构
 * 用于 JmCateMindMap 动态模式
 */
export const newproductAPI = {
  getProducts: () => get('/mobile/newproduct'),
};

// ==================== 策划师 API (planner 表) ====================

/**
 * 策划师列表(2026-06-14 新增)
 * 一次拉全 + planners[] 结构
 * 用于 JmPlannerList 组件
 */
export const plannerAPI = {
  getPlanners: () => get('/mobile/planner'),
};

// ==================== 环境信息 ====================

export { getEnv } from './http';
