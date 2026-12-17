import { useState } from 'react';
import type { ReactNode } from 'react';
import {
  Alert,
  Button,
  ConfigProvider,
  Drawer,
  Input,
  Modal,
  notification,
  message,
  Popconfirm,
  Progress,
  Result,
  Segmented,
  Skeleton,
  Spin,
  Switch,
  Watermark,
} from 'antd';
import zhCN from 'antd/locale/zh_CN';
import { feedbackPages } from './content';
import shared from './DividerPage.module.css';
import styles from './FeedbackPage.module.css';

type TokenRow = [string, string, string];
type Spec = {
  intro: string;
  cases: [string, string][];
  instruction: string;
  variants: [string, string];
  tokens: TokenRow[];
  api: string;
  code: string;
};
const resultVariants = [
  {
    status: 'success',
    label: '成功结果',
    description: '操作完成，说明后续生效时间。',
    title: '配置已保存',
    detail: '设备状态将在几分钟内同步。',
  },
  {
    status: 'info',
    label: '信息结果',
    description: '提供中性的信息说明。',
    title: '设备同步中',
    detail: '配置已提交，请稍后查看设备状态。',
  },
  {
    status: 'warning',
    label: '告警结果',
    description: '提示需要关注的情况和处理方式。',
    title: '部分设备未响应',
    detail: '请检查设备连接后重新同步。',
  },
  {
    status: 'error',
    label: '失败结果',
    description: '说明失败原因与恢复方式。',
    title: '同步失败',
    detail: '请检查网络后重试。',
  },
  {
    status: '403',
    label: '403 无权限',
    description: '当前账号无权访问资源。',
    title: '无访问权限',
    detail: '请联系管理员开通访问权限。',
  },
  {
    status: '404',
    label: '404 页面不存在',
    description: '目标页面或资源无法找到。',
    title: '页面不存在',
    detail: '请检查链接或返回文档首页。',
  },
  {
    status: '500',
    label: '500 服务异常',
    description: '服务暂时无法处理请求。',
    title: '服务暂不可用',
    detail: '请稍后重试；如问题持续，请联系管理员。',
  },
] as const;

