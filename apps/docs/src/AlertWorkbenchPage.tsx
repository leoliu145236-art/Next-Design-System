import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { EyeOutlined, PlusOutlined } from '@ant-design/icons';
import {
  Alert,
  Breadcrumb,
  Button,
  Checkbox,
  Descriptions,
  Drawer,
  Input,
  Select,
  Table,
  Tag,
  Timeline,
} from 'antd';
import type { TableColumnsType } from 'antd';
import dayjs, { type Dayjs } from 'dayjs';
import { ArrowLeft, X } from './vendor/lucide/index.mjs';
import AlertWorkOrderForm from './AlertWorkOrderForm';
import type { WorkOrderDraft } from './AlertWorkOrderForm';
import workbench from './WorkbenchClonePage.module.css';
import styles from './AlertWorkbenchPage.module.css';

const statuses = ['待确认', '处理中', '已关闭'] as const;
const levels = ['紧急', '重要', '一般'] as const;
type Status = (typeof statuses)[number];
type Level = (typeof levels)[number];
type RecordEntry = { status: Status; time: Dayjs; operator: string; result?: string };
type WorkOrder = WorkOrderDraft & { id: string; createdAt: Dayjs };
type Alarm = {
  id: string;
  title: string;
  device: string;
  place: string;
  level: Level;
  openedAt: Dayjs;
  status: Status;
  history: RecordEntry[];
  workOrder?: WorkOrder;
};

const operator = '陈伯言';
const workOrderStatus = '待接单';
const drawerTitles = { alarm: '告警详情', create: '创建工单', order: '工单详情' } as const;
const statusColors = { 待确认: 'warning', 处理中: 'processing', 已关闭: 'success' } as const;
const levelColors = { 紧急: 'error', 重要: 'warning', 一般: 'default' } as const;

const extraAlarmExamples: [
  title: string,
  device: string,
  place: string,
  level: Level,
  status: Status,
  daysAgo: number,
  result?: string,
][] = [
  ['冷却塔风机振动偏高', '冷却塔 CT-02', '动力中心 · 屋面', '重要', '待确认', 0],
  ['机房湿度超过上限', '温湿度传感器 TH-04', '数据中心 · 二层', '一般', '待确认', 0],
  ['循环水泵出口压力偏低', '循环水泵 WP-03', '动力中心 · 地下一层', '重要', '处理中', 0],
  ['电梯控制器通讯中断', '客梯 EL-05', '研发楼 · 大堂', '紧急', '处理中', 0],
  [
    '空气质量传感器离线',
    '空气质量传感器 AQ-12',
    '行政楼 · 四层',
    '一般',
    '已关闭',
    0,
    '重新接线后设备恢复在线。',
  ],
  ['冷机冷凝压力偏高', '冷水机组 CH-01', '动力中心 · 一层', '重要', '待确认', 0],
  ['照明回路负载异常', '照明控制柜 LC-08', '行政楼 · 一层', '重要', '处理中', 0],
  [
    '门禁读卡器离线',
    '门禁控制器 AC-06',
    '研发楼 · 西门',
    '一般',
    '已关闭',
    0,
    '交换机端口恢复后读卡正常。',
  ],
  ['不间断电源切换至电池', '不间断电源 UPS-02', '数据中心 · 一层', '紧急', '待确认', 0],
  ['送风阀开度反馈异常', '送风阀 VA-09', '研发楼 · 五层', '一般', '待确认', 0],
  ['集水井液位偏高', '集水井液位计 WL-05', '停车楼 · 地下二层', '重要', '处理中', 0],
  [
    '能耗采集上传延迟',
    '能耗网关 EG-01',
    '动力中心 · 二层',
    '一般',
    '已关闭',
    0,
    '采集恢复，缺失时段数据已补传。',
  ],
  ['冷站供回水温差偏低', '冷站控制器 CC-03', '动力中心 · 地下一层', '重要', '待确认', 0],
  [
    '停车道闸抬杆超时',
    '道闸 BG-02',
    '停车楼 · 北入口',
    '一般',
    '已关闭',
    1,
    '调整限位开关后通行正常。',
  ],
  ['排风机启动失败', '排风机 EF-07', '停车楼 · 地下一层', '重要', '处理中', 1],
  ['变压器绕组温度偏高', '变压器 TR-01', '动力中心 · 一层', '紧急', '处理中', 2],
  ['生活给水管网压力不足', '压力传感器 PS-03', '行政楼 · 地下一层', '重要', '待确认', 3],
  [
    '冷凝水排放异常',
    '冷凝水泵 CP-05',
    '研发楼 · 四层',
    '一般',
    '已关闭',
    5,
    '疏通排水管后液位恢复正常。',
  ],
  [
    '设备巡检网关掉线',
    '巡检网关 IG-02',
    '研发楼 · 二层',
    '一般',
    '已关闭',
    8,
    '更换供电模块后网关恢复在线。',
  ],
];

