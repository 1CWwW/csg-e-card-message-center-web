# 南网 e 卡消息中心前端

`csg-e-card-message-center-web` 是南网 e 卡消息中心的管理前端，用于配置消息场景、参数、发送渠道和消息模板，并查询发送记录、维护免打扰规则、查看统计报表。

## 技术栈

| 技术 | 用途 |
| --- | --- |
| Vue 3 + TypeScript | Composition API、`<script setup>` 与类型约束 |
| Vite 8 | 本地开发、接口代理与生产构建 |
| Element Plus + 图标库 | 页面基础组件、中文语言包与图标 |
| Vue Router 4 | Hash 路由与页面懒加载 |
| Pinia | 已在应用入口注册的状态管理 |
| Axios | 统一请求封装、请求头处理与错误提示 |
| SCSS | 全局样式、主题变量和组件样式 |
| Blockly 13 | 消息模板画布与规则编辑 |
| ECharts 6 | 统计报表图表 |

依赖范围见 `package.json`，实际安装版本以 `package-lock.json` 为准。

## 本地开发

### 环境要求

- Node.js 满足当前锁定 Vite 的要求：`^20.19.0 || >=22.12.0`。
- 使用 npm 安装依赖，保留并使用仓库中的 `package-lock.json`。
- Windows PowerShell 中使用 `npm.cmd`；其他终端可使用 `npm`。
- 业务数据依赖后端服务；前端启动成功不代表接口已可用。

### 安装与启动

在项目根目录执行：

```powershell
npm.cmd ci
npm.cmd run dev
```

访问终端输出的本地地址，并带上配置的应用基础路径。按当前配置，场景页地址示例为 `http://localhost:5173/e-msg/#/scene`；实际端口以启动输出为准。

当前开发代理将 `/xxzx-api` 请求转发到 `http://localhost:8080`。后端位于其他地址时，调整 `vite.config.ts` 中的代理目标；代理保留 `/xxzx-api` 前缀，没有配置路径重写。

### 可用命令

| 命令 | 作用 |
| --- | --- |
| `npm.cmd run dev` | 启动 Vite 开发服务 |
| `npm.cmd run build` | 先执行 `vue-tsc -b` 类型校验，再构建到 `dist/` |
| `npm.cmd run preview` | 预览已经生成的构建产物，需先执行 build |

当前没有 lint、test 或自动打包压缩归档脚本。修改后默认执行 `npm.cmd run build`；本地 preview 用于检查构建产物，生产环境的网关和接口配置仍需单独联调。

## 环境配置与部署

| 变量 | 当前配置 | 说明 |
| --- | --- | --- |
| `VITE_APP_BASE_URL` | 开发、生产均为 `/e-msg/` | 静态资源与路由基础路径 |
| `VITE_API_BASE_URL` | 开发、生产均为 `/xxzx-api` | Axios 请求基址，与应用部署路径独立 |
| `VITE_USE_MOCK_UNIT_TREE` | 开发为 `false`，生产未配置 | 只有值严格等于字符串 `true` 时，启用模拟单位树 |

开发配置位于 `.env.development`，生产构建配置位于 `.env.production`。本机覆盖可以放在 `.env.development.local` 等对应模式的本地文件中；`*.local` 已被 Git 忽略。环境配置变化后重启开发服务，生产配置变化后重新构建。

`VITE_*` 变量会进入前端代码，不应存放密码、Token 或密钥。

生产部署时：

1. 执行 `npm.cmd ci` 和 `npm.cmd run build`。
2. 将 `dist/` 内容部署到静态服务的 `/e-msg/` 路径；若改用其他路径，先修改 `VITE_APP_BASE_URL` 并重新构建。
3. 在部署环境配置 `/xxzx-api` 到后端的转发。`vite.config.ts` 的开发代理不会被打包到静态产物中。
4. 使用 `/e-msg/#/scene` 等地址访问并验证真实接口；如 API 改为跨域地址，同时确认后端允许所需的跨域请求与请求头。

路由使用 Hash 模式，`#` 后的业务路径不发送给静态服务器。静态服务仍须正确提供 `/e-msg/` 下的入口文件和资源。仓库根目录若存在 `dist.tar.gz`，它属于交付归档，build 命令不会自动更新它。

## 业务模块与路由

下表中的路径是 Hash 后的业务路由。路由配置位于 `src/router/index.ts`，静态菜单位于 `src/router/menu.ts`，默认路由跳转到 `/scene`。