const imageWatermark = `data:image/svg+xml;charset=utf-8,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="72" height="72" viewBox="0 0 72 72" opacity="0.16"><path fill="#1677FF" d="M36 4 64 20v32L36 68 8 52V20Z"/><path fill="#FFFFFF" d="M25 24h7l15 20V24h5v26h-7L30 30v20h-5Z"/></svg>')}`;
const specs: Record<string, Spec> = {
  alert: {
    intro: '在页面内容附近持续展示需要注意的信息，说明原因与下一步操作。',
    cases: [
      ['表单校验', '明确指出错误字段及修正方式。'],
      ['系统维护', '在相关页面提示维护窗口和影响范围。'],
      ['操作结果', '在原位置保留可回顾的成功或失败反馈。'],
    ],
    instruction: '切换提示状态，观察单行文字、图标与语义颜色的变化。',
    variants: ['信息与成功', '警告与错误'],
    tokens: [
      ['--color-info', '信息提示图标', 'colorInfo'],
      ['--color-success', '成功提示图标', 'colorSuccess'],
      ['--color-warning', '警告提示图标', 'colorWarning'],
      ['--color-error', '错误提示图标', 'colorError'],
    ],
    api: 'type、title、showIcon、closable',
    code: '<Alert type="warning" showIcon title="设备离线" closable />',
  },
  drawer: {
    intro: '在保留当前页面上下文时，从侧边展开详情或多字段操作。',
    cases: [
      ['设备详情', '查看设备信息并返回列表。'],
      ['编辑配置', '在较长的表单中修改当前对象。'],
      ['任务上下文', '保持列表可辨认，同时阅读侧边内容。'],
    ],
    instruction: '选择上、下、左或右侧打开抽屉，查看标题、内容和底部操作区域。',
    variants: ['查看详情', '编辑配置'],
    tokens: [
      ['--color-bg-elevated', '抽屉表面', 'colorBgElevated'],
      ['--color-border-secondary', '区域分隔', 'colorSplit'],
      ['--shadow-hover', '浮层投影', 'boxShadowSecondary'],
    ],
    api: 'open、onClose、placement、size、footer',
    code: '<Drawer title="设备详情" open={open} placement={placement} onClose={() => setOpen(false)} footer={<Button onClick={() => setOpen(false)}>关闭</Button>}>设备内容</Drawer>',
  },
  message: {
    intro: '对一次轻量操作提供短暂的全局反馈，不打断当前任务。',
    cases: [
      ['保存成功', '短暂确认操作已经完成。'],
      ['提交失败', '说明失败并允许用户继续处理。'],
      ['处理中', '在短任务执行时给出状态提示。'],
    ],
    instruction: '点击按钮触发顶部全局提示。',
    variants: ['成功与信息', '警告与错误'],
    tokens: [
      ['--color-success', '成功状态', 'colorSuccess'],
      ['--color-error', '错误状态', 'colorError'],
      ['--color-bg-elevated', '提示表面', 'colorBgElevated'],
    ],
    api: 'message.useMessage、success、error、warning',
    code: 'const [messageApi, contextHolder] = message.useMessage();\nreturn <>{contextHolder}<Button onClick={() => messageApi.success("保存成功")}>保存</Button></>;',
  },
  modal: {
    intro: '需要用户集中注意、确认或完成短流程时使用居中对话框。',
    cases: [
      ['提交确认', '在关键提交前核对内容。'],
      ['短表单', '完成少量字段的编辑。'],
      ['风险提示', '说明不可逆操作的后果。'],
    ],
    instruction: '打开对话框，使用取消或确认关闭。',
    variants: ['标准确认', '风险确认'],
    tokens: [
      ['--color-bg-elevated', '对话框表面', 'colorBgElevated'],
      ['--color-border-secondary', '标题与操作分隔', 'colorSplit'],
      ['--color-error', '风险操作', 'colorError'],
    ],
    api: 'open、onCancel、onOk、centered、footer',
    code: '<Modal centered title="确认提交" open={open} onCancel={close} onOk={submit}>请核对当前配置。</Modal>',
  },
  notification: {
    intro: '对需要阅读标题和说明的系统事件提供浮层通知。',
    cases: [
      ['设备离线', '展示事件标题和处理建议。'],
      ['任务完成', '通知后台任务已结束。'],
      ['系统公告', '保留足够时间阅读较长的信息。'],
    ],
    instruction: '触发右上角通知，观察不同事件状态。',
    variants: ['信息与成功', '警告与错误'],
    tokens: [
      ['--color-info', '信息状态', 'colorInfo'],
      ['--color-warning', '警告状态', 'colorWarning'],
      ['--color-bg-elevated', '通知表面', 'colorBgElevated'],
    ],
    api: 'notification.useNotification、title、description、placement',
    code: 'const [api, contextHolder] = notification.useNotification();\nreturn <>{contextHolder}<Button onClick={() => api.warning({ title: "设备离线", description: "请检查连接。", placement: "topRight" })}>通知</Button></>;',
  },
  popconfirm: {
    intro: '在按钮附近确认有影响的操作，保持操作对象和后果可见。',
    cases: [
      ['移除设备', '删除前再次确认目标对象。'],
      ['关闭告警', '防止误触改变告警状态。'],
      ['退出编辑', '离开前提醒未保存的修改。'],
    ],
    instruction: '点击移除操作，在气泡框中确认或取消。',
    variants: ['普通确认', '风险确认'],
    tokens: [
      ['--color-bg-elevated', '确认浮层', 'colorBgElevated'],
      ['--color-error', '风险操作按钮', 'colorError'],
      ['--shadow-hover', '浮层投影', 'boxShadowSecondary'],
    ],
    api: 'title、description、onConfirm、okText、cancelText',
    code: '<Popconfirm title="移除设备？" description="移除后将停止监控。" okText="确认" cancelText="取消" onConfirm={remove}><Button danger>移除</Button></Popconfirm>',
  },
  progress: {
    intro: '展示可量化任务的完成比例和最终状态。',
    cases: [
      ['文件上传', '同步展示上传百分比。'],
      ['批量处理', '说明当前完成进度。'],
      ['任务阶段', '区分进行中、成功和异常。'],
    ],
    instruction: '增加或减少进度，观察百分比和完成状态。',
    variants: ['线性进度', '环形进度状态'],
    tokens: [
      ['--color-primary', '进行中进度', 'colorPrimary'],
      ['--color-success', '完成状态', 'colorSuccess'],
      ['--color-error', '失败状态', 'colorError'],
    ],
    api: 'percent、status、type、format',
    code: '<Progress percent={percent} status={percent === 100 ? "success" : "active"} />',
  },
  result: {
    intro: '在独立页面或流程末尾展示明确的完成结果与下一步入口。',
    cases: [
      ['提交成功', '给出结果和返回入口。'],
      ['权限不足', '解释无法访问的原因。'],
      ['处理失败', '提供重试或返回操作。'],
    ],
    instruction: '切换结果状态，观察标题、图标和说明文字。',
    variants: ['成功结果', '失败结果'],
    tokens: [
      ['--color-info', '信息图标', 'colorInfo'],
      ['--color-success', '成功图标', 'colorSuccess'],
      ['--color-warning', '告警图标', 'colorWarning'],
      ['--color-error', '失败图标', 'colorError'],
      ['--color-text-secondary', '补充说明', 'colorTextDescription'],
    ],
    api: 'status、title、subTitle、extra',
    code: '<Result status="success" title="配置已保存" subTitle="设备将在数分钟内同步。" extra={<Button type="primary">返回列表</Button>} />',
  },
  skeleton: {
    intro: '内容结构已知但数据尚未返回时，预留接近真实内容的布局。',
    cases: [
      ['详情加载', '预留标题和字段位置。'],
      ['列表加载', '减少内容突然出现造成的跳动。'],
      ['卡片加载', '保持模块尺寸稳定。'],
    ],
    instruction: '切换加载状态，对比骨架和实际内容。',
    variants: ['列表骨架', '含头像骨架'],
    tokens: [
      ['--color-fill-tertiary', '占位表面', 'colorFillTertiary'],
      ['--color-bg-container', '内容表面', 'colorBgContainer'],
    ],
    api: 'loading、active、avatar、paragraph',
    code: '<Skeleton active avatar loading={loading} paragraph={{ rows: 2 }}>设备详情</Skeleton>',
  },
  spin: {
    intro: '任务正在等待时显示加载状态，适合短暂且无法准确估算的过程。',
    cases: [
      ['局部刷新', '只遮罩正在更新的模块。'],
      ['提交等待', '阻止重复提交。'],
      ['页面初始化', '提示当前页面正在准备。'],
    ],
    instruction: '切换加载状态，观察内容区域的遮罩。',
    variants: ['独立加载', '容器内加载'],
    tokens: [
      ['--color-primary', '加载指示色', 'colorPrimary'],
      ['--color-bg-mask', '加载遮罩', 'colorBgMask'],
      ['--color-text-secondary', '加载说明', 'colorTextDescription'],
    ],
    api: 'spinning、size、description、percent',
    code: '<Spin spinning={loading} description="正在同步设备"><div>设备信息</div></Spin>',
  },
  watermark: {
    intro: '为敏感或需标记归属的内容叠加轻量水印。',
    cases: [
      ['内部报表', '提醒内容仅供内部使用。'],
      ['文档预览', '标记资料归属。'],
      ['敏感信息', '降低截图或传播时的来源歧义。'],
    ],
    instruction: '切换水印并修改文字，观察内容的可读性。',
    variants: ['文字水印', '多行水印'],
    tokens: [
      ['--color-text-quaternary', '水印文字', 'colorTextQuaternary'],
      ['--color-primary', '图片标识', 'colorPrimary'],
      ['--color-bg-container', '内容表面', 'colorBgContainer'],
    ],
    api: 'content、image、width、height、gap、offset',
    code: '<Watermark image={logoUrl} width={72} height={72} gap={[100, 80]}><div>文档内容</div></Watermark>',
  },
};

