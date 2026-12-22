export type EducationEntry = {
  range: string;
  school: string;
  badge?: string;
  major: string;
  degree: string;
  note?: string;
};

export type SkillEntry = { name: string; desc: string };

export type JobEntry = {
  range: string;
  company: string;
  role: string;
  points: string[];
};

export type Achievement = { title?: string; desc: string };

export type ProjectEntry = {
  range?: string;
  title: string;
  role: string;
  intro: string;
  techStack: string;
  achievements: Achievement[];
};

export type FullResumeData = {
  basic: {
    name: string;
    role: string;
    experience: string;
    degree: string;
    phone: string;
    email: string;
    photo: string;
  };
  education: EducationEntry[];
  summary: string;
  skills: SkillEntry[];
  jobs: JobEntry[];
  projects: ProjectEntry[];
};

export const fullResume: FullResumeData = {
  basic: {
    name: "丁凯",
    role: "AI 应用开发工程师",
    experience: "7年",
    degree: "硕士",
    phone: "18301926957",
    email: "1196715913@qq.com",
    photo: "/avatars/avater.jpg",
  },
  education: [
    {
      range: "2016 - 2019",
      school: "东华大学",
      badge: "211院校",
      major: "纺织化学与染整工程",
      degree: "硕士",
      note: "获得一次国家奖学金",
    },
    {
      range: "2012 - 2016",
      school: "河北科技大学",
      badge: "卓越工程师计划",
      major: "轻化工程",
      degree: "本科",
      note: "获得一次国家奖学金",
    },
  ],
  summary:
    "具备7年研发经验与1.5年Agent开发经验，前端工程基础扎实，能在券商投研、合规等场景推进Agent应用落地。擅长需求澄清、方案选型、开发集成与部署验收，兼顾效果、稳定性与成本，将模型能力沉淀为可追溯、可治理的业务流程。",
  skills: [
    {
      name: "Agent 开发与编排",
      desc: "基于 LangChain、LangGraph 与 Deep Agents 构建和编排 Agent 服务，熟悉 ReAct、结构化输出、Middleware、Checkpoint 与人机协同。通过 Aegra 管理线程与状态，以 Supervisor／Worker 拆分主管与执行 Agent，支持并行子任务与中断恢复；长任务场景采用 Super Agent 风格的 Router 协调与异步回传；按需组合 Tool、MCP、CLI 与 Skill，控制上下文占用并明确权限边界。",
    },
    {
      name: "RAG 与业务本体",
      desc: "多模态文档解析与 BlockNode Tree 结构化切片；使用 Milvus 做稠密／BM25 混合检索，结合融合排序、Reranker 与多跳补查还原证据链；基于 OWL／RDF、GraphDB 与 SPARQL 建模并查询业务本体；按场景结合 Graph RAG 与 Text to SQL，支撑关系查询、多跳证据补查与可信指标分析。",
    },
    {
      name: "记忆与上下文工程",
      desc: "以 LLM Wiki 维护可阅读、可追溯的 Markdown 知识页面、索引与链接，由 Agent 按需读取、补充和更新；以原始消息归档保存证据，由独立 Memory Agent 异步提取并分层沉淀场景记忆、用户偏好与经验教训，通过归档游标与序号避免重复提取，支持按需回查；以任务尾迹保持长任务目标与进度，通过上下文裁剪与按需加载控制上下文长度。",
    },
    {
      name: "Agent 基础设施与运行治理",
      desc: "使用 Langfuse、LiteLLM、OpenSandbox 和 Nacos，分别做调用追踪与效果评估、模型接入与限额熔断、隔离执行与产物管理，以及 Prompt、Skill、工具的配置与版本管理；支持 Agent 自进化，根据运行记录与反馈迭代 Prompt、Skill、工具和工作流，变更经 PR、回归评测与人工审核后发布；权限方面覆盖用户与任务级控制、敏感信息脱敏与高风险操作确认。",
    },
    {
      name: "后端开发",
      desc: "Python、FastAPI、SQLAlchemy、pytest、Node.js、NestJS、Koa2、Express、MongoDB；能够独立开发业务后端服务，完成数据模型设计、接口开发与联调，以及登录鉴权、文件上传、实时消息等常见功能，并可配合 Agent 服务完成模型调用、会话状态与流式返回。",
    },
    {
      name: "前端工程与工程化",
      desc: "JavaScript、TypeScript、React、Next.js、Vue、Umi、Zustand／Redux Toolkit、TanStack Query、Tailwind／shadcn/ui、Ant Design／Element、React Flow；能够负责前端整体架构、技术选型、模块划分、公共组件封装与性能优化，熟练使用 ESLint、Husky 等工程化工具，具备 Webpack 构建优化与跨系统组件库维护经验。",
    },
    {
      name: "部署与工具",
      desc: "了解 Linux 常用命令，能使用 Docker／Docker Compose 完成基础环境配置、容器化部署与常见应用排障。",
    },
  ],
  jobs: [
    {
      range: "2024.4-今",
      company: "江苏红网技术有限公司",
      role: "资深前端开发 / Agent 应用开发工程师",
      points: [
        "主导券商企业知识库与智能体平台的需求分析、方案设计与研发落地，推进知识检索、业务本体、多 Agent 协作与权限治理建设。",
        "建设 Agent 运行与治理基础设施，覆盖模型统一接入、观测评估、沙箱执行与配置版本管理，保障长周期任务可追溯、可恢复。",
        "协同业务与合规团队梳理投研、合规场景流程与验收标准，推动 Agent 能力在真实业务流程中落地，并建立评测反馈驱动的持续改进机制。",
        "负责前端整体架构、技术选型与公共组件建设，主导知识库管理、Agent 配置、评测与运维管理端的模块设计与持续演进。",
        "负责内部协作工具建设，独立完成面向数十人团队的内网即时通讯系统，覆盖实时聊天、文件传输与统一身份认证，满足内网隔离与数据不出域要求。",
      ],
    },
    {
      range: "2021.1-2024.3",
      company: "SHEIN",
      role: "高级前端工程师",
      points: [
        "负责财务资金、利息与汇率管理业务系统的前端开发，参与需求澄清，完成数据看板、图表与报表联动查询及实时数据更新等核心功能的实现。",
        "参与财务组件库与前端公共能力建设，封装查询列表、弹窗等跨系统通用组件与页面级缓存方案，统一多系统组件版本和交互规范，并通过公司业务组件平台发布业务组件 npm 包、沉淀使用文档。",
        "负责新财务系统从 0 到 1 搭建，使用公司新版脚手架完成基础组件、工具函数与 Hook 封装，接入 PaaS、CloudMessage、bbl、apm、国际化与埋点等内部平台。",
      ],
    },
    {
      range: "2019.4-2020.12",
      company: "优集计算机信息技术有限公司",
      role: "软件实施 / 前端工程师",
      points: [
        "负责西门子 Teamcenter PLM 项目的业务需求分析，围绕产品结构与变更流程完成系统配置与方案文档编写。",
        "负责 PLM 前端功能实现与二次开发，完成业务表单、数据查询页面及接口联调，并支持上线培训、问题排查与交付验收。",
      ],
    },
  ],
  projects: [
    {
      range: "2026.03-至今",
      title: "证券投研与合规智能体协作平台",
      role: "Agent 应用开发工程师",
      intro:
        "面向券商投研与合规人员，针对研究报告与合规材料准备中跨角色协作多、证据核验与人工确认分散的问题，建设从资料收集、证据核验到人工确认与报告交付的智能体协作平台。平台以多 Agent 分工、LLM Wiki 记忆、受控自进化与沙箱产物交付支撑长周期任务，并保留可追溯的依据与验收记录。",
      techStack:
        "Python、FastAPI、LangGraph、Deep Agents、Aegra、LiteLLM、Langfuse、OpenSandbox、Nacos、MinIO、Docker / Docker Compose",
      achievements: [
        {
          title: "业务需求拆解与流程落地",
          desc: "面向投研材料准备与合规审核的跨角色协作场景，梳理资料收集、证据核验、人工确认与报告交付等环节，明确 Agent 负责语义理解与信息补全、程序负责确定性校验与执行条件、关键操作交由人工确认，并制定上线验收与回归标准，推动模型能力进入可审核的业务流程。",
        },
        {
          title: "意图识别与分层路由",
          desc: "针对投研材料准备、合规审核和业务咨询等请求类型混杂的问题，设计规则直达、分层分类与低置信度兜底的分流机制；结合业务验证集比较准确率、延迟与成本，确定分流阈值和人工接管条件，输出意图标签交由下游工作流映射，并保留追踪与评测回流闭环。",
        },
        {
          title: "Super Agent 风格长任务协作",
          desc: "针对研报与合规报告周期长、需要跨角色补充信息的问题，采用 Super Agent 风格的独立任务线程与异步回传机制，基于 Aegra 与 LangGraph Checkpoint 保存任务上下文，并通过 Store 存储流程状态，支持按线程查询进展；可向多个角色并行发起询问，收齐答复后继续生成，并支持任务中断后恢复。",
        },
        {
          title: "LLM Wiki 与分层记忆",
          desc: "针对多轮任务经验难沉淀、上下文持续膨胀的问题，使用 LLM Wiki 维护可阅读、可追溯的知识文档、索引与链接；原始消息持续归档保存证据，由独立 Memory Agent 异步提取场景记忆、用户偏好与经验教训，通过归档游标与序号避免重复提取；每轮注入精简记忆索引并按需回查。",
        },
        {
          title: "沙箱执行与产物交付",
          desc: "针对报告生成、脚本计算与文件处理需要隔离运行的问题，使用 OpenSandbox 限制文件访问、网络与资源占用，并设置执行超时、按用户隔离可写目录；借助 Deep Agents 的文件处理能力在沙箱内生成和修改报告，将输入版本、执行结果与产物存入对象存储并保留追溯记录，业务写操作仍通过受控工具执行。",
        },
        {
          title: "运行期隔离与权限控制",
          desc: "Store、沙箱与产物按用户隔离，原始消息查询强制附加当前用户条件；工作流发起时 Agent 仅提交业务字段，发起人、审核人与免审配置由服务端从认证上下文和 Nacos 补齐；工作流线程使用服务侧共享身份，流程列表按 related_users 过滤；高风险操作须人工确认并校验审批操作人。",
        },
        {
          title: "模型网关与成本观测",
          desc: "通过 LiteLLM 统一接入多 Agent 模型，负责路由、配额、重试熔断与响应缓存，并结合上下文裁剪、工具与 Skill 按需加载、工具结果缓存及稳定前缀 Prompt Caching 降低 Token 消耗；基于 Langfuse Trace 串联主 Agent、子 Agent 与工具调用，持续观测耗时、Token、失败率与任务完成质量，在保证输出质量的前提下控制交付成本。",
        },
      ],
    },
    {
      range: "2025.08-2026.02",
      title: "券商企业知识库 Agentic RAG 平台",
      role: "Agent 应用开发工程师",
      intro:
        "面向券商投研、合规与业务人员，针对内部资料分散、专业问答引用难核对、知识口径不统一的问题，在前期低代码问答验证基础上重构企业知识库与 Agent 平台。平台覆盖多源文档解析、混合检索、业务本体与权限治理，为知识检索、方案材料生成与业务确认提供可追溯的知识底座。",
      techStack:
        "Python、FastAPI、LangChain、LangGraph、Milvus、GraphDB、LiteLLM、Langfuse、MinIO、Nacos、Docker / Docker Compose",
      achievements: [
        {
          title: "多源文档治理与结构化切片",
          desc: "针对投研报告、制度文件和合规材料格式异构、来源分散的问题，设计多源解析、增量入库与版本管理流程；使用 BlockNode Tree 按标题层级和内容块做结构化切片，保留代码、表格、图片及来源元数据；对扫描件使用 OCR 提取文字，对 OCR 难以识别的图片使用视觉模型补充描述；通过幂等写入避免重复入库，并按版本保留和清理数据。",
        },
        {
          title: "混合检索与证据链还原",
          desc: "针对专业问题召回不稳定、引用难核对的问题，采用 Milvus 稠密向量与 BM25 稀疏召回，并使用 Reranker 模型重排；结合多跳补查和元数据关联还原章节上下文，输出引用来源并标注未解决问题，提升复杂问答的证据完整性。",
        },
        {
          title: "业务本体与规则查询",
          desc: "针对投研与合规口径分散、实体关系难以结构化查询的问题，使用 OWL／RDF 在 GraphDB 中建立业务本体，定义领域实体、关系、属性与规则，通过 SPARQL 将 Agent 查询转换为可审核的结构化事实查询，并将本体更新接入提议、审核和生效流程，保持规则版本与数据来源可追溯。",
        },
        {
          title: "资料权限与检索隔离",
          desc: "由服务端基于认证令牌解析用户身份与角色，线程按归属用户自动过滤；针对券商内部资料按用户、角色和文档切片隔离的要求，在资料入库时记录用户、角色和权限元数据，检索时强制过滤稠密和稀疏两路召回，并对引用来源做权限校验，避免越权访问和敏感内容泄露。",
        },
        {
          title: "多 Agent 协作与任务编排",
          desc: "针对知识检索与证据整理等任务上下文差异大的问题，使用 LangGraph 的 Supervisor／Worker 模式拆分 Agent 职责，由主 Agent 负责调度与答案生成、检索 Agent 负责知识检索与本体查询；检索 Agent 通过结构化输出返回检索结果、来源、信息缺口与失败状态，主 Agent 据此触发多跳补查或重试，避免单 Agent 上下文膨胀和重复处理。",
        },
        {
          title: "效果评测与回归",
          desc: "通过 Langfuse Trace 关联主 Agent、检索 Agent、模型与工具调用，记录调用链路、耗时、Token 与错误；建立检索 Benchmark 回归基线并持续纳入真实场景评估数据集，围绕回答正确性与完整性做对照评估，为每轮迭代提供回归依据。",
        },
      ],
    },
    {
      range: "2024.12-2025.07",
      title: "企业内网即时通讯协作平台",
      role: "资深前端工程师",
      intro:
        "面向公司内网办公与数据不出域需求，基于深信服云桌面环境独立构建企业级 IM 与统一身份认证一体化平台。系统覆盖实时聊天、文件传递与统一身份认证全流程，服务数十人团队并替代商用方案，在满足内网隔离要求的同时降低采购与运维成本。",
      techStack:
        "Next.js 15、React 19、TypeScript、Koa2、Socket.io、MongoDB / Mongoose、Zustand、Reselect、Tailwind CSS、shadcn/ui、Radix UI、JWT、Ali-OSS、Nodemailer",
      achievements: [
        {
          title: "多入口统一登录与认证",
          desc: "针对内网聊天系统多入口登录与账号统一管理的需求，基于 JWT + Session 建立统一登录态，支持账号注册登录与 GitLab OAuth 2.0 登录，并将 GitLab 账号自动绑定、合并到统一账号体系；登录时校验图形验证码，邮箱用于用户验证与密码重置，配合发送频控与验证码、邮件、Session 字段级过期校验保障登录安全。",
        },
        {
          title: "统一鉴权与数据保护",
          desc: "针对多入口登录态校验重复、敏感信息易暴露的问题，设计 Koa2 安全中间件链集中处理 CORS、Session、请求体解析、过期字段清理和 JWT 鉴权，通过白名单豁免与 401 拦截统一校验；同一 JWT 贯通 REST、上传与 Socket 通道，Socket 握手阶段校验身份；查询侧裁剪密码等敏感字段并对邮箱脱敏，降低越权与信息泄露风险。",
        },
        {
          title: "实时消息投递与房间模型",
          desc: "针对私聊、群聊消息需精准投递给会话成员的问题，基于 Socket.io 房间模型按会话维护成员；私聊优先复用已有二人房间、不存在时自动创建，群聊创建独立房间并维护成员；消息向目标房间的在线成员定向推送，撤回时全局广播同步，删除仅记入用户侧软删列表，保证消息准确送达且不影响他人记录。",
        },
        {
          title: "多连接在线状态维护",
          desc: "针对多标签页、多连接下在线状态容易误判和抖动的问题，服务端按同一用户的活跃连接数判定状态，仍有其他连接时标记为离开、全部断开才置为离线，并将变更推送给房间成员；配合防抖合并同一用户的多次状态通知，避免事件乱序与状态反复变化，保证在线状态准确一致。",
        },
        {
          title: "消息已读状态同步",
          desc: "针对消息进入可视区后已读状态与未读数更新不一致的问题，基于 IntersectionObserver 只观察未读消息，进入可视区后先乐观更新本地为已读，再通过 Socket 上报服务端并等待确认；成功后停止观察并防抖刷新房间未读数，失败则回滚并允许重试，保证已读状态及时一致。",
        },
        {
          title: "状态管理与渲染性能",
          desc: "针对高频消息场景下列表和组件不必要重渲染的问题，按业务域拆分 Zustand Store，配合 Reselect 记忆化 selector 与 React.memo 自定义比较器，使单条消息更新只替换对应项引用、其余消息保持引用不变以跳过渲染；并通过 Mitt 事件总线解耦跨组件通知，避免无关组件跟着刷新。",
        },
        {
          title: "富媒体上传与发送",
          desc: "针对聊天中文件、音视频与截图等富媒体类型多、上传状态难追踪的问题，前端维护批量上传队列，结合 Axios onUploadProgress 逐文件展示进度；支持 MediaRecorder 音视频录制与时长记录、WebRTC 窗口截图转文件；后端通过 Multer 内存接收并上传到对象存储，按 MIME 路由图片、音频、视频与普通文件目录，打通选择、上传、预览、发送链路。",
        },
      ],
    },
  ],
};
