import { useRef, useState } from 'react';
import type { ReactNode } from 'react';
import {
  Badge,
  Button,
  Calendar,
  Card,
  Carousel,
  Collapse,
  ConfigProvider,
  Descriptions,
  Empty,
  Image,
  Input,
  List,
  Popover,
  QRCode,
  Segmented,
  Statistic,
  Table,
  Tag,
  Timeline,
  Tooltip,
  Tour,
  Tree,
} from 'antd';
import type { TableColumnsType } from 'antd';
import zhCN from 'antd/locale/zh_CN';
import calendarZhCN from 'antd/es/calendar/locale/zh_CN';
import { InfoCircleOutlined, PlusOutlined } from '@ant-design/icons';
import { dataDisplayPages } from './content';
import shared from './DividerPage.module.css';
import styles from './DataDisplayPage.module.css';

const calendarLocale = {
  ...calendarZhCN,
  lang: {
    ...calendarZhCN.lang,
    shortMonths: [
      '一月',
      '二月',
      '三月',
      '四月',
      '五月',
      '六月',
      '七月',
      '八月',
      '九月',
      '十月',
      '十一月',
      '十二月',
    ],
    shortWeekDays: ['日', '一', '二', '三', '四', '五', '六'],
  },
};

type Spec = {
  use: string;
  cases: [string, string, string];
  behavior: string;
  variants: [string, string];
  token: [string, string, string][];
  api: string;
  code: string;
};
const common = (api: string, code: string): Pick<Spec, 'api' | 'code'> => ({ api, code });
const specs: Record<string, Spec> = {
  badge: {
    use: '在导航与对象旁补充数量或状态，避免让徽标独自承载关键结论。',
    cases: ['未读消息', '任务数量', '运行状态'],
    behavior: '切换数量，观察数字和圆点的反馈。',
    variants: ['数字与圆点', '超出上限与状态色'],
    token: [
      ['--color-error', '提醒色', 'colorError'],
      ['--color-success', '成功色', 'colorSuccess'],
    ],
    ...common(
      'count、dot、status、overflowCount',
      '<Badge count={5}><Button>消息</Button></Badge>',
    ),
  },
  calendar: {
    use: '按月查看排期、巡检与事件，并在日期格中提示业务内容。',
    cases: ['巡检计划', '预约日程', '历史记录'],
    behavior: '切换月份并选择日期。',
    variants: ['月视图', '迷你日历'],
    token: [
      ['--color-primary', '选中日期', 'colorPrimary'],
      ['--color-bg-container', '日期背景', 'colorBgContainer'],
    ],
    ...common(
      'fullscreen、onSelect、cellRender',
      '<Calendar fullscreen={false} onSelect={(date) => console.log(date.format())} />',
    ),
  },
  card: {
    use: '把一组相关信息与操作组织在有边界的容器中。',
    cases: ['设备摘要', '业务概览', '操作入口'],
    behavior: '查看标题、内容与操作的层级。',
    variants: ['基础卡片', '可操作卡片'],
    token: [
      ['--color-bg-container', '卡片背景', 'colorBgContainer'],
      ['--color-border-secondary', '卡片边框', 'colorBorderSecondary'],
    ],
    ...common(
      'title、extra、actions',
      '<Card title="设备概览" extra={<a>查看</a>}>在线设备 24 台</Card>',
    ),
  },
  carousel: {
    use: '在有限空间轮播同级展示内容，内容可逐项浏览。',
    cases: ['公告轮播', '重点活动', '功能介绍'],
    behavior: '使用左右箭头切换内容。',
    variants: ['基础轮播', '带指示点'],
    token: [
      ['--color-primary', '指示点强调', 'colorPrimary'],
      ['--color-bg-container', '容器背景', 'colorBgContainer'],
    ],
    ...common(
      'arrows、dots、autoplay',
      '<Carousel arrows dots><div>公告一</div><div>公告二</div></Carousel>',
    ),
  },
  collapse: {
    use: '将较长的辅助内容按主题折叠，让用户按需展开。',
    cases: ['常见问题', '配置分组', '详情补充'],
    behavior: '点击标题展开或收起内容。',
    variants: ['单项展开', '多个面板'],
    token: [
      ['--color-border-secondary', '分隔边框', 'colorBorderSecondary'],
      ['--color-bg-container', '面板背景', 'colorBgContainer'],
    ],
    ...common(
      'items、defaultActiveKey、accordion',
      '<Collapse items={[{ key: "1", label: "设备信息", children: "详情" }]} />',
    ),
  },
  descriptions: {
    use: '用标签和值成对呈现只读详情，适合结构化业务信息。',
    cases: ['设备详情', '订单摘要', '账户信息'],
    behavior: '查看字段和值的对应关系。',
    variants: ['无边框', '带边框'],
    token: [
      ['--color-text-secondary', '字段标签', 'colorTextSecondary'],
      ['--color-border-secondary', '分隔线', 'colorBorderSecondary'],
    ],
    ...common(
      'items、column、bordered',
      '<Descriptions items={[{ key: "1", label: "设备编号", children: "GW-001" }]} />',
    ),
  },
  empty: {
    use: '在没有数据或结果时解释原因，并给出可执行的下一步。',
    cases: ['无设备', '无搜索结果', '筛选为空'],
    behavior: '查看空状态说明与操作入口。',
    variants: ['基础空态', '简洁空态'],
    token: [
      ['--color-text-secondary', '说明文字', 'colorTextSecondary'],
      ['--color-primary', '操作色', 'colorPrimary'],
    ],
    ...common(
      'description、image',
      '<Empty description="暂无设备"><Button>添加设备</Button></Empty>',
    ),
  },
  image: {
    use: '展示设备照片或记录截图，按需提供预览和放大。',
    cases: ['设备照片', '证明材料', '内容预览'],
    behavior: '点击缩略图打开图片预览。',
    variants: ['单张图片', '预览组'],
    token: [
      ['--color-bg-mask', '预览遮罩', 'colorBgMask'],
      ['--radius-lg', '图片圆角', 'borderRadiusLG'],
    ],
    ...common('src、alt、preview', '<Image src="/device.jpg" alt="设备照片" width={160} />'),
  },
  list: {
    use: '按相同结构重复展示记录，支持状态、摘要与操作。',
    cases: ['通知列表', '设备列表', '任务列表'],
    behavior: '浏览多条记录并识别状态。',
    variants: ['基础列表', '带操作列表'],
    token: [
      ['--color-border-secondary', '行分隔线', 'colorBorderSecondary'],
      ['--color-text-secondary', '摘要文字', 'colorTextSecondary'],
    ],
    ...common(
      'dataSource、renderItem、pagination',
      '<List dataSource={items} renderItem={(item) => <List.Item>{item}</List.Item>} />',
    ),
  },
  popover: {
    use: '在触发元素附近展示补充信息或少量操作。',
    cases: ['负责人详情', '字段说明', '轻量操作'],
    behavior: '点击姓名查看业务对象详情。',
    variants: ['点击触发', '悬停触发'],
    token: [
      ['--color-bg-elevated', '浮层背景', 'colorBgElevated'],
      ['--shadow-hover', '浮层阴影', 'boxShadowSecondary'],
    ],
    ...common(
      'content、title、trigger',
      '<Popover title="负责人" content="刘工 · 运维组"><Button>查看</Button></Popover>',
    ),
  },
  qrcode: {
    use: '把设备链接或文档地址编码为可扫描信息。',
    cases: ['设备分享', '移动端入口', '资产标签'],
    behavior: '修改内容并查看二维码更新。',
    variants: ['基础二维码', '异常状态'],
    token: [
      ['--color-text', '码点颜色', 'colorText'],
      ['--color-bg-container', '码背景', 'colorBgContainer'],
    ],
    ...common('value、size、status', '<QRCode value="https://example.com/device/001" />'),
  },
  segmented: {
    use: '在互斥的同级视图间快速切换，并保持当前选择可见。',
    cases: ['视图切换', '时间范围', '内容分类'],
    behavior: '切换列表和卡片视图。',
    variants: ['标准尺寸', '禁用选项'],
    token: [
      ['--color-primary', '选中强调', 'colorPrimary'],
      ['--color-fill-tertiary', '容器填充', 'colorFillTertiary'],
    ],
    ...common(
      'options、value、onChange',
      '<Segmented options={["列表", "卡片"]} onChange={setView} />',
    ),
  },
  statistic: {
    use: '突出数字、单位和趋势，帮助用户快速判断关键指标。',
    cases: ['在线设备', '故障数量', '本月能耗'],
    behavior: '查看数值与单位的层级。',
    variants: ['单项指标', '带精度指标'],
    token: [
      ['--color-text', '数值文本', 'colorText'],
      ['--color-text-secondary', '指标标题', 'colorTextSecondary'],
    ],
    ...common(
      'title、value、precision、suffix',
      '<Statistic title="在线设备" value={128} suffix="台" />',
    ),
  },
  table: {
    use: '对齐展示多字段记录，支持排序、筛选与分页。',
    cases: ['设备台账', '订单记录', '告警明细'],
    behavior: '点击列标题排序并翻页。',
    variants: ['基础表格', '排序与分页'],
    token: [
      ['--color-bg-container', '表格背景', 'colorBgContainer'],
      ['--color-border-secondary', '行列分隔', 'colorSplit'],
    ],
    ...common(
      'columns、dataSource、rowKey、pagination',
      '<Table rowKey="id" columns={columns} dataSource={rows} pagination={{ pageSize: 5 }} />',
    ),
  },
  tag: {
    use: '标记对象分类和状态，用简短文字说明含义。',
    cases: ['设备状态', '业务类型', '筛选条件'],
    behavior: '点击关闭按钮移除可关闭标签。',
    variants: ['语义状态', '可关闭标签'],
    token: [
      ['--color-success', '成功标签', 'colorSuccess'],
      ['--color-warning', '警告标签', 'colorWarning'],
    ],
    ...common('color、closable、onClose', '<Tag color="success">在线</Tag>'),
  },
  timeline: {
    use: '按时间先后记录动作、事件与状态变化。',
    cases: ['操作日志', '维修过程', '订单流转'],
    behavior: '阅读事件顺序和对应时间。',
    variants: ['默认方向', '待处理节点'],
    token: [
      ['--color-primary', '节点强调', 'colorPrimary'],
      ['--color-border-secondary', '连接线', 'colorBorderSecondary'],
    ],
    ...common(
      'items、pending',
      '<Timeline items={[{ children: "创建工单" }, { children: "开始处理" }]} />',
    ),
  },
  tooltip: {
    use: '在鼠标悬停或键盘聚焦时补充简短说明。',
    cases: ['图标释义', '截断文本', '操作说明'],
    behavior: '悬停或聚焦信息图标。',
    variants: ['默认位置', '顶部与底部'],
    token: [
      ['--color-bg-spotlight', '提示背景', 'colorBgSpotlight'],
      ['--color-icon-inverse', '提示文字', 'colorTextLightSolid'],
    ],
    ...common(
      'title、placement',
      '<Tooltip title="查看设备说明"><Button icon={<InfoCircleOutlined />} /></Tooltip>',
    ),
  },
  tour: {
    use: '分步骤介绍关键界面区域，帮助新用户熟悉操作。',
    cases: ['首次使用', '新功能介绍', '复杂流程指引'],
    behavior: '点击按钮开启引导并浏览步骤。',
    variants: ['单步说明', '多步引导'],
    token: [
      ['--color-bg-elevated', '引导卡背景', 'colorBgElevated'],
      ['--color-primary', '主操作', 'colorPrimary'],
    ],
    ...common(
      'open、steps、onClose',
      '<Tour open={open} onClose={() => setOpen(false)} steps={[{ title: "开始", target: () => buttonRef.current! }]} />',
    ),
  },
  tree: {
    use: '直接展开浏览层级数据，适合组织、区域或设备目录。',
    cases: ['组织架构', '设备目录', '权限资源'],
    behavior: '展开节点并选择一台设备。',
    variants: ['基础树', '可勾选树'],
    token: [
      ['--color-fill-tertiary', '悬停背景', 'controlItemBgHover'],
      ['--color-primary-bg', '选中背景', 'controlItemBgActive'],
    ],
    ...common(
      'treeData、checkable、onSelect',
      '<Tree treeData={nodes} defaultExpandAll onSelect={(keys) => console.log(keys)} />',
    ),
  },
  charts: {
    use: '将连续趋势和类别对比转化为图形，并提供可读的数值标签。',
    cases: ['能耗趋势', '告警变化', '设备分布'],
    behavior: '查看不同数据集的趋势示例。',
    variants: ['趋势图', '对照趋势'],
    token: [
      ['--color-primary', '主数据线', 'colorPrimary'],
      ['--color-border-secondary', '辅助网格', 'colorSplit'],
    ],
    ...common(
      'data、xField、yField',
      '// 接入 @ant-design/charts 后使用 Line\n// import { Line } from "@ant-design/charts";\n<Line data={data} xField="date" yField="value" />',
    ),
  },
  'statistic-card': {
    use: '把关键指标、单位和趋势组合成可扫描的信息卡片。',
    cases: ['设备在线率', '告警总量', '能耗概览'],
    behavior: '切换指标查看当前数值。',
    variants: ['单项指标卡', '同级指标卡'],
    token: [
      ['--color-bg-container', '卡片背景', 'colorBgContainer'],
      ['--color-primary', '强调数值', 'colorPrimary'],
    ],
    ...common(
      'title、value、suffix',
      '<Card><Statistic title="在线设备" value={128} suffix="台" /></Card>',
    ),
  },
};