const feedbackCopy: Record<
  string,
  { variantsLead: string; first: string; second: string; development: string; note: string }
> = {
  alert: {
    variantsLead: '根据消息的重要程度选择信息、成功、警告或错误状态。',
    first: '信息和成功提示用于说明当前状态或已完成的操作。',
    second: '警告提示可关闭；错误提示应说明影响与处理方式。',
    development: '标题应直接说明结果，必要时补充恢复操作。',
    note: '页面内的提示应靠近相关内容；重要信息不要只依赖颜色传达。',
  },
  drawer: {
    variantsLead: '按任务长度选择查看或编辑抽屉，并设置合适的打开方向。',
    first: '查看详情时保留原页面的任务上下文。',
    second: '编辑配置时提供明确的保存和取消操作。',
    development: '根据内容长度设置宽度和底部操作，关闭后返回触发位置。',
    note: '编辑内容未保存时，应在关闭前提示用户。',
  },
  message: {
    variantsLead: '通过成功、信息、警告和错误表达短暂的操作反馈。',
    first: '成功和信息提示在操作后短暂出现。',
    second: '警告和错误提示应指明问题，避免只显示“失败”。',
    development: '使用实例 API 统一承载提示，文案保持简短。',
    note: '需要用户阅读较长说明或采取操作时，改用通知或页面内提示。',
  },
  modal: {
    variantsLead: '按操作风险选择标准确认或危险操作确认。',
    first: '标准确认说明将执行的操作。',
    second: '危险确认明确对象、影响和不可逆后果。',
    development: '按钮文案写明动作，关闭后恢复触发按钮的焦点。',
    note: '避免在对话框中嵌套另一个对话框。',
  },
  notification: {
    variantsLead: '按事件级别和页面布局选择通知状态与弹出位置。',
    first: '信息与成功通知展示事件标题和处理结果。',
    second: '警告与错误通知说明影响范围和下一步。',
    development: '标题与描述分别承担事件和处理建议。',
    note: '通知不应长期遮挡页面操作；重要事件应有可回顾入口。',
  },
  popconfirm: {
    variantsLead: '按操作影响选择普通确认或风险确认。',
    first: '普通确认用于关闭告警等可恢复操作。',
    second: '风险确认应明确移除对象及后果。',
    development: '确认与取消按钮使用明确文案，确认后提供结果反馈。',
    note: '气泡应靠近触发按钮，并避免被视口边缘裁切。',
  },
  progress: {
    variantsLead: '可量化任务展示进度，完成与异常使用明确的终态。',
    first: '线性进度适用于宽区域中的持续任务。',
    second: '环形进度并列展示进行中、异常与已完成。',
    development: '仅在进度可量化时显示百分比，完成后切换成功状态。',
    note: '无法估算完成比例时使用加载指示，不显示虚构的百分比。',
  },
  result: {
    variantsLead: '独立展示成功、信息、告警、失败及 403、404、500 结果。',
    first: '成功状态说明操作结果与生效时间。',
    second: '失败状态说明原因和恢复方式。',
    development: '标题、说明与状态一致；业务页面可在 extra 中提供后续操作。',
    note: '403、404、500 应分别说明权限、页面缺失和服务异常，避免使用同一条错误文案。',
  },
  skeleton: {
    variantsLead: '根据真实内容结构选择列表或带头像的骨架占位。',
    first: '列表骨架预留标题和段落的位置。',
    second: '带头像骨架适用于人员或设备摘要。',
    development: '骨架尺寸尽量贴近最终内容，加载结束后替换为真实数据。',
    note: '加载失败时展示错误和重试入口，不让骨架无限持续。',
  },
  spin: {
    variantsLead: '按加载范围选择独立指示或容器内遮罩。',
    first: '独立指示用于没有可预览结构的短暂等待。',
    second: '容器内遮罩只覆盖正在更新的区域。',
    development: '操作进行中应阻止重复提交，并提供简短状态说明。',
    note: '长时间加载应提供进度、取消或失败反馈。',
  },
  watermark: {
    variantsLead: '按标记内容选择文字、多行文字或图片水印。',
    first: '文字水印可根据资料归属动态调整。',
    second: '多行水印同时展示品牌和使用范围。',
    development: '图片使用 image 属性，设置尺寸、间距与足够低的透明度。',
    note: '水印仅辅助标识来源，不应遮挡正文，也不能代替访问控制。',
  },
};

