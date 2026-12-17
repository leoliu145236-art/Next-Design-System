import { lazy, Suspense, useEffect, useState } from 'react';
import { Breadcrumb, ConfigProvider, DatePicker, Menu, notification } from 'antd';
import type { MenuProps } from 'antd';
import zhCN from 'antd/locale/zh_CN';
import dayjs, { type Dayjs } from 'dayjs';
// oxlint-disable-next-line import/no-unassigned-import -- registers the Chinese dayjs locale
import 'dayjs/locale/zh-cn';
import {
  AreaChartOutlined,
  CarOutlined,
  CloudOutlined,
  LineChartOutlined,
  ToolOutlined,
  UserOutlined,
} from '@ant-design/icons';
import {
  ArrowLeft,
  Bell,
  ChevronDown,
  FileText,
  Grid2x2,
  House,
  Info,
  Settings,
  TriangleAlert,
  X,
} from './vendor/lucide/index.mjs';
import { getColorCssVariables } from '../../../packages/tokens/src/semantic-colors';
import styles from './WorkbenchClonePage.module.css';

const AlertWorkbenchPage = lazy(() => import('./AlertWorkbenchPage'));

type Period = '本周' | '本月' | '全年';
type Energy = '用电量' | '用水量' | '用气量' | '用热量';
dayjs.locale('zh-cn');
const designColors = getColorCssVariables();
function getPresetRange(period: Period, today = dayjs()): [Dayjs, Dayjs] {
  const start =
    period === '本周'
      ? today.startOf('week')
      : period === '本月'
        ? today.startOf('month')
        : today.startOf('year');
  return [start, today.endOf('day')];
}
const metrics = [
  {
    label: '入园人数',
    value: '9,231',
    unit: '人',
    delta: '1,674 ↓',
    icon: <UserOutlined />,
    tone: 'primary',
  },
  {
    label: '设备数',
    value: '8,139',
    unit: '个',
    delta: '12 ↓',
    icon: <Grid2x2 width={16} height={16} />,
    tone: 'info',
  },
  {
    label: '告警数',
    value: '124',
    unit: '个',
    delta: '16 ↓',
    icon: <Bell width={16} height={16} />,
    tone: 'error',
  },
  {
    label: '工单数',
    value: '108',
    unit: '个',
    delta: '213 ↑',
    icon: <FileText width={16} height={16} />,
    tone: 'warning',
  },
  {
    label: '车位利用率',
    value: '78.4%',
    unit: '',
    delta: '9.2% ↓',
    icon: <CarOutlined />,
    tone: 'violet',
  },
  {
    label: '减排量',
    value: '58.9',
    unit: '吨',
    delta: '8.2 ↑',
    icon: <CloudOutlined />,
    tone: 'success',
  },
] as const;
const chartLabels = ['09–08', '09–09', '09–10', '09–11', '09–12', '09–13', '09–14'];
const energySeries: Record<
  Energy,
  { value: string; unit: string; points: string; description: string }
> = {
  用电量: {
    value: '560.4',
    unit: 'kWh',
    points: '22,158 92,112 162,172 232,86 302,86 372,24 442,68 512,42 582,156 652,156 722,86',
    description: '本周用电量',
  },
  用水量: {
    value: '16.21',
    unit: 'm³',
    points: '22,132 92,124 162,140 232,98 302,116 372,72 442,88 512,64 582,118 652,126 722,96',
    description: '本周用水量',
  },
  用气量: {
    value: '2,120',
    unit: 'Nm³',
    points: '22,144 92,118 162,135 232,105 302,82 372,64 442,98 512,80 582,125 652,110 722,90',
    description: '本周用气量',
  },
  用热量: {
    value: '4,209',
    unit: 'GJ',
    points: '22,150 92,126 162,112 232,76 302,102 372,54 442,70 512,94 582,130 652,120 722,78',
    description: '本周用热量',
  },
};