const picture = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 200"><rect width="320" height="200" fill="#e9f2ff"/><rect x="62" y="42" width="196" height="120" rx="10" fill="#c0d7f5"/><rect x="88" y="56" width="144" height="94" rx="4" fill="#fff"/><path d="M160 56v94" stroke="#9dbfe9" stroke-width="8"/><circle cx="118" cy="86" r="9" fill="#3280e9"/><path d="M92 140l31-30 25 20 29-36 46 46" fill="none" stroke="#3280e9" stroke-width="8"/></svg>')}`;
const rows = [
  { id: '1', name: '冷库网关 A-01', status: '在线' },
  { id: '2', name: '冷柜网关 B-02', status: '离线' },
  { id: '3', name: '机组网关 C-01', status: '在线' },
];
const columns: TableColumnsType<(typeof rows)[number]> = [
  { title: '设备名称', dataIndex: 'name', sorter: (a, b) => a.name.localeCompare(b.name) },
  {
    title: '状态',
    dataIndex: 'status',
    render: (value: string) => <Tag color={value === '在线' ? 'success' : 'error'}>{value}</Tag>,
  },
];

export default function DataDisplayPage({ id }: { id: string }) {
  const spec = specs[id];
  const page = dataDisplayPages.find((entry) => entry.id === id);
  const [count, setCount] = useState(5);
  const [value, setValue] = useState('https://example.com/device/A-01');
  const [view, setView] = useState<string>('列表');
  const [open, setOpen] = useState(false);
  const [metric, setMetric] = useState('在线设备');
  const [chartRange, setChartRange] = useState('近六个月');
  const tourTarget = useRef<HTMLButtonElement>(null);
  if (!spec || !page) return null;

  function render(variant = false): ReactNode {
    switch (id) {
      case 'badge':
        return (
          <div className={styles.row}>
            <Badge count={variant ? 99 : count} overflowCount={variant ? 9 : 99}>
              <Button onClick={() => setCount((n) => n + 1)}>消息</Button>
            </Badge>
            <Badge status="success" text="设备在线" />
            {!variant && <Button onClick={() => setCount(0)}>清零</Button>}
          </div>
        );
      case 'calendar':
        return (
          <div className={styles.calendar}>
            <Calendar fullscreen={false} locale={calendarLocale} />
          </div>
        );
      case 'card':
        return (
          <Card title="冷库网关 A-01" extra={<a href="#development">查看详情</a>}>
            <p>运行状态：在线</p>
            <p>所属项目：上海冷库</p>
          </Card>
        );
      case 'carousel':
        return (
          <Carousel arrows dots className={styles.carousel}>
            {['设备运行概况', '本周巡检计划', '近期告警摘要'].map((title) => (
              <div key={title}>
                <div className={styles.slide}>{title}</div>
              </div>
            ))}
          </Carousel>
        );
      case 'collapse':
        return (
          <Collapse
            accordion={!variant}
            items={[
              { key: '1', label: '设备基本信息', children: '网关编号 GW-001 · 所属项目 上海冷库' },
              { key: '2', label: '运行记录', children: '最近一次上报：今天 09:30' },
            ]}
          />
        );
      case 'descriptions':
        return (
          <Descriptions
            bordered={variant}
            column={variant ? 1 : 2}
            items={[
              { key: '1', label: '设备编号', children: 'GW-001' },
              { key: '2', label: '所属项目', children: '上海冷库' },
              { key: '3', label: '状态', children: <Tag color="success">在线</Tag> },
            ]}
          />
        );
      case 'empty':
        return (
          <Empty
            image={variant ? Empty.PRESENTED_IMAGE_SIMPLE : Empty.PRESENTED_IMAGE_DEFAULT}
            description={variant ? '没有匹配结果' : '暂无设备'}
          >
            {!variant && (
              <Button type="primary" icon={<PlusOutlined />}>
                添加设备
              </Button>
            )}
          </Empty>
        );
      case 'image':
        return <Image width={variant ? 120 : 200} src={picture} alt="冷库设备示意图" />;
      case 'list':
        return (
          <List
            size={variant ? 'small' : 'default'}
            dataSource={rows}
            renderItem={(item) => (
              <List.Item
                actions={
                  variant
                    ? [
                        <a key="view" href="#development">
                          查看
                        </a>,
                      ]
                    : []
                }
              >
                <List.Item.Meta title={item.name} description={`设备状态：${item.status}`} />
              </List.Item>
            )}
          />
        );
      case 'popover':
        return (
          <Popover
            title="负责人"
            content={
              <div>
                刘工 · 运维组
                <br />
                负责设备巡检与告警处理
              </div>
            }
            trigger={variant ? 'hover' : 'click'}
          >
            <Button>查看负责人</Button>
          </Popover>
        );
      case 'qrcode':
        return (
          <div className={styles.row}>
            <QRCode value={value || ' '} status={variant ? 'expired' : 'active'} size={148} />
            {!variant && (
              <Input
                aria-label="二维码内容"
                value={value}
                onChange={(event) => setValue(event.target.value)}
                className={styles.input ?? ''}
              />
            )}
          </div>
        );
      case 'segmented':
        return (
          <div className={styles.stack}>
            <Segmented options={['列表', '卡片']} value={view} onChange={setView} />
            <span>当前视图：{view}</span>
          </div>
        );
      case 'statistic':
        return (
          <div className={styles.statistic}>
            <Statistic
              title={variant ? '本月能耗' : '在线设备'}
              value={variant ? 12875.6 : 128}
              precision={variant ? 1 : 0}
              suffix={variant ? 'kWh' : '台'}
            />
          </div>
        );
      case 'table':
        return (
          <Table
            rowKey="id"
            size="small"
            columns={columns}
            dataSource={rows}
            pagination={variant ? false : { pageSize: 2 }}
          />
        );
      case 'tag':
        return (
          <div className={styles.row}>
            <Tag color="success">在线</Tag>
            <Tag color="warning">待处理</Tag>
            <Tag color="error">故障</Tag>
            <Tag closable>自定义标签</Tag>
          </div>
        );
      case 'timeline':
        return (
          <Timeline
            items={[
              { children: '09:00 创建工单' },
              { children: '09:30 工程师接单' },
              { children: '10:20 完成巡检', color: variant ? 'gray' : 'green' },
            ]}
          />
        );
      case 'tooltip':
        return (
          <div className={styles.row}>
            <Tooltip title="设备最近一次上报时间" placement={variant ? 'bottom' : 'top'}>
              <Button icon={<InfoCircleOutlined />}>悬停或聚焦查看说明</Button>
            </Tooltip>
          </div>
        );
      case 'tour':
        return (
          <>
            <Button ref={tourTarget} onClick={() => setOpen(true)}>
              开始功能引导
            </Button>
            {!variant && (
              <Tour
                open={open}
                onClose={() => setOpen(false)}
                steps={[
                  {
                    title: '查看设备',
                    description: '从这里进入设备详情。',
                    target: () => tourTarget.current!,
                  },
                  {
                    title: '继续操作',
                    description: '按业务需要完成后续操作。',
                    target: () => tourTarget.current!,
                  },
                ]}
              />
            )}
          </>
        );
      case 'tree':
        return (
          <Tree
            defaultExpandAll
            checkable={variant}
            treeData={[
              {
                title: '华东区域',
                key: 'east',
                children: [
                  {
                    title: '上海项目',
                    key: 'shanghai',
                    children: [{ title: '冷库网关 A-01', key: 'a01' }],
                  },
                ],
              },
              { title: '华南区域', key: 'south' },
            ]}
          />
        );
      case 'charts':
        return (
          <div className={styles.chart}>
            <Segmented
              options={['近六个月', '近六周']}
              value={chartRange}
              onChange={setChartRange}
            />
            <svg viewBox="0 0 420 180" role="img" aria-label="设备在线率趋势图">
              <path d="M20 20v130h380" fill="none" stroke="var(--color-border-secondary)" />
              <polyline
                points={
                  variant || chartRange === '近六周'
                    ? '20,120 95,110 170,135 245,100 320,120 395,105'
                    : '20,120 95,105 170,112 245,75 320,63 395,38'
                }
                fill="none"
                stroke="var(--color-primary)"
                strokeWidth="3"
              />
            </svg>
            <span>{chartRange}在线率趋势</span>
          </div>
        );
      case 'statistic-card':
        return (
          <div className={styles.row}>
            <Segmented options={['在线设备', '今日告警']} value={metric} onChange={setMetric} />
            <Card className={styles.metric ?? ''}>
              <Statistic
                title={metric}
                value={metric === '在线设备' ? 128 : 6}
                suffix={metric === '在线设备' ? '台' : '条'}
                valueStyle={{ color: 'var(--color-primary)' }}
              />
            </Card>
          </div>
        );
      default:
        return null;
    }
  }

  const readColor = (name: string) =>
    getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return (
    <ConfigProvider
      locale={zhCN}
      theme={{
        token: {
          colorPrimary: readColor('--color-primary'),
          colorPrimaryHover: readColor('--color-primary-hover'),
          colorBgContainer: readColor('--color-bg-container'),
          colorBorder: readColor('--color-border'),
          colorText: readColor('--color-text'),
        },
        components: id === 'table' ? { Table: { headerBorderRadius: 0 } } : {},
      }}
    >
      <div className={`${shared.page} ${styles.page}`}>
        <section className="section" id="use-cases">
          <h2>使用场景</h2>
          <p className="sectionLead">{spec.use}</p>
          <div className={shared.cards}>
            {spec.cases.map((item, index) => (
              <article key={item}>
                <h3>{item}</h3>
                <p>
                  {
                    [
                      '用于呈现当前业务对象的关键信息。',
                      '帮助用户快速识别变化与上下文。',
                      '与相邻文字和操作组成完整信息。',
                    ][index]
                  }
                </p>
              </article>
            ))}
          </div>
        </section>
        <section className="section" id="interactive">
          <h2>交互示例</h2>
          <p className="sectionLead">{spec.behavior}</p>
          <div className={styles.demo}>{render()}</div>
        </section>
        <section className="section" id="variants">
          <h2>状态与变体</h2>
          <p className="sectionLead">根据内容密度与业务状态选择合适的呈现方式。</p>
          <div className={styles.variants}>
            <article>
              <h3>{spec.variants[0]}</h3>
              <p>展示常用的内容层级与默认状态。</p>
              <div
                className={
                  id === 'badge' ? `${styles.example} ${styles.badgeExample}` : styles.example
                }
              >
                {render()}
              </div>
            </article>
            <article>
              <h3>{spec.variants[1]}</h3>
              <p>在同一结构下展示另一种信息或交互状态。</p>
              <div
                className={
                  id === 'badge' ? `${styles.example} ${styles.badgeExample}` : styles.example
                }
              >
                {render(true)}
              </div>
            </article>
          </div>
        </section>
        <section className="section" id="tokens">
          <h2>Token</h2>
          <p className="sectionLead">以下语义色与尺寸控制本组件的主要视觉角色。</p>
          <div className={shared.tokens}>
            {spec.token.map(([token, meaning, antd]) => (
              <div key={token}>
                <code>{token}</code>
                <span>{meaning}</span>
                <code>{antd}</code>
              </div>
            ))}
          </div>
        </section>
        <section className="section" id="development">
          <h2>开发用法</h2>
          <p className="sectionLead">
            主要属性：{spec.api}。根据业务数据维护状态与可访问的文字说明。
          </p>
          <pre className={shared.code}>
            <code>{`${id === 'charts' ? '' : `import { ${page.label === '指标卡' ? 'Card, Statistic' : page.label === '文字提示' ? 'Tooltip' : page.label === '气泡卡片' ? 'Popover' : page.label === '二维码' ? 'QRCode' : page.label === '折叠面板' ? 'Collapse' : page.label === '描述列表' ? 'Descriptions' : page.label === '统计数值' ? 'Statistic' : page.label === '分段控制器' ? 'Segmented' : page.label === '树形控件' ? 'Tree' : page.label === '空状态' ? 'Empty' : page.label === '图片' ? 'Image' : page.label === '时间轴' ? 'Timeline' : page.label === '漫游式引导' ? 'Tour' : page.label === '走马灯' ? 'Carousel' : page.label === '徽标' ? 'Badge' : page.label === '日历' ? 'Calendar' : page.label === '卡片' ? 'Card' : page.label === '列表' ? 'List' : page.label === '表格' ? 'Table' : 'Tag'} } from 'antd';\n\n`}${spec.code}`}</code>
          </pre>
          <p className={shared.note}>
            为加载、无数据和异常结果提供对应反馈，并保留文字信息供键盘与辅助技术使用。
          </p>
        </section>
      </div>
    </ConfigProvider>
  );
}