export default function FeedbackPage({ id }: { id: string }) {
  const spec = specs[id];
  const page = feedbackPages.find((entry) => entry.id === id);
  const guidance = feedbackCopy[id];
  const [messageApi, messageHolder] = message.useMessage();
  const [notificationApi, notificationHolder] = notification.useNotification();
  const [alertType, setAlertType] = useState<'info' | 'success' | 'warning' | 'error'>('info');
  const [drawerKind, setDrawerKind] = useState<'detail' | 'edit' | null>(null);
  const [drawerPlacement, setDrawerPlacement] = useState<'top' | 'bottom' | 'left' | 'right'>(
    'right',
  );
  const [modalKind, setModalKind] = useState<'confirm' | 'danger' | null>(null);
  const [deviceName, setDeviceName] = useState('冷库网关 A-01');
  const [feedback, setFeedback] = useState('');
  const [percent, setPercent] = useState(45);
  const [resultStatus, setResultStatus] = useState<'success' | 'error' | '403'>('success');
  const [loading, setLoading] = useState(true);
  const [spinning, setSpinning] = useState(true);
  const [watermarked, setWatermarked] = useState(true);
  const [watermarkText, setWatermarkText] = useState('内部资料');
  if (!spec || !page || !guidance) return null;

  const readColor = (name: string) =>
    getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  const theme = {
    token: {
      colorPrimary: readColor('--color-primary'),
      colorSuccess: readColor('--color-success'),
      colorWarning: readColor('--color-warning'),
      colorError: readColor('--color-error'),
      colorInfo: readColor('--color-info'),
      colorText: readColor('--color-text'),
      colorTextSecondary: readColor('--color-text-secondary'),
      colorBgContainer: readColor('--color-bg-container'),
      colorBgElevated: readColor('--color-bg-elevated'),
      colorBorder: readColor('--color-border'),
    },
  };

  const notify = (
    type: 'info' | 'success' | 'warning' | 'error',
    placement:
      'top' | 'bottom' | 'topLeft' | 'topRight' | 'bottomLeft' | 'bottomRight' = 'topRight',
  ) => {
    const title = {
      info: '设备巡检提醒',
      success: '任务已完成',
      warning: '设备温度异常',
      error: '设备离线',
    }[type];
    notificationApi[type]({ title, description: '请查看设备详情并根据当前状态处理。', placement });
  };

  const demo = (variant = false, inVariants = false): ReactNode => {
    switch (id) {
      case 'alert':
        return variant ? (
          <div className={styles.stack}>
            <Alert type="warning" showIcon closable title="冷库温度接近阈值" />
            <Alert type="error" showIcon title="设备连接中断" />
          </div>
        ) : (
          <div className={styles.stack}>
            <Segmented
              className={styles.hugSegmented}
              value={alertType}
              onChange={(value) => setAlertType(value as typeof alertType)}
              options={[
                { label: '成功', value: 'success' },
                { label: '信息', value: 'info' },
                { label: '警告', value: 'warning' },
                { label: '错误', value: 'error' },
              ]}
            />
            <Alert
              key={alertType}
              type={alertType}
              showIcon
              closable={alertType === 'warning'}
              title={
                {
                  info: '设备巡检计划已更新',
                  success: '配置保存成功',
                  warning: '冷库温度接近阈值',
                  error: '设备连接中断',
                }[alertType]
              }
            />
          </div>
        );
      case 'drawer':
        return (
          <div className={styles.stack}>
            {!inVariants && (
              <div className={styles.row}>
                <span>打开位置</span>
                <Segmented
                  className={styles.hugSegmented}
                  value={drawerPlacement}
                  onChange={(value) => setDrawerPlacement(value as typeof drawerPlacement)}
                  options={[
                    { label: '上', value: 'top' },
                    { label: '下', value: 'bottom' },
                    { label: '左', value: 'left' },
                    { label: '右', value: 'right' },
                  ]}
                />
              </div>
            )}
            <div className={styles.row}>
              <Button
                type={variant ? 'default' : 'primary'}
                onClick={() => {
                  if (inVariants) setDrawerPlacement('right');
                  setDrawerKind(variant ? 'edit' : 'detail');
                }}
              >
                {variant ? '编辑配置' : '查看设备详情'}
              </Button>
            </div>
          </div>
        );
      case 'message':
        return (
          <div className={styles.row}>
            {(inVariants
              ? variant
                ? ['warning', 'error']
                : ['success', 'info']
              : ['info', 'success', 'warning', 'error']
            ).map((type) => (
              <Button
                key={type}
                type={inVariants ? 'default' : 'primary'}
                className={inVariants ? '' : (styles.messageButton ?? '')}
                data-message-type={type}
                onClick={() =>
                  messageApi[type as 'success' | 'info' | 'warning' | 'error']({
                    content: {
                      success: '配置保存成功',
                      info: '已开始同步设备',
                      warning: '部分设备未响应',
                      error: '同步失败，请重试',
                    }[type],
                  })
                }
              >
                {inVariants
                  ? (
                      {
                        success: '成功提示',
                        info: '信息提示',
                        warning: '告警提示',
                        error: '失败提示',
                      } as Record<string, string>
                    )[type]
                  : (
                      { info: '信息', success: '成功', warning: '告警', error: '失败' } as Record<
                        string,
                        string
                      >
                    )[type]}
              </Button>
            ))}
          </div>
        );
      case 'modal':
        return (
          <Button
            danger={variant}
            type={variant ? 'default' : 'primary'}
            onClick={() => setModalKind(variant ? 'danger' : 'confirm')}
          >
            {variant ? '打开风险确认' : '打开确认对话框'}
          </Button>
        );
      case 'notification':
        return (
          <div className={styles.row}>
            {(variant ? ['warning', 'error'] : ['info', 'success']).map((type) => (
              <Button
                key={type}
                onClick={() => notify(type as 'info' | 'success' | 'warning' | 'error')}
              >
                {
                  (
                    {
                      info: '信息通知',
                      success: '成功通知',
                      warning: '警告通知',
                      error: '错误通知',
                    } as Record<string, string>
                  )[type]
                }
              </Button>
            ))}
          </div>
        );
      case 'popconfirm':
        return (
          <Popconfirm
            title={variant ? '确认移除设备？' : '确认关闭告警？'}
            description={variant ? '移除后设备将退出当前项目。' : '关闭后此条告警将标记为已处理。'}
            okText="确认"
            cancelText="取消"
            okButtonProps={variant ? { danger: true } : {}}
            onConfirm={() =>
              setFeedback(variant ? '设备已从示例列表移除。' : '告警已标记为处理完成。')
            }
          >
            <Button danger={variant}>{variant ? '移除设备' : '关闭告警'}</Button>
          </Popconfirm>
        );
      case 'progress':
        return variant ? (
          <div className={styles.progressStates}>
            <div className={styles.progressState}>
              <Progress type="circle" percent={percent} size={80} />
              <span>进行中</span>
            </div>
            <div className={styles.progressState}>
              <Progress type="circle" status="exception" percent={68} size={80} />
              <span>异常</span>
            </div>
            <div className={styles.progressState}>
              <Progress type="circle" status="success" percent={100} size={80} />
              <span>已完成</span>
            </div>
          </div>
        ) : (
          <div className={styles.stack}>
            <Progress percent={percent} status={percent === 100 ? 'success' : 'active'} />
            <div className={styles.row}>
              <Button onClick={() => setPercent((n) => Math.max(0, n - 10))}>减少 10%</Button>
              <Button onClick={() => setPercent((n) => Math.min(100, n + 10))}>增加 10%</Button>
            </div>
          </div>
        );
      case 'result':
        return (
          <Result
            className={styles.compactResult ?? ''}
            status={resultStatus}
            title={
              resultStatus === 'success'
                ? '配置已保存'
                : resultStatus === '403'
                  ? '无访问权限'
                  : '同步失败'
            }
            subTitle={
              resultStatus === 'success'
                ? '设备状态将在几分钟内同步。'
                : resultStatus === '403'
                  ? '请联系管理员开通访问权限。'
                  : '请检查网络后重试。'
            }
            extra={
              <Segmented
                value={resultStatus}
                onChange={setResultStatus}
                options={[
                  { label: '成功', value: 'success' },
                  { label: '失败', value: 'error' },
                  { label: '无权限', value: '403' },
                ]}
              />
            }
          />
        );
      case 'skeleton':
        return variant ? (
          <Skeleton active avatar paragraph={{ rows: 2 }} />
        ) : (
          <div className={styles.stack}>
            <div className={styles.toggle}>
              加载中{' '}
              <Switch aria-label="加载中" size="small" checked={loading} onChange={setLoading} />
            </div>
            <Skeleton active loading={loading} paragraph={{ rows: 2 }}>
              <div>
                <strong>冷库网关 A-01</strong>
                <p>在线 · 上海冷库 · 温度正常</p>
              </div>
            </Skeleton>
          </div>
        );
      case 'spin':
        return variant ? (
          <div className={styles.row}>
            <Spin size="small" />
            <Spin size="medium" />
            <Spin size="large" />
          </div>
        ) : (
          <div className={styles.stack}>
            <div className={styles.toggle}>
              加载中{' '}
              <Switch aria-label="加载中" size="small" checked={spinning} onChange={setSpinning} />
            </div>
            <Spin spinning={spinning} description="正在同步设备">
              <div className={styles.loadContent}>
                <strong>设备运行概览</strong>
                <p>在线设备 128 台 · 待处理告警 3 条</p>
              </div>
            </Spin>
          </div>
        );
      case 'watermark':
        return (
          <div className={styles.stack}>
            {!variant && (
              <div className={styles.row}>
                <Input
                  aria-label="水印文字"
                  value={watermarkText}
                  onChange={(event) => setWatermarkText(event.target.value)}
                  className={styles.watermarkInput ?? ''}
                />
                <div className={styles.toggle}>
                  显示水印{' '}
                  <Switch
                    aria-label="显示水印"
                    size="small"
                    checked={watermarked}
                    onChange={setWatermarked}
                  />
                </div>
              </div>
            )}
            <Watermark
              content={
                variant ? ['Next Design System', '仅供内部使用'] : watermarked ? watermarkText : ''
              }
              gap={[100, 80]}
            >
              <div className={styles.watermarkContent}>
                <strong>设备运行报告</strong>
                <p>项目：上海冷库</p>
                <p>在线设备 128 台 · 今日告警 3 条</p>
              </div>
            </Watermark>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <ConfigProvider locale={zhCN} theme={theme}>
      {messageHolder}
      {notificationHolder}
      <div className={`${shared.page} ${styles.page}`}>
        <section className="section" id="use-cases">
          <h2>使用场景</h2>
          <p className="sectionLead">{spec.intro}</p>
          <div className={`${shared.cards} ${styles.cases}`}>
            {spec.cases.map(([title, description]) => (
              <article key={title}>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section>
        <section className="section" id="interactive">
          <h2>交互示例</h2>
          <p className="sectionLead">{spec.instruction}</p>
          <div className={styles.demo}>{demo()}</div>
          {id === 'popconfirm' && (
            <p className={shared.note} aria-live="polite">
              {feedback}
            </p>
          )}
        </section>
        <section className="section" id="variants">
          <h2>状态与变体</h2>
          <p className="sectionLead">{guidance.variantsLead}</p>
          <div className={`${styles.variants} ${id === 'result' ? styles.resultVariants : ''}`}>
            {id === 'result' ? (
              resultVariants.map((item) => (
                <article key={item.status}>
                  <h3>{item.label}</h3>
                  <p>{item.description}</p>
                  <Result
                    className={styles.compactResult ?? ''}
                    status={item.status}
                    title={item.title}
                    subTitle={item.detail}
                  />
                </article>
              ))
            ) : (
              <>
                <article>
                  <h3>{spec.variants[0]}</h3>
                  <p>{guidance.first}</p>
                  <div className={styles.example}>
                    {id === 'alert' ? (
                      <div className={styles.stack}>
                        <Alert type="success" showIcon title="配置保存成功" />
                        <Alert type="info" showIcon title="设备巡检计划已更新" />
                      </div>
                    ) : (
                      demo(false, true)
                    )}
                  </div>
                </article>
                <article>
                  <h3>{spec.variants[1]}</h3>
                  <p>{guidance.second}</p>
                  <div className={styles.example}>{demo(true, true)}</div>
                </article>
              </>
            )}
            {id === 'notification' && (
              <article className={styles.placementCard}>
                <h3>弹出位置</h3>
                <p>根据页面布局选择顶部、底部或四个角落，避免遮挡当前操作。</p>
                <div className={styles.row}>
                  {(
                    [
                      ['顶部', 'top'],
                      ['底部', 'bottom'],
                      ['左上角', 'topLeft'],
                      ['右上角', 'topRight'],
                      ['左下角', 'bottomLeft'],
                      ['右下角', 'bottomRight'],
                    ] as const
                  ).map(([label, placement]) => (
                    <Button key={placement} onClick={() => notify('info', placement)}>
                      {label}
                    </Button>
                  ))}
                </div>
              </article>
            )}
            {id === 'popconfirm' && (
              <article className={styles.placementCard}>
                <h3>12 个弹出方向</h3>
                <p>点击按钮查看气泡确认框在目标周围的对应位置。</p>
                <div className={styles.popPlacementGrid}>
                  {(
                    [
                      ['上左', 'topLeft'],
                      ['上', 'top'],
                      ['上右', 'topRight'],
                      ['左上', 'leftTop'],
                      ['右上', 'rightTop'],
                      ['左', 'left'],
                      ['右', 'right'],
                      ['左下', 'leftBottom'],
                      ['右下', 'rightBottom'],
                      ['下左', 'bottomLeft'],
                      ['下', 'bottom'],
                      ['下右', 'bottomRight'],
                    ] as const
                  ).map(([label, placement]) => (
                    <Popconfirm
                      key={placement}
                      placement={placement}
                      title="确认当前操作？"
                      description="此处展示气泡确认框的弹出方向。"
                      okText="确认"
                      cancelText="取消"
                      onConfirm={() => messageApi.success('已确认操作')}
                    >
                      <Button data-placement={placement}>{label}</Button>
                    </Popconfirm>
                  ))}
                </div>
              </article>
            )}
            {id === 'watermark' && (
              <article>
                <h3>图片水印</h3>
                <p>用品牌标识标记内容归属，保持底层文字可读。</p>
                <Watermark image={imageWatermark} width={72} height={72} gap={[100, 80]}>
                  <div className={styles.watermarkContent}>
                    <strong>设备运行报告</strong>
                    <p>项目：上海冷库</p>
                    <p>在线设备 128 台 · 今日告警 3 条</p>
                  </div>
                </Watermark>
              </article>
            )}
          </div>
        </section>
        <section className="section" id="tokens">
          <h2>Token</h2>
          <p className="sectionLead">颜色、表面与高程沿用设计系统语义 Token。</p>
          <div className={shared.tokens}>
            {spec.tokens.map(([token, meaning, ant]) => (
              <div key={token}>
                <code>{token}</code>
                <span>{meaning}</span>
                <code>{ant}</code>
              </div>
            ))}
          </div>
        </section>
        <section className="section" id="development">
          <h2>开发用法</h2>
          <p className="sectionLead">
            主要属性：{spec.api}。{guidance.development}
          </p>
          <pre className={shared.code}>
            <code>{`import { ${id === 'message' ? 'message' : id === 'notification' ? 'notification' : id === 'popconfirm' ? 'Popconfirm, Button' : id === 'progress' ? 'Progress' : id === 'skeleton' ? 'Skeleton' : id === 'watermark' ? 'Watermark' : id === 'spin' ? 'Spin' : id === 'alert' ? 'Alert' : id === 'result' ? 'Result, Button' : id === 'modal' ? 'Modal' : 'Drawer'} } from 'antd';\n\n${spec.code}`}</code>
          </pre>
          <p className={shared.note}>{guidance.note}</p>
        </section>
      </div>
      <Drawer
        title={drawerKind === 'edit' ? '编辑设备配置' : '设备详情'}
        open={drawerKind !== null}
        placement={drawerPlacement}
        size={drawerPlacement === 'top' || drawerPlacement === 'bottom' ? 300 : 420}
        onClose={() => setDrawerKind(null)}
        footer={
          <div className={styles.footer}>
            <Button onClick={() => setDrawerKind(null)}>
              {drawerKind === 'edit' ? '取消' : '关闭'}
            </Button>
            {drawerKind === 'edit' && (
              <Button
                type="primary"
                onClick={() => {
                  setDrawerKind(null);
                  messageApi.success('配置已保存');
                }}
              >
                保存配置
              </Button>
            )}
          </div>
        }
      >
        {drawerKind === 'edit' ? (
          <div className={styles.drawerFields}>
            <div>
              设备名称
              <Input
                aria-label="设备名称"
                value={deviceName}
                onChange={(event) => setDeviceName(event.target.value)}
              />
            </div>
            <div>
              所属项目
              <Input aria-label="所属项目" value="上海冷库" readOnly />
            </div>
          </div>
        ) : (
          <div className={styles.drawerFields}>
            <p>设备名称：{deviceName}</p>
            <p>设备编号：GW-A01</p>
            <p>运行状态：在线</p>
            <p>所属项目：上海冷库</p>
          </div>
        )}
      </Drawer>
      <Modal
        centered
        title={modalKind === 'danger' ? '确认移除设备' : '确认提交配置'}
        open={modalKind !== null}
        onCancel={() => setModalKind(null)}
        onOk={() => {
          const kind = modalKind;
          setModalKind(null);
          messageApi.success(kind === 'danger' ? '示例设备已移除' : '配置已提交');
        }}
        okText={modalKind === 'danger' ? '确认移除' : '确认提交'}
        okButtonProps={modalKind === 'danger' ? { danger: true } : {}}
        cancelText="取消"
      >
        <p>
          {modalKind === 'danger'
            ? '移除后该设备将不再显示于当前项目。'
            : '提交后配置将同步至当前设备。'}
        </p>
      </Modal>
    </ConfigProvider>
  );
}