function createAlarms(): Alarm[] {
  const now = dayjs();
  const alarms: Alarm[] = [
    {
      id: 'AL-001',
      title: '冷冻水泵运行异常',
      device: '冷冻水泵 P-02',
      place: '研发楼 · 地下一层',
      level: '紧急',
      openedAt: now,
      status: '待确认',
      history: [],
    },
    {
      id: 'AL-002',
      title: '空调机组送风温度偏高',
      device: '空调机组 AHU-03',
      place: '研发楼 · 三层',
      level: '重要',
      openedAt: now.startOf('day'),
      status: '待确认',
      history: [],
    },
    {
      id: 'AL-003',
      title: '配电柜通讯中断',
      device: '配电柜 PD-07',
      place: '动力中心 · 一层',
      level: '紧急',
      openedAt: now.subtract(1, 'day'),
      status: '处理中',
      history: [{ status: '处理中', time: now.subtract(1, 'day').add(20, 'minute'), operator }],
    },
    {
      id: 'AL-004',
      title: '新风机组滤网压差偏高',
      device: '新风机组 FAU-02',
      place: '行政楼 · 二层',
      level: '一般',
      openedAt: now.subtract(2, 'day'),
      status: '待确认',
      history: [],
    },
    {
      id: 'AL-005',
      title: '水箱液位低于阈值',
      device: '生活水箱 WT-01',
      place: '动力中心 · 地下一层',
      level: '重要',
      openedAt: now.subtract(3, 'day'),
      status: '已关闭',
      history: [
        { status: '处理中', time: now.subtract(3, 'day').add(15, 'minute'), operator },
        {
          status: '已关闭',
          time: now.subtract(3, 'day').add(45, 'minute'),
          operator,
          result: '已检查补水阀并恢复供水，液位回到正常范围。',
        },
      ],
    },
  ];

  extraAlarmExamples.forEach(([title, device, place, level, status, daysAgo, result], index) => {
    const date = now.subtract(daysAgo, 'day');
    const minutesSinceMidnight = date.diff(date.startOf('day'), 'minute');
    const openedAt = date.subtract(Math.min((index + 1) * 25, minutesSinceMidnight), 'minute');
    const elapsedMinutes = now.diff(openedAt, 'minute');
    const history: RecordEntry[] = [];
    if (status !== '待确认') {
      history.push({
        status: '处理中',
        time: openedAt.add(Math.min(10, elapsedMinutes), 'minute'),
        operator,
      });
    }
    if (status === '已关闭' && result) {
      history.push({
        status,
        time: openedAt.add(Math.min(30, elapsedMinutes), 'minute'),
        operator,
        result,
      });
    }
    alarms.push({
      id: `AL-${String(index + 6).padStart(3, '0')}`,
      title,
      device,
      place,
      level,
      openedAt,
      status,
      history,
    });
  });

  return alarms.sort((first, second) => second.openedAt.valueOf() - first.openedAt.valueOf());
}