| 模块 | 路由 | 页面入口 | 主要职责 |
| --- | --- | --- | --- |
| 场景管理 | `/scene` | `src/views/scene/SceneView.vue` | 场景查询、维护与启停 |
| 场景参数 | `/scene/:sceneId/params` | `src/views/scene/params/SceneParamView.vue` | 参数维护、排序与使用情况 |
| 渠道管理 | `/channel` | `src/views/channel/ChannelView.vue` | 消息渠道配置与启停 |
| 模板管理 | `/template` | `src/views/template/TemplateView.vue` | 模板查询、维护、复制及单位配置 |
| 模板内容编辑 | `/template/:templateId/editor` | `src/views/template/TemplateEditorView.vue` | 画布编辑、条件规则、保存与预览 |
| 推送接口说明 | `/push` | `src/views/push/PushView.vue` | 展示同步、异步推送说明与示例 |
| 免打扰设置 | `/push/do-not-disturb` | `src/views/push/DoNotDisturbView.vue` | 免打扰规则查询、批量新增、维护与启停 |
| 消息记录 | `/record` | `src/views/record/RecordView.vue` | 记录查询、详情、重发日志、重发与导出 |
| 统计报表 | `/statistics` | `src/views/statistics/StatisticsView.vue` | 按时间、渠道、场景、单位、模板统计与导出 |

参数管理、模板编辑和免打扰页面通过对应业务入口进入，不是独立的一级菜单。不存在的路由进入 `src/views/error/NotFoundView.vue`。

当前没有独立的登录、用户、角色、权限、动态菜单或组织机构管理页面。单位树用于业务选择，不承担完整组织管理功能。

## 目录结构

```text
src/
├── main.ts                    # 注册路由、Pinia、Element Plus 及全局样式
├── App.vue                    # 根路由出口
├── api/                       # 按模块封装后端请求
├── types/                     # 接口、表单、查询与业务数据类型
├── utils/request.ts           # 共用 Axios 实例与拦截器
├── components/business/       # UnitTreeSelect、StatusSwitch 等公共业务组件
├── layouts/MainLayout.vue     # 主布局与菜单展示
├── router/                    # 路由与静态菜单
├── services/                  # 单位树加载、缓存与数据适配
├── mock/                      # 独立模拟单位树
├── styles/                    # 全局样式、变量及 Element Plus 样式
├── stores/                    # 状态管理目录，目前未定义业务 store
└── views/                     # 业务页面与模块内部组件
    └── template/
        ├── blockly/           # 积木定义、工作区、连线与规则画布转换
        ├── rules/engine.ts    # 规则草稿解析、校验与辅助逻辑
        └── components/        # 工具箱、规则配置、引用与预览等组件

public/                        # 直接复制到构建产物的静态资源
reference/                     # 本地接口与原型参考资料，已被 Git 忽略
AGENTS.md                      # AI 协作时的项目规范与任务边界
vite.config.ts                 # 构建目标、资源基础路径和开发代理
```

模块内部组件优先留在对应 `views/<模块>/components`，跨模块复用组件放在 `src/components`。目录存在不代表已提供页面，是否可访问以路由配置为准。

## 请求与接口约定

通常的数据流为：页面/组件调用 `src/api` 中的函数，API 函数复用 `src/utils/request.ts` 发起请求，再根据 `src/types` 定义取出业务结果。单位树通过 `src/services/unit-tree-service.ts` 增加数据适配层。

### 响应与错误处理

业务响应类型定义在 `src/types/api.ts`：

```ts
interface CommonResult<T> {
  code: number
  message: string
  result: T
}
```

统一拦截器对识别出的 `CommonResult` 按 `code === 0` 判断成功，失败时拒绝 Promise 并提供友好提示。拦截器返回的是完整 Axios 响应，业务 API 通常继续从 `response.data.result` 提取结果，不能假定所有请求已自动解包。

默认超时为 15 秒，部分组织接口单独设置 30 秒。需要页面自行呈现错误时，可沿用 `RequestFeedbackOptions.suppressErrorMessage`，避免与全局提示重复。记录、统计导出使用 Blob 响应，其错误解析已在对应 API 中处理。

### 请求头与接口路径

统一请求封装会为符合范围判断的同源 `/api/msg` 请求读取浏览器 `localStorage` 中的 `access-token`、`Authorization`，并以同名请求头发送。它不负责登录、获取 Token 或刷新会话；联调时需与后端或接入系统确认凭据来源，不在代码和文档中写入真实凭据。

场景、参数、渠道、模板、免打扰、记录、统计和组织选择接口位于 `/api/msg/...`。按当前 API 基址，场景列表请求为 `/xxzx-api/api/msg/scene/list`。

推送封装 `src/api/push.ts` 使用 `/api/message-center/push/sync`、`/api/message-center/push/async`，不属于上述 `/api/msg` 请求头自动附加范围。`PushView.vue` 当前是接口说明页面，未调用这两个封装；其中静态响应示例使用 `code: 200`、`data`，与共用封装的 `code: 0`、`result` 不同。对接推送接口时需核对实际契约和鉴权要求，不能直接将展示示例当作接口定义。

### 字段约束

