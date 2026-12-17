import { useRef, useState } from 'react';
import type { InputRef } from 'antd';
import {
  Breadcrumb,
  Button,
  ConfigProvider,
  Input,
  Menu,
  Modal,
  Pagination,
  Select,
  Tag,
  message,
} from 'antd';
import type { MenuProps } from 'antd';
import { CaretDownOutlined, CaretUpOutlined } from '@ant-design/icons';
import {
  ArrowRight,
  Bell,
  CalendarFold,
  ChevronDown,
  CircleCheck,
  CircleDotDashed,
  FileChartColumn,
  FileChartLine,
  FileClock,
  FolderUsers,
  Grid2x2,
  Grid2x2Check,
  Heart,
  LayoutDashboard,
  RefreshCw,
  Search,
  Settings,
  StarCheck,
  TrendingUp,
  TriangleAlert,
  X,
} from './vendor/lucide/index.mjs';
import styles from './PageWorkbenchPage.module.css';

type Task = {
  id: string;
  priority: '高风险' | '关注' | '常规';
  title: string;
  context: string;
  opportunity: string;
  due: string;
  deadlineUrgent?: boolean;
  status: '待开始' | '进行中';
  owner: string;
};

const initialTasks: Task[] = [
  {
    id: 'TASK-0710-021',
    priority: '高风险',
    title: '确认技术澄清清单',
    context: '会议 · 润联新能源设备有限公司',
    opportunity: '华东基地能源管理平台一期',
    due: '今日 10:30',
    deadlineUrgent: true,
    status: '进行中',
    owner: '林晓丹',
  },
  {
    id: 'TASK-0710-022',
    priority: '高风险',
    title: '补充质量追溯项目决策者',
    context: '电话 · 岭岚精工股份有限公司',
    opportunity: '质量追溯系统一期',
    due: '今日 14:00',
    status: '待开始',
    owner: '林晓丹',
  },
  {
    id: 'TASK-0710-023',
    priority: '关注',
    title: '发送报价版本 V3',
    context: '邮件 · 格川智能装备集团',
    opportunity: '设备远程运维平台',
    due: '今日 16:00',
    status: '待开始',
    owner: '郝然',
  },
  {
    id: 'TASK-0710-024',
    priority: '高风险',
    title: '核对续约回款节点',
    context: '会议 · 云栈医药物流有限公司',
    opportunity: '冷链调度平台续约',
    due: '今日 17:30',
    status: '待开始',
    owner: '叶珂',
  },
  {
    id: 'TASK-0711-001',
    priority: '关注',
    title: '安排储能站高层交流',
    context: '拜访 · 恒越储能系统有限公司',
    opportunity: '客户经营任务',
    due: '今日 18:00',
    status: '待开始',
    owner: '顾清和',
  },
  {
    id: 'TASK-0711-002',
    priority: '常规',
    title: '跟进城市巡检项目发起人',
    context: '电话 · 启澜城市服务有限公司',
    opportunity: '客户经营任务',
    due: '今日 19:00',
    status: '待开始',
    owner: '林晓丹',
  },
  {
    id: 'TASK-0711-003',
    priority: '高风险',
    title: '确认渠道联合拜访安排',
    context: '拜访 · 嘉禾智造科技有限公司',
    opportunity: '智能工厂一期',
    due: '今日 20:00',
    status: '待开始',
    owner: '郝然',
  },
  {
    id: 'TASK-0711-004',
    priority: '关注',
    title: '跟进合同条款反馈',
    context: '邮件 · 星瀚医疗科技有限公司',
    opportunity: '智慧院区项目',
    due: '明日 09:30',
    status: '待开始',
    owner: '林晓丹',
  },
  {
    id: 'TASK-0711-005',
    priority: '常规',
    title: '安排季度经营回顾',
    context: '电话 · 清源环保设备有限公司',
    opportunity: '客户经营任务',
    due: '明日 10:30',
    status: '待开始',
    owner: '顾清和',
  },
];
const priorityRank: Record<Task['priority'], number> = { 常规: 1, 关注: 2, 高风险: 3 };