export default function AlertWorkbenchPage({
  dateRange,
  dateFilters,
  onBack,
}: {
  dateRange: [Dayjs, Dayjs] | null;
  dateFilters: ReactNode;
  onBack: () => void;
}) {
  const [alarms, setAlarms] = useState(createAlarms);
  const [status, setStatus] = useState<Status | '全部告警'>('全部告警');
  const [level, setLevel] = useState<Level | undefined>();
  const [keyword, setKeyword] = useState('');
  const [activeId, setActiveId] = useState<string | null>(null);
  const [drawerView, setDrawerView] = useState<keyof typeof drawerTitles>('alarm');
  const drawerTitle = useRef<HTMLHeadingElement>(null);
  const [result, setResult] = useState('');
  const [simulateFailure, setSimulateFailure] = useState(false);
  const [feedback, setFeedback] = useState('');
  const active = alarms.find((alarm) => alarm.id === activeId);
  const rangeAlarms = dateRange
    ? alarms.filter(
        ({ openedAt }) =>
          !openedAt.isBefore(dateRange[0], 'day') && !openedAt.isAfter(dateRange[1], 'day'),
      )
    : alarms;
  const query = keyword.trim().toLowerCase();
  const visibleAlarms = rangeAlarms.filter(
    (alarm) =>
      (status === '全部告警' || alarm.status === status) &&
      (!level || alarm.level === level) &&
      [alarm.id, alarm.title, alarm.device].some((value) => value.toLowerCase().includes(query)),
  );
  const filterKey = [
    dateRange?.[0].format('YYYY-MM-DD'),
    dateRange?.[1].format('YYYY-MM-DD'),
    status,
    level,
    query,
  ].join('|');

  useEffect(() => {
    drawerTitle.current?.focus();
    // oxlint-disable-next-line react/exhaustive-effect-dependencies -- refocus when the drawer opens or switches view
  }, [activeId, drawerView]);

  function openAlarm(id: string) {
    setActiveId(id);
    setDrawerView('alarm');
    setResult('');
    setSimulateFailure(false);
    setFeedback('');
  }

  function createWorkOrder(alarm: Alarm, draft: WorkOrderDraft) {
    const workOrder = { ...draft, id: `WO-${alarm.id.slice(3)}`, createdAt: dayjs() };
    setAlarms((current) =>
      current.map((item) =>
        item.id === alarm.id && item.status === '处理中' && !item.workOrder
          ? { ...item, workOrder }
          : item,
      ),
    );
    setDrawerView('alarm');
  }

  function advanceAlarm(alarm: Alarm) {
    const next = alarm.status === '待确认' ? '处理中' : '已关闭';
    const note = result.trim();
    if (next === '已关闭' && !note) {
      setFeedback('请填写处理结果。');
      return;
    }
    if (next === '已关闭' && simulateFailure) {
      setSimulateFailure(false);
      setFeedback('模拟提交失败，处理结果已保留，请重试。');
      return;
    }
    const entry: RecordEntry = {
      status: next,
      time: dayjs(),
      operator,
      ...(note ? { result: note } : {}),
    };
    setAlarms((current) =>
      current.map((item) =>
        item.id === alarm.id ? { ...item, status: next, history: [...item.history, entry] } : item,
      ),
    );
    setFeedback('');
  }

  const columns: TableColumnsType<Alarm> = [
    { title: '告警事件', dataIndex: 'title', width: 190, ellipsis: true },
    { title: '关联设备', dataIndex: 'device', width: 150, ellipsis: true },
    {
      title: '级别',
      dataIndex: 'level',
      width: 86,
      render: (value: Level) => <Tag color={levelColors[value]}>{value}</Tag>,
    },
    {
      title: '状态',
      dataIndex: 'status',
      width: 96,
      render: (value: Status) => <Tag color={statusColors[value]}>{value}</Tag>,
    },
    {
      title: '发生时间',
      dataIndex: 'openedAt',
      width: 162,
      render: (value: Dayjs) => value.format('YYYY-MM-DD HH:mm'),
    },
    {
      title: '操作',
      key: 'actions',
      width: 116,
      fixed: 'right',
      render: (_, alarm) => (
        <Button
          type="link"
          icon={<EyeOutlined aria-hidden="true" />}
          aria-label={`查看详情 ${alarm.title}`}
          onClick={() => openAlarm(alarm.id)}
        >
          查看详情
        </Button>
      ),
    },
  ];

  return (
    <main className={styles.main}>
      <header className={styles.header}>
        <Breadcrumb
          className={workbench.breadcrumb ?? ''}
          separator="/"
          items={[
            {
              title: (
                <button className={styles.backLink} type="button" onClick={onBack}>
                  园区概览
                </button>
              ),
            },
            { title: '告警处置' },
          ]}
        />
        <div className={styles.titleRow}>
          <h1>告警处置</h1>
          {dateFilters}
        </div>
      </header>

      <fieldset className={styles.metrics} aria-label="按告警状态筛选">
        {(['全部告警', ...statuses] as const).map((item) => (
          <button
            key={item}
            type="button"
            className={`${workbench.metric} ${styles.metric}`}
            aria-pressed={status === item}
            onClick={() => setStatus(item)}
          >
            <span className={workbench.metricLabel}>{item}</span>
            <strong className={workbench.metricNumber}>
              {item === '全部告警'
                ? rangeAlarms.length
                : rangeAlarms.filter((alarm) => alarm.status === item).length}
            </strong>
          </button>
        ))}
      </fieldset>

      <section className={styles.tableCard} aria-labelledby="alert-list-title">
        <div className={styles.toolbar}>
          <div className={styles.listName}>
            <h2 id="alert-list-title">告警列表</h2>
            <span>演示数据 · {visibleAlarms.length} 条</span>
          </div>
          <div className={styles.query}>
            <Input
              aria-label="搜索告警或设备"
              placeholder="搜索告警或设备"
              allowClear
              value={keyword}
              onChange={(event) => setKeyword(event.target.value)}
            />
            <Select<Level>
              aria-label="告警级别"
              placeholder="全部级别"
              allowClear
              value={level ?? null}
              onChange={setLevel}
              options={levels.map((value) => ({ value, label: value }))}
            />
          </div>
        </div>
        <Table<Alarm>
          key={filterKey}
          rowKey="id"
          columns={columns}
          dataSource={visibleAlarms}
          scroll={{ x: 800 }}
          pagination={{ pageSize: 10, hideOnSinglePage: true, showSizeChanger: false }}
          locale={{ emptyText: '没有匹配的告警，请调整筛选条件。' }}
        />
      </section>

      <Drawer
        open={Boolean(active)}
        aria-label={drawerTitles[drawerView]}
        onClose={() => setActiveId(null)}
        size="min(560px, 100vw)"
        closable={false}
        styles={{ body: { padding: 0, overflow: 'hidden' } }}
      >
        {active && (
          <div className={styles.drawer}>
            <header className={styles.drawerHeader}>
              <div>
                {drawerView === 'alarm' ? (
                  <Button
                    type="text"
                    aria-label="关闭告警详情"
                    icon={<X width={18} height={18} />}
                    onClick={() => setActiveId(null)}
                  />
                ) : (
                  <Button
                    type="text"
                    aria-label="返回告警详情"
                    icon={<ArrowLeft width={18} height={18} />}
                    onClick={() => setDrawerView('alarm')}
                  />
                )}
                <h2 ref={drawerTitle} tabIndex={-1}>
                  {drawerTitles[drawerView]}
                </h2>
              </div>
              {drawerView === 'create' ? (
                <Button type="primary" htmlType="submit" form="alert-work-order-form">
                  提交工单
                </Button>
              ) : drawerView === 'alarm' && active.status !== '已关闭' ? (
                <Button type="primary" onClick={() => advanceAlarm(active)}>
                  {active.status === '待确认' ? '确认告警' : '提交并关闭'}
                </Button>
              ) : null}
            </header>
            <div className={styles.drawerBody} key={drawerView}>
              {drawerView === 'create' ? (
                <AlertWorkOrderForm
                  alarm={active}
                  onSubmit={(draft) => createWorkOrder(active, draft)}
                />
              ) : drawerView === 'order' && active.workOrder ? (
                <Descriptions
                  size="small"
                  column={1}
                  items={[
                    { key: 'number', label: '工单编号', children: active.workOrder.id },
                    {
                      key: 'status',
                      label: '当前状态',
                      children: <Tag color="processing">{workOrderStatus}</Tag>,
                    },
                    { key: 'alarm', label: '来源告警', children: active.id },
                    { key: 'device', label: '关联设备', children: active.device },
                    { key: 'place', label: '所在位置', children: active.place },
                    { key: 'assignee', label: '负责人', children: active.workOrder.assignee },
                    {
                      key: 'created',
                      label: '创建时间',
                      children: active.workOrder.createdAt.format('YYYY-MM-DD HH:mm'),
                    },
                    {
                      key: 'description',
                      label: '任务说明',
                      children: (
                        <span className={styles.workOrderNote}>{active.workOrder.description}</span>
                      ),
                    },
                  ]}
                />
              ) : (
                <>
                  <div className={styles.eventTitle}>
                    <h3>{active.title}</h3>
                    <Tag color={statusColors[active.status]}>{active.status}</Tag>
                  </div>
                  <Descriptions
                    size="small"
                    column={1}
                    items={[
                      { key: 'id', label: '告警编号', children: active.id },
                      { key: 'device', label: '关联设备', children: active.device },
                      { key: 'place', label: '所在位置', children: active.place },
                      { key: 'level', label: '告警级别', children: active.level },
                      {
                        key: 'time',
                        label: '发生时间',
                        children: active.openedAt.format('YYYY-MM-DD HH:mm'),
                      },
                      {
                        key: 'owner',
                        label: '负责人',
                        children: active.history.at(-1)?.operator ?? '待确认',
                      },
                    ]}
                  />
                  {active.status === '处理中' || active.workOrder ? (
                    <section className={styles.workOrder} aria-label="关联工单">
                      <h3>关联工单</h3>
                      {active.workOrder ? (
                        <div className={styles.workOrderActions}>
                          <Button type="link" onClick={() => setDrawerView('order')}>
                            {active.workOrder.id}
                          </Button>
                          <Tag color="processing">{workOrderStatus}</Tag>
                        </div>
                      ) : (
                        <Button
                          icon={<PlusOutlined aria-hidden="true" />}
                          onClick={() => setDrawerView('create')}
                        >
                          创建工单
                        </Button>
                      )}
                    </section>
                  ) : null}
                  {active.status === '处理中' && (
                    <div className={styles.result}>
                      <label htmlFor="alarm-result">处理结果（必填）</label>
                      <Input.TextArea
                        id="alarm-result"
                        rows={3}
                        value={result}
                        aria-required="true"
                        placeholder="记录处理措施和恢复情况"
                        onChange={(event) => {
                          setResult(event.target.value);
                          setFeedback('');
                        }}
                      />
                      <Checkbox
                        checked={simulateFailure}
                        onChange={(event) => setSimulateFailure(event.target.checked)}
                      >
                        模拟本次提交失败
                      </Checkbox>
                      {feedback && <Alert type="error" showIcon title={feedback} />}
                    </div>
                  )}
                  <section className={styles.history} aria-label="处理记录">
                    <h3>处理记录</h3>
                    {active.history.length > 0 ? (
                      <Timeline
                        items={active.history.map((entry) => ({
                          color: entry.status === '已关闭' ? 'green' : 'blue',
                          content: (
                            <>
                              <strong>{entry.status}</strong>
                              <p>
                                {entry.operator} · {entry.time.format('YYYY-MM-DD HH:mm')}
                              </p>
                              {entry.result && <p>{entry.result}</p>}
                            </>
                          ),
                        }))}
                      />
                    ) : (
                      <p>暂无处理记录。</p>
                    )}
                  </section>
                </>
              )}
            </div>
          </div>
        )}
      </Drawer>
    </main>
  );
}