const sidebarItems: NonNullable<MenuProps['items']> = [
  { key: '工作台', icon: <House width={16} height={16} />, label: '工作台' },
  {
    key: '数据统计',
    icon: <AreaChartOutlined />,
    label: '数据统计',
    children: [
      { key: '园区概览', label: '园区概览' },
      { key: '设备统计', label: '设备统计' },
      { key: '工单统计', label: '工单统计' },
      { key: '出入统计', label: '出入统计' },
    ],
  },
  { key: '设备管理', icon: <Grid2x2 width={16} height={16} />, label: '设备管理' },
  { key: '告警联动', icon: <TriangleAlert width={16} height={16} />, label: '告警联动' },
  { key: '工单管理', icon: <FileText width={16} height={16} />, label: '工单管理' },
  { key: '出入管理', icon: <ArrowLeft width={16} height={16} />, label: '出入管理' },
  { key: '停车管理', icon: <CarOutlined />, label: '停车管理' },
  { key: '公共管理', icon: <House width={16} height={16} />, label: '公共管理' },
  { key: '能耗管理', icon: <LineChartOutlined />, label: '能耗管理' },
  { key: '系统设置', icon: <Settings width={16} height={16} />, label: '系统设置' },
];

function LineChart({
  first,
  second,
  labels = chartLabels,
  activeLabel,
}: {
  first: string;
  second?: string;
  labels?: string[];
  activeLabel?: string;
}) {
  return (
    <div className={styles.chartPlot}>
      <div className={styles.yTicks}>
        <span>100</span>
        <span>80</span>
        <span>60</span>
        <span>40</span>
        <span>20</span>
        <span>0</span>
      </div>
      <div className={styles.plotArea}>
        <svg viewBox="0 0 744 190" preserveAspectRatio="none" role="img" aria-label="一周趋势图">
          {[18, 54, 90, 126, 162].map((y) => (
            <line key={y} x1="22" x2="722" y1={y} y2={y} className={styles.gridLine} />
          ))}
          {[22, 138, 254, 370, 486, 602, 722].map((x) => (
            <line key={x} x1={x} x2={x} y1="18" y2="180" className={styles.gridLine} />
          ))}
          <polyline points={first} className={styles.firstLine} />
          {second && <polyline points={second} className={styles.secondLine} />}
          <circle cx="254" cy="116" r="5" className={styles.point} />
        </svg>
        {activeLabel && (
          <div className={styles.chartTooltip}>
            <small>2022-03-30</small>
            <span>{activeLabel} 46 个</span>
            <span>实际维修 38 个</span>
          </div>
        )}
        <div className={styles.xTicks}>
          {labels.map((label) => (
            <span key={label}>{label}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

function DashboardCard({
  title,
  children,
  className = '',
  extra,
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
  extra?: React.ReactNode;
}) {
  return (
    <section className={`${styles.panel} ${className}`}>
      <div className={styles.panelHead}>
        <h2>{title}</h2>
        {extra}
      </div>
      {children}
    </section>
  );
}

export default function WorkbenchClonePage() {
  const [showAlerts, setShowAlerts] = useState(
    () => new URLSearchParams(window.location.search).get('panel') === 'alerts',
  );
  const [period, setPeriod] = useState<Period | null>('本周');
  const [dateRange, setDateRange] = useState<[Dayjs, Dayjs] | null>(() => getPresetRange('本周'));
  const [energy, setEnergy] = useState<Energy>('用电量');
  const [maintenance, setMaintenance] = useState('设备维修');
  const [selected, setSelected] = useState('园区概览');
  const [openKeys, setOpenKeys] = useState<string[]>(['数据统计']);
  const [notificationApi, notificationHolder] = notification.useNotification();
  useEffect(() => {
    const syncPanel = () => {
      setShowAlerts(new URLSearchParams(window.location.search).get('panel') === 'alerts');
    };
    window.addEventListener('popstate', syncPanel);
    return () => window.removeEventListener('popstate', syncPanel);
  }, []);

  function navigatePanel(alerts: boolean) {
    if (alerts === showAlerts) return;
    const url = new URL(window.location.href);
    if (alerts) url.searchParams.set('panel', 'alerts');
    else url.searchParams.delete('panel');
    window.history.pushState(null, '', url);
    setShowAlerts(alerts);
    setSelected('园区概览');
    window.scrollTo(0, 0);
  }

  const energyData = energySeries[energy];
  const showDetail = (name: string) =>
    notificationApi.info({
      key: 'workbench-detail',
      title: name,
      description: '设计示例中展示明细入口；接入业务后应保留当前时间范围与筛选条件。',
      placement: 'topRight',
      icon: <Info width={20} height={20} style={{ color: 'var(--color-info)' }} />,
      closeIcon: <X width={16} height={16} />,
    });
  const dateFilters = (
    <div className={styles.filters}>
      <DatePicker.RangePicker
        aria-label="统计日期范围"
        className={styles.rangePicker ?? ''}
        format="YYYY-MM-DD"
        placeholder={['开始日期', '结束日期']}
        value={dateRange}
        disabledDate={(date) => date.isAfter(dayjs(), 'day')}
        onChange={(dates) => {
          setDateRange(dates?.[0] && dates[1] ? [dates[0], dates[1]] : null);
          setPeriod(null);
        }}
        allowClear
      />
      <fieldset className={styles.periodGroup} aria-label="快捷时间范围">
        {(['本周', '本月', '全年'] as const).map((item) => (
          <button
            key={item}
            className={period === item ? styles.picked : ''}
            aria-pressed={period === item}
            onClick={() => {
              setPeriod(item);
              setDateRange(getPresetRange(item));
            }}
          >
            {item}
          </button>
        ))}
      </fieldset>
    </div>
  );

  return (
    <ConfigProvider
      locale={zhCN}
      theme={{
        token: {
          colorPrimary: designColors['--color-primary']!,
          colorInfo: designColors['--color-info']!,
          colorBorder: designColors['--color-border']!,
          colorBgContainer: designColors['--color-bg-container']!,
          colorBgElevated: designColors['--color-bg-elevated']!,
          colorText: designColors['--color-text']!,
          borderRadius: 6,
          fontFamily: 'var(--font-family)',
        },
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
      {notificationHolder}
      <div className={showAlerts ? `${styles.canvas} ${styles.alertCanvas}` : styles.canvas}>
        <aside className={styles.sidebar} aria-label="智慧园区产品导航">
          <div className={styles.logo}>
            Next <span>Design System</span>
          </div>
          <nav aria-label="智慧园区主导航">
            <Menu
              mode="inline"
              inlineIndent={16}
              items={sidebarItems}
              selectedKeys={[showAlerts ? '告警联动' : selected]}
              openKeys={openKeys}
              onOpenChange={setOpenKeys}
              onSelect={({ key }) => {
                if (key === '告警联动' || key === '园区概览') navigatePanel(key === '告警联动');
                if (key !== '告警联动') setSelected(key);
                if (key !== '园区概览' && key !== '工作台' && key !== '告警联动') showDetail(key);
              }}
            />
          </nav>
        </aside>

        <div className={styles.rightSide}>
          <header className={styles.topbar}>
            <div className={styles.topSpacer} />
            <button aria-label="查看通知" onClick={() => showDetail('通知')}>
              <Bell width={16} height={16} />
            </button>
            <button onClick={() => showDetail('账号菜单')}>
              <span className={styles.avatar}>陈</span>
              <span>陈伯言</span>
              <ChevronDown width={16} height={16} />
            </button>
          </header>
          {showAlerts ? (
            <Suspense fallback={<main className={styles.alertLoading}>正在加载告警处置示例…</main>}>
              <AlertWorkbenchPage
                dateRange={dateRange}
                dateFilters={dateFilters}
                onBack={() => navigatePanel(false)}
              />
            </Suspense>
          ) : (
            <main className={styles.main}>
              <div className={styles.pageTitle}>
                <h1>园区概览</h1>
                <Breadcrumb
                  className={styles.breadcrumb!}
                  separator="/"
                  items={[{ title: '首页' }, { title: '数据统计' }, { title: '园区概览' }]}
                />
                {dateFilters}
              </div>

              <div className={styles.metrics}>
                {metrics.map((metric) => (
                  <button
                    className={styles.metric}
                    key={metric.label}
                    onClick={() =>
                      metric.label === '告警数' ? navigatePanel(true) : showDetail(metric.label)
                    }
                  >
                    <div className={styles.metricLabel}>
                      <span className={styles[metric.tone]}>{metric.icon}</span>
                      {metric.label}
                    </div>
                    <div className={styles.metricNumber}>
                      {metric.value}
                      <small>{metric.unit}</small>
                    </div>
                    <div className={styles.comparison}>
                      较上周{' '}
                      <strong
                        className={metric.delta.includes('↑') ? styles.badDelta : styles.goodDelta}
                      >
                        {metric.delta}
                      </strong>
                    </div>
                  </button>
                ))}
              </div>

              <div className={styles.middleRow}>
                <DashboardCard
                  title="设备维修情况"
                  className={styles.maintenancePanel ?? ''}
                  extra={
                    <div className={styles.panelTools}>
                      <span className={styles.legendBlue}>报修设备</span>
                      <span className={styles.legendCyan}>实际维修</span>
                      <div className={styles.segment}>
                        {['设备维修', '设备保养'].map((item) => (
                          <button
                            key={item}
                            onClick={() => setMaintenance(item)}
                            className={maintenance === item ? styles.picked : ''}
                          >
                            {item}
                          </button>
                        ))}
                      </div>
                    </div>
                  }
                >
                  <LineChart
                    first={
                      maintenance === '设备维修'
                        ? '22,132 138,158 254,116 370,80 486,68 602,116 722,116'
                        : '22,144 138,120 254,136 370,72 486,82 602,104 722,68'
                    }
                    second="22,108 138,142 254,104 370,108 486,78 602,96 722,66"
                    activeLabel="报修设备"
                  />
                </DashboardCard>
                <DashboardCard title="告警事项占比" className={styles.alertPanel ?? ''}>
                  <div className={styles.donutWrap}>
                    <button
                      className={styles.donut}
                      aria-label="查看全部 124 条告警"
                      onClick={() => showDetail('告警事项')}
                    >
                      <span>
                        <strong>124</strong>
                        <small>累计告警数</small>
                      </span>
                    </button>
                    <div className={styles.donutLegend}>
                      {[
                        ['设备故障', '60%', 'primary'],
                        ['火灾告警', '26%', 'info'],
                        ['人员事故', '10%', 'violet'],
                        ['非法入侵', '4%', 'error'],
                      ].map(([label, value, color]) => (
                        <button key={label ?? ''} onClick={() => showDetail(label ?? '')}>
                          <i className={styles[color ?? 'primary']} />
                          {label}
                          <strong>{value}</strong>
                        </button>
                      ))}
                    </div>
                  </div>
                </DashboardCard>
              </div>

              <div className={styles.lowerRow}>
                <DashboardCard
                  title="工单完成情况"
                  extra={
                    <div className={styles.barLegend}>
                      <span className={styles.legendCyan}>已完成</span>
                      <span className={styles.legendGray}>未完成</span>
                    </div>
                  }
                >
                  <div className={styles.horizontalBars}>
                    {[
                      ['巡检工单', 80, 98],
                      ['维修工单', 58, 72],
                      ['告警工单', 45, 54],
                      ['保洁工单', 34, 42],
                      ['放行工单', 12, 30],
                    ].map(([label, fill, total]) => (
                      <button key={label} onClick={() => showDetail(String(label))}>
                        <span>{label}</span>
                        <span className={styles.barTrack}>
                          <i style={{ width: `${total}%` }} />
                          <b style={{ width: `${fill}%` }} />
                        </span>
                      </button>
                    ))}
                  </div>
                </DashboardCard>
                <DashboardCard
                  title="租户评价统计"
                  extra={
                    <div className={styles.radarLegend}>
                      <span className={styles.legendCyan}>维修工单</span>
                      <span className={styles.legendBlue}>保洁工单</span>
                      <span className={styles.legendViolet}>放行工单</span>
                    </div>
                  }
                >
                  <svg
                    className={styles.radar}
                    viewBox="0 0 300 205"
                    role="img"
                    aria-label="租户评价雷达图"
                  >
                    <g transform="translate(150 103)">
                      {[28, 50, 72, 94].map((size) => (
                        <polygon
                          key={size}
                          points={`0,-${size} ${size},-15 ${size * 0.65},${size * 0.8} -${size * 0.65},${size * 0.8} -${size},-15`}
                          className={styles.radarGrid}
                        />
                      ))}
                      <polygon
                        points="0,-70 62,-16 44,54 -45,50 -66,-16"
                        className={styles.radarCyan}
                      />
                      <polygon
                        points="0,-42 83,-10 27,45 -41,38 -44,-17"
                        className={styles.radarBlue}
                      />
                      <polygon
                        points="0,-52 58,-18 62,66 -29,38 -51,-14"
                        className={styles.radarViolet}
                      />
                    </g>
                    <text x="150" y="9" textAnchor="middle">
                      派工速度
                    </text>
                    <text x="292" y="104" textAnchor="end">
                      接单速度
                    </text>
                    <text x="250" y="195" textAnchor="middle">
                      处理速度
                    </text>
                    <text x="55" y="195" textAnchor="middle">
                      处理质量
                    </text>
                    <text x="9" y="104">
                      服务态度
                    </text>
                  </svg>
                </DashboardCard>
                <DashboardCard
                  title="出入口人流统计"
                  extra={
                    <div className={styles.barLegend}>
                      <span className={styles.legendCyan}>入园人数</span>
                      <span className={styles.legendGray}>出园人数</span>
                    </div>
                  }
                >
                  <div className={styles.verticalBars}>
                    {[
                      ['东南门', 86, 60],
                      ['西北门', 67, 45],
                      ['西南门', 49, 59],
                      ['东门', 34, 38],
                      ['东门', 27, 22],
                    ].map(([label, inbound, outbound], index) => (
                      <button key={`${label}-${index}`} onClick={() => showDetail(`${label}人流`)}>
                        <span className={styles.columnSet}>
                          <i style={{ height: `${inbound}%` }} />
                          <b style={{ height: `${outbound}%` }} />
                        </span>
                        <small>{label}</small>
                      </button>
                    ))}
                  </div>
                </DashboardCard>
              </div>

              <DashboardCard
                title="能耗监测"
                className={styles.energyPanel ?? ''}
                extra={
                  <div className={styles.segment}>
                    {(['用电量', '用水量', '用气量', '用热量'] as const).map((item) => (
                      <button
                        key={item}
                        onClick={() => setEnergy(item)}
                        className={energy === item ? styles.picked : ''}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                }
              >
                <div className={styles.energyBody}>
                  <div className={styles.energyChart}>
                    <span className={styles.unitLabel}>{energyData.unit}</span>
                    <LineChart first={energyData.points} />
                  </div>
                  <div className={styles.energyStats}>
                    <div className={styles.carbon}>
                      <CloudOutlined />
                      <div>
                        <strong>
                          420 <small>tkg CO₂/m²</small>
                        </strong>
                        <span>碳排放强度</span>
                      </div>
                    </div>
                    <div className={styles.energyMini}>
                      {[
                        ['560.4 kWh', '用电量', <ToolOutlined key="power" />],
                        ['16.21 m³', '用水量', <CloudOutlined key="water" />],
                        ['2120 Nm³/h', '用气量', <LineChartOutlined key="gas" />],
                        ['4209 GJ', '用热量', <TriangleAlert key="heat" width={16} height={16} />],
                      ].map(([value, label, icon]) => (
                        <button key={String(label)} onClick={() => setEnergy(label as Energy)}>
                          <span>{icon}</span>
                          <div>
                            <strong>{value}</strong>
                            <small>{label}</small>
                          </div>
                        </button>
                      ))}
                    </div>
                    <p>
                      当前：{energyData.description} {energyData.value} {energyData.unit}
                    </p>
                  </div>
                </div>
              </DashboardCard>
            </main>
          )}
        </div>
      </div>
    </ConfigProvider>
  );
}