const schedule = [
  { title: '确认技术澄清清单', detail: '今日 10:30 · 会议' },
  { title: '补充质量追溯项目决策者', detail: '今日 14:00 · 电话' },
  { title: '发送报价版本 V3', detail: '今日 16:00 · 邮件' },
];

const navigationItems: NonNullable<MenuProps['items']> = [
  { key: 'workbench', icon: <LayoutDashboard />, label: '工作台' },
  {
    key: 'customer-assets',
    icon: <FolderUsers />,
    label: '客户资产',
    children: [
      { key: 'lead-pool', label: '线索池' },
      { key: 'customer-list', label: '客户列表' },
      { key: 'contacts', label: '联系人' },
      { key: 'data-import', label: '数据导入' },
    ],
  },
  {
    key: 'sales',
    icon: <TrendingUp />,
    label: '销售推进',
    children: [
      { key: 'opportunity-pipeline', label: '商机管道' },
      { key: 'follow-up', label: '跟进中心' },
      { key: 'approvals', label: '审批中心' },
    ],
  },
  {
    key: 'customer-success',
    icon: <Heart />,
    label: '客户成功',
    children: [
      { key: 'contracts', label: '合同与契约' },
      { key: 'customer-health', label: '客户健康' },
    ],
  },
  { key: 'analytics', icon: <FileChartColumn />, label: '经营分析' },
  {
    key: 'governance',
    icon: <Settings />,
    label: '系统治理',
    children: [
      { key: 'organization-users', label: '组织与用户' },
      { key: 'business-rules', label: '业务规则' },
      { key: 'roles-permissions', label: '角色权限' },
      { key: 'audit-log', label: '审计日志' },
    ],
  },
];