- 场景、参数、渠道、模板、单位及其他业务 ID 保持 `string`，避免大整数精度丢失，不转换为数字。
- 启停字段 `status` 使用数字 `0`、`1`；查询参数按对应 API 的现有字符串序列化约定处理。
- 默认值使用 `??` 等方式保留合法的零值，VO 可空字段在展示时提供兜底。
- 分页和统计数量按现有类型与接口契约处理；消息优先级使用 `HIGH`、`NORMAL`、`LOW` 枚举，不转换成数字。
- 本地若有 `reference/openapi.json`，按相关接口查阅；原型 HTML 和页面静态示例仅作展示参考。新环境可能没有这些被忽略的资料，需要另行获取。

## 关键业务链路

### 模板编辑

模板列表负责基本信息维护，内容编辑通过带有 `templateId` 的编辑器路由进入。阅读编辑器时，可按以下顺序定位：

1. `TemplateEditorView.vue`：加载模板详情和工具箱，组织编辑、保存、预览与离开提示。
2. `blockly/blockDefinitions.ts`、`toolbox.ts`：定义积木与可用参数；场景参数变更涉及积木引用重绑和校验。
3. `blockly/workspace.ts`、`connectionOverlay.ts`：工作区创建、序列化、恢复、资源释放与自定义连线。
4. `blockly/ruleCanvas.ts`、`rules/engine.ts`：画布与规则草稿转换，以及规则解析、校验。
5. `src/api/template.ts`、`src/types/template.ts`、`src/types/template-rule.ts`：保存、预览接口及数据结构。

当前保存逻辑区分普通 Blockly 工作区与规则画布。普通工作区提交 `schemaVersion`、`workspace`；规则画布提交规则草稿，并同时携带 `workspace.ruleTemplate` 与顶层 `ruleTemplate`。这两份规则数据需要保持一致，预览也使用对应结构。

保存后需检查业务结果的 `valid`、`errors` 等字段，HTTP 成功不等于内容校验通过。编辑器还涉及模板参数引用、旧数据恢复与按模板保存的本地规则草稿；修改存储格式时需要同时考虑加载、保存和预览，避免只调整其中一端。

### 单位树

公共入口为 `src/components/business/UnitTreeSelect.vue`，数据服务为 `src/services/unit-tree-service.ts`，后端请求位于 `src/api/organization.ts`。

服务将后端的 `orgId`、`orgName` 等字段适配为页面使用的单位节点，并提供子节点加载、搜索、选中 ID 回显与缓存。修改单位选择功能时优先沿用该服务，避免页面各自维护不一致的数据映射。

需要离线调整单位选择样式时，可在 `.env.development.local` 中设置：

```dotenv
VITE_USE_MOCK_UNIT_TREE=true
```

随后重启开发服务。模拟数据位于 `src/mock/unit-tree.ts`，开关只控制单位树相关功能，不会模拟其他业务接口；真实接口失败时不会自动切换为模拟数据。正式联调与生产交付应使用真实组织数据。

### 记录与统计

记录模块使用 `src/api/record.ts`，提供详情、重发日志、重发和导出。统计模块使用 `src/api/statistics.ts`，负责筛选参数序列化、各维度数据与导出；图表实例由 `src/views/statistics/components/StatisticsChart.vue` 管理，包括更新、窗口 resize 和卸载释放。

调整筛选、分页或导出时，需保持查询条件与请求参数一致。调整图表展示时，优先检查 `StatisticsView.vue` 生成的 option 和图表组件，不在其他位置重复创建 ECharts 实例。

## 接手与维护建议

首次接手可依次阅读 `src/main.ts`、`src/router/index.ts`、`src/router/menu.ts`、`src/utils/request.ts`，再进入本次任务涉及的业务页面及对应 API、类型文件。模板编辑任务额外阅读上述 Blockly 与规则入口。

日常修改沿用 Vue Composition API、TypeScript、Element Plus 和 SCSS；不随意引入新依赖。页面保留加载、空数据、请求失败与提交状态，提交及列表操作防止重复执行，查询重置回到第 1 页。更完整的 AI 协作规范见 [AGENTS.md](./AGENTS.md)。

| 现象 | 优先检查 |
| --- | --- |
| 页面入口或静态资源 404 | `VITE_APP_BASE_URL`、部署目录与实际访问路径是否一致 |
| 页面能打开但数据加载失败 | `/xxzx-api` 转发、后端地址、真实响应与会话请求头 |
| 单位树为空或回显异常 | 模拟开关、组织接口、节点 ID 与数据适配 |
| 模板保存或预览失败 | 参数引用、工作区与规则数据一致性、后端校验结果 |
| 导出没有得到预期文件 | 对应 API 的 Blob 响应及错误信息 |

目前构建可能出现依赖纯注释位置和产物超过 500 kB 的警告；构建是否通过以命令退出状态为准。构建验证包含类型检查和静态打包，不替代真实后端联调或浏览器交互验证。