export default function PageWorkbenchPage() {
  const [tasks, setTasks] = useState(initialTasks);
  const [completed, setCompleted] = useState(1);
  const [query, setQuery] = useState('');
  const [priority, setPriority] = useState('全部任务');
  const [sort, setSort] = useState<{
    column: 'priority' | 'due';
    direction: 'asc' | 'desc';
  } | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const pageSize = 6;
  const [messageApi, contextHolder] = message.useMessage();
  const queueRef = useRef<HTMLElement>(null);
  const searchRef = useRef<InputRef>(null);
  const priorityOptions = [
    { label: '全部任务', value: '全部任务' },
    { label: '高风险', value: '高风险' },
    { label: '关注', value: '关注' },
    { label: '常规', value: '常规' },
  ];
  const visibleTasks = tasks
    .filter(
      (task) =>
        (priority === '全部任务' || task.priority === priority) &&
        `${task.id}${task.title}${task.context}${task.opportunity}`
          .toLowerCase()
          .includes(query.trim().toLowerCase()),
    )
    .sort((a, b) => {
      if (!sort) return 0;
      const order =
        sort.column === 'priority'
          ? priorityRank[a.priority] - priorityRank[b.priority]
          : a.due.localeCompare(b.due);
      return sort.direction === 'asc' ? order : -order;
    });
  const pageCount = Math.max(1, Math.ceil(visibleTasks.length / pageSize));
  const activePage = Math.min(currentPage, pageCount);
  const paginatedTasks = visibleTasks.slice((activePage - 1) * pageSize, activePage * pageSize);

  function completeTask(task: Task) {
    setTasks((current) => current.filter((item) => item.id !== task.id));
    setCompleted((current) => current + 1);
    setSelectedTask(null);
    void messageApi.success('任务已完成');
  }

  function startTask(task: Task) {
    const updatedTask = { ...task, status: '进行中' as const };
    setTasks((current) => current.map((item) => (item.id === task.id ? updatedTask : item)));
    setSelectedTask(updatedTask);
  }

  function showPriorityTasks() {
    setPriority('高风险');
    queueRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  return (
    <div className={styles.shell}>
      {contextHolder}
      <aside className={styles.sidebar} aria-label="工作台导航">
        <div className={styles.brand}>
          <span className="brandMark" aria-hidden="true">
            <span />
          </span>
          <strong>客户管理平台</strong>
        </div>
        <nav className={styles.sideMenu} aria-label="平台导航菜单">
          <ConfigProvider
            theme={{
              components: {
                Menu: {
                  itemBg: 'var(--color-bg-container)',
                  subMenuItemBg: 'var(--color-bg-container)',
                  itemHeight: 40,
                  itemColor: 'var(--nav-item-text)',
                  itemHoverColor: 'var(--nav-item-text-hover)',
                  itemHoverBg: 'var(--nav-item-bg-hover)',
                  itemActiveBg: 'var(--nav-item-bg-selected)',
                  itemSelectedColor: 'var(--color-primary)',
                  itemSelectedBg: 'var(--nav-item-bg-selected)',
                },
              },
            }}
          >
            <Menu
              mode="inline"
              inlineIndent={16}
              expandIcon={<ChevronDown />}
              items={navigationItems}
              selectedKeys={['workbench']}
              onClick={({ key }) => {
                if (key !== 'workbench') void messageApi.info('当前仅展示工作台示例');
              }}
            />
          </ConfigProvider>
        </nav>
      </aside>

      <div className={styles.workspace}>
        <header className={styles.topbar}>
          <div className={styles.topActions}>
            <button
              className={styles.iconButton}
              type="button"
              aria-label="搜索任务"
              onClick={() => {
                queueRef.current?.scrollIntoView({ behavior: 'smooth' });
                searchRef.current?.focus();
              }}
            >
              <Search />
            </button>
            <button
              className={styles.iconButton}
              type="button"
              aria-label="查看通知"
              onClick={() => void messageApi.info('暂无新通知')}
            >
              <Bell />
            </button>
            <button
              className={styles.userButton}
              type="button"
              onClick={() => void messageApi.info('当前为工作台演示账号')}
            >
              <span className={styles.avatar}>顾</span>
              <span>顾清和</span>
            </button>
          </div>
        </header>

        <main className={styles.main}>
          <Breadcrumb
            className={styles.breadcrumb!}
            separator="/"
            items={[{ title: '首页' }, { title: '工作台' }]}
          />
          <div className={styles.pageHeading}>
            <div className={styles.titleGroup}>
              <span className={styles.pageIcon}>
                <Grid2x2 />
              </span>
              <div>
                <div className={styles.titleLine}>
                  <h1>我的工作台</h1>
                  <span className={styles.liveBadge}>实时更新</span>
                </div>
                <p>
                  把线索首响、客户行动、商机停滞、续约与风险任务按影响和时限排成一条可执行队列。
                </p>
              </div>
            </div>
            <div className={styles.headingActions}>
              <button
                className={styles.secondaryButton}
                type="button"
                onClick={() => {
                  setTasks(initialTasks);
                  setCompleted(1);
                  setPriority('全部任务');
                  setQuery('');
                  setSort(null);
                  setCurrentPage(1);
                  void messageApi.success('示例数据已刷新');
                }}
              >
                <RefreshCw />
                刷新
              </button>
              <button className={styles.primaryButton} type="button" onClick={showPriorityTasks}>
                处理当前高优任务
                <ArrowRight />
              </button>
            </div>
          </div>

          <div className={styles.metrics} aria-label="工作台关键指标">
            <article className={styles.metric}>
              <div className={styles.metricTop}>
                <span>今日待处理</span>
                <span className={`${styles.metricIcon} ${styles.blue}`}>
                  <Grid2x2Check />
                </span>
              </div>
              <strong>{tasks.length}</strong>
              <small>优先处理当前队列</small>
            </article>
            <article className={styles.metric}>
              <div className={styles.metricTop}>
                <span>已逾期</span>
                <span className={`${styles.metricIcon} ${styles.red}`}>
                  <FileClock />
                </span>
              </div>
              <strong>{tasks.some((task) => task.id === 'TASK-0710-021') ? 1 : 0}</strong>
              <small>需优先处理 SLA 与客户承诺</small>
            </article>
            <article className={styles.metric}>
              <div className={styles.metricTop}>
                <span>高风险客户</span>
                <span className={`${styles.metricIcon} ${styles.orange}`}>
                  <TriangleAlert />
                </span>
              </div>
              <strong>1</strong>
              <small>4 个开放风险案件</small>
            </article>
            <article className={styles.metric}>
              <div className={styles.metricTop}>
                <span>开放管道</span>
                <span className={`${styles.metricIcon} ${styles.purple}`}>
                  <FileChartLine />
                </span>
              </div>
              <strong>¥2758 万</strong>
              <small>3 个停滞商机</small>
            </article>
            <article className={styles.metric}>
              <div className={styles.metricTop}>
                <span>今日已完成</span>
                <span className={`${styles.metricIcon} ${styles.green}`}>
                  <CircleCheck />
                </span>
              </div>
              <strong>{completed}</strong>
              <small>完成后应同步创建下一步</small>
            </article>
          </div>

          <div className={styles.contentGrid}>
            <section className={styles.queue} ref={queueRef} aria-labelledby="queue-title">
              <div className={styles.queueContent}>
                <div className={styles.panelHeading}>
                  <h2 id="queue-title">优先工作队列</h2>
                  <p>按截止时间、客户风险、商机金额和行动缺口综合排序。</p>
                </div>
                <div className={styles.queueFilters}>
                  <Input
                    ref={searchRef}
                    className={styles.searchInput ?? ''}
                    prefix={<Search width={16} height={16} />}
                    value={query}
                    onChange={(event) => {
                      setQuery(event.target.value);
                      setCurrentPage(1);
                    }}
                    placeholder="搜索客户或任务"
                    aria-label="搜索客户或任务"
                  />
                  <Select
                    className={styles.prioritySelect ?? ''}
                    popupClassName={styles.priorityDropdown ?? ''}
                    aria-label="筛选任务优先级"
                    value={priority}
                    onChange={(value) => {
                      setPriority(value);
                      setCurrentPage(1);
                    }}
                    options={priorityOptions}
                    suffixIcon={<ChevronDown width={16} height={16} />}
                  />
                </div>
              </div>
              <div className={styles.tableScroll}>
                <table className={styles.taskTable}>
                  <thead>
                    <tr>
                      <th>任务编号</th>
                      <th>
                        <span className={styles.sortableHeading}>
                          优先级
                          <span className={styles.sortControls}>
                            <button
                              className={styles.sortButton}
                              type="button"
                              aria-label="优先级升序"
                              aria-pressed={sort?.column === 'priority' && sort.direction === 'asc'}
                              onClick={() => {
                                setSort({ column: 'priority', direction: 'asc' });
                                setCurrentPage(1);
                              }}
                            >
                              <CaretUpOutlined />
                            </button>
                            <button
                              className={styles.sortButton}
                              type="button"
                              aria-label="优先级降序"
                              aria-pressed={
                                sort?.column === 'priority' && sort.direction === 'desc'
                              }
                              onClick={() => {
                                setSort({ column: 'priority', direction: 'desc' });
                                setCurrentPage(1);
                              }}
                            >
                              <CaretDownOutlined />
                            </button>
                          </span>
                        </span>
                      </th>
                      <th>当前行动</th>
                      <th>关联商机</th>
                      <th>
                        <span className={styles.sortableHeading}>
                          截止时间
                          <span className={styles.sortControls}>
                            <button
                              className={styles.sortButton}
                              type="button"
                              aria-label="截止时间升序"
                              aria-pressed={sort?.column === 'due' && sort.direction === 'asc'}
                              onClick={() => {
                                setSort({ column: 'due', direction: 'asc' });
                                setCurrentPage(1);
                              }}
                            >
                              <CaretUpOutlined />
                            </button>
                            <button
                              className={styles.sortButton}
                              type="button"
                              aria-label="截止时间降序"
                              aria-pressed={sort?.column === 'due' && sort.direction === 'desc'}
                              onClick={() => {
                                setSort({ column: 'due', direction: 'desc' });
                                setCurrentPage(1);
                              }}
                            >
                              <CaretDownOutlined />
                            </button>
                          </span>
                        </span>
                      </th>
                      <th>负责人</th>
                      <th>状态</th>
                      <th>操作</th>
                    </tr>
                  </thead>
                  <tbody>
                    {paginatedTasks.map((task) => (
                      <tr key={task.id}>
                        <td>
                          <button
                            className={styles.taskLink}
                            type="button"
                            onClick={() => setSelectedTask(task)}
                          >
                            {task.id}
                          </button>
                        </td>
                        <td>
                          <span
                            className={`${styles.priority} ${task.priority === '高风险' ? styles.priorityHigh : task.priority === '关注' ? styles.priorityWatch : styles.priorityNormal}`}
                          >
                            {task.priority}
                          </span>
                        </td>
                        <td>
                          <strong>{task.title}</strong>
                          <small>{task.context}</small>
                        </td>
                        <td>{task.opportunity}</td>
                        <td className={task.deadlineUrgent ? styles.deadlineUrgent : undefined}>
                          {task.due}
                        </td>
                        <td>{task.owner}</td>
                        <td>
                          <Tag
                            variant="filled"
                            className={`${styles.taskStatus} ${task.status === '待开始' ? styles.taskStatusPending : styles.taskStatusInProgress}`}
                          >
                            {task.status}
                          </Tag>
                        </td>
                        <td>
                          <div className={styles.rowActions}>
                            <Button
                              type="link"
                              aria-label={`处理任务 ${task.id}`}
                              icon={<CircleDotDashed aria-hidden="true" />}
                              onClick={() => startTask(task)}
                            >
                              处理
                            </Button>
                            <Button
                              type="link"
                              aria-label={`完成任务 ${task.id}`}
                              icon={<StarCheck aria-hidden="true" />}
                              onClick={() => completeTask(task)}
                            >
                              完成
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {visibleTasks.length === 0 && (
                  <div className={styles.empty}>没有符合条件的任务</div>
                )}
              </div>
              <div className={styles.queuePagination}>
                <Pagination
                  aria-label="优先工作队列分页"
                  current={activePage}
                  pageSize={pageSize}
                  total={visibleTasks.length}
                  showSizeChanger={false}
                  showQuickJumper={false}
                  showTotal={(total) => `共 ${total} 条`}
                  onChange={setCurrentPage}
                />
              </div>
            </section>

            <aside className={styles.reminders} aria-labelledby="reminders-title">
              <div className={styles.panelHeading}>
                <h2 id="reminders-title">今日日程与风险提醒</h2>
                <p>聚合今日客户窗口与会改变任务排序的开放风险。</p>
              </div>
              <div className={styles.reminderSection}>
                <div className={styles.reminderLabel}>今日日程</div>
                <div className={styles.scheduleList}>
                  {schedule.map((item) => (
                    <div className={styles.scheduleItem} key={item.title}>
                      <span className={styles.scheduleIcon}>
                        <CalendarFold />
                      </span>
                      <div>
                        <strong>{item.title}</strong>
                        <small>{item.detail}</small>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className={styles.reminderSection}>
                <div className={styles.reminderLabel}>风险提醒</div>
                <div className={styles.riskItem}>
                  <TriangleAlert />
                  <div>
                    <strong>岭岚精工股份有限公司</strong>
                    <small>35 天无有效活动 · 今日 18:00</small>
                  </div>
                  <span>高</span>
                </div>
                <div className={styles.riskItem}>
                  <TriangleAlert />
                  <div>
                    <strong>云栈医药物流有限公司</strong>
                    <small>回款节点逾期 12 天</small>
                  </div>
                  <span>高</span>
                </div>
              </div>
            </aside>
          </div>
        </main>
      </div>

      <Modal
        title="任务详情"
        open={selectedTask !== null}
        closeIcon={<X width={16} height={16} />}
        onCancel={() => setSelectedTask(null)}
        onOk={() => selectedTask && completeTask(selectedTask)}
        okText="标记完成"
        cancelText="关闭"
        width={480}
      >
        {selectedTask && (
          <dl className={styles.taskDetail}>
            <dt>当前行动</dt>
            <dd>{selectedTask.title}</dd>
            <dt>客户与方式</dt>
            <dd>{selectedTask.context}</dd>
            <dt>关联商机</dt>
            <dd>{selectedTask.opportunity}</dd>
            <dt>截止时间</dt>
            <dd>{selectedTask.due}</dd>
            <dt>负责人</dt>
            <dd>{selectedTask.owner}</dd>
          </dl>
        )}
      </Modal>
    </div>
  );
}
