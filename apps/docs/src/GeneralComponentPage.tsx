/* oxlint-disable jsx-a11y/no-noninteractive-tabindex -- The named scroll region is focusable so keyboard users can scroll it with arrows, Home and End. */
import React, { useEffect, useRef, useState } from 'react';
import { Button, ConfigProvider, FloatButton, Popconfirm } from 'antd';
import type { ThemeConfig } from 'antd';
import { Plus, Download, Info, ArrowUp, Check } from './vendor/lucide/index.mjs';
import { componentCssVariables } from '../../../packages/tokens/src/components';
import styles from './GeneralComponentPage.module.css';

type Kind = 'button' | 'float';

function readToken(name: string) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}
function numberToken(name: string) {
  return Number.parseFloat(readToken(name));
}

function createTheme(): ThemeConfig {
  return {
    token: {
      colorPrimary: readToken('--color-primary'),
      colorSuccess: readToken('--color-success'),
      colorWarning: readToken('--color-warning'),
      colorError: readToken('--color-error'),
      colorText: readToken('--color-text'),
      colorTextDisabled: readToken('--control-text-disabled'),
      colorBgContainerDisabled: readToken('--control-bg-disabled'),
      fontFamily: readToken('--font-family'),
      fontSize: numberToken('--button-font-size'),
      fontSizeIcon: numberToken('--icon-size-sm'),
      controlHeight: numberToken('--button-height'),
      controlHeightSM: numberToken('--control-height-sm'),
      controlHeightLG: numberToken('--control-height-lg'),
      borderRadius: numberToken('--button-radius'),
      borderRadiusLG: numberToken('--float-button-radius'),
    },
    components: {
      Button: {
        paddingInline: numberToken('--button-padding-inline'),
        iconGap: numberToken('--button-icon-gap'),
        contentFontSize: numberToken('--button-font-size'),
        fontWeight: numberToken('--button-font-weight'),
        defaultShadow: readToken('--button-shadow'),
        primaryShadow: readToken('--button-shadow'),
        dangerShadow: readToken('--button-shadow'),
        defaultColor: readToken('--button-secondary-text'),
        defaultBg: readToken('--button-secondary-bg'),
        defaultBorderColor: readToken('--button-secondary-border'),
        defaultHoverBg: readToken('--button-secondary-bg-hover'),
        defaultActiveBg: readToken('--button-secondary-bg-active'),
      },
      FloatButton: { boxShadowSecondary: readToken('--float-button-shadow') },
    },
  };
}

function TokenList({ kind }: { kind: Kind }) {
  const descriptions: Partial<Record<keyof typeof componentCssVariables, string>> = {
    '--button-height': '按钮默认高度',
    '--button-padding-inline': '按钮左右内边距',
    '--button-icon-gap': '图标与文字的间距',
    '--button-icon-size': '按钮图标尺寸',
    '--button-font-size': '按钮文字字号',
    '--button-line-height': '按钮文字行高',
    '--button-font-weight': '按钮文字字重',
    '--button-radius': '按钮圆角',
    '--button-shadow': '按钮投影',
    '--button-primary-bg': '主按钮默认背景',
    '--button-primary-bg-hover': '主按钮悬停背景',
    '--button-primary-bg-active': '主按钮按下背景',
    '--button-secondary-border': '次按钮边框',
    '--control-bg-disabled': '禁用状态背景',
    '--control-text-disabled': '禁用状态文字',
    '--float-button-size': '悬浮按钮尺寸',
    '--float-button-icon-size': '悬浮按钮图标尺寸',
    '--float-button-radius': '悬浮按钮圆角',
    '--float-button-gap': '悬浮按钮组间距',
    '--float-button-offset': '与视口边缘的距离',
    '--float-button-shadow': '悬浮按钮投影',
    '--float-button-default-bg': '默认背景',
    '--float-button-default-text': '默认图标颜色',
    '--float-button-default-border': '默认边框颜色',
  };
  const names: Array<keyof typeof componentCssVariables> =
    kind === 'button'
      ? [
          '--button-height',
          '--button-padding-inline',
          '--button-icon-gap',
          '--button-icon-size',
          '--button-font-size',
          '--button-line-height',
          '--button-font-weight',
          '--button-radius',
          '--button-shadow',
          '--button-primary-bg',
          '--button-primary-bg-hover',
          '--button-primary-bg-active',
          '--button-secondary-border',
          '--control-bg-disabled',
          '--control-text-disabled',
        ]
      : [
          '--float-button-size',
          '--float-button-icon-size',
          '--float-button-radius',
          '--float-button-gap',
          '--float-button-offset',
          '--float-button-shadow',
          '--float-button-default-bg',
          '--float-button-default-text',
          '--float-button-default-border',
          '--button-primary-bg',
          '--button-primary-bg-hover',
        ];
  return (
    <div className={styles.tokenList}>
      {names.map((name) => (
        <article className={styles.token} key={name}>
          <code>{name}</code>
          <span>{descriptions[name]}</span>
          <div className={styles.tokenValue}>
            <code>{componentCssVariables[name]}</code>
            <small>{readToken(name)}</small>
          </div>
        </article>
      ))}
    </div>
  );
}

function ButtonExamples() {
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState('点击“创建任务”体验加载与完成反馈。');
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  function createTask() {
    if (loading) return;
    setLoading(true);
    setFeedback('正在创建演示任务…');
    timer.current = setTimeout(() => {
      setLoading(false);
      setFeedback('演示任务已创建。');
    }, 800);
  }
  return (
    <>
      <div className={styles.example}>
        <div className={styles.buttonRow}>
          <Button
            type="primary"
            icon={<Plus width={16} height={16} />}
            loading={loading}
            onClick={createTask}
          >
            {loading ? '创建中' : '创建任务'}
          </Button>
          <Button
            icon={<Download width={16} height={16} />}
            onClick={() => setFeedback('演示：已触发导出操作。')}
          >
            导出记录
          </Button>
          <Popconfirm
            title="删除演示任务？"
            description="此操作仅影响当前演示状态。"
            okText="删除"
            cancelText="取消"
            onConfirm={() => setFeedback('演示任务已删除。')}
          >
            <Button danger>删除任务</Button>
          </Popconfirm>
        </div>
        <output className={styles.feedback} aria-live="polite">
          {feedback}
        </output>
      </div>
      <p className={styles.note}>本地交互演示：加载时阻止重复提交；危险操作经确认后执行。</p>
    </>
  );
}

function FloatExamples() {
  const [open, setOpen] = useState(false);
  const [feedback, setFeedback] = useState('点击右下角按钮，展开全局操作。');
  const scrollTarget = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [open]);
  return (
    <>
      <div className={styles.floatStage}>
        <p>悬浮操作组</p>
        <span className={styles.note}>点击展开；按 Esc 收起。</span>
        <FloatButton.Group
          className={styles.floatGroup!}
          trigger="click"
          type="primary"
          open={open}
          onOpenChange={setOpen}
          icon={<Plus width={24} height={24} />}
          closeIcon={<Plus width={24} height={24} style={{ transform: 'rotate(45deg)' }} />}
          aria-label="全局操作"
        >
          <FloatButton
            icon={<Info width={24} height={24} />}
            tooltip="帮助中心"
            aria-label="打开帮助中心"
            onClick={() => {
              setFeedback('演示：帮助中心入口已触发。');
              setOpen(false);
            }}
          />
          <FloatButton
            icon={<Plus width={24} height={24} />}
            tooltip="快速创建"
            aria-label="快速创建任务"
            onClick={() => {
              setFeedback('演示：快速创建入口已触发。');
              setOpen(false);
            }}
          />
        </FloatButton.Group>
      </div>
      <output className={styles.feedback} aria-live="polite">
        {feedback}
      </output>
      <div className={styles.floatStage}>
        <section
          ref={scrollTarget}
          className={styles.scrollExample}
          tabIndex={0}
          aria-label="返回顶部演示滚动区域"
        >
          <p>返回顶部演示</p>
          <p>在此区域向下滚动超过 80px，右下角出现返回顶部按钮。</p>
          <div className={styles.scrollSpace}>继续向下滚动</div>
          <p>已到演示底部，点击右下角箭头返回顶部。</p>
        </section>
        <FloatButton.BackTop
          type="primary"
          className={styles.backTop!}
          target={() => scrollTarget.current!}
          visibilityHeight={80}
          duration={300}
          icon={<ArrowUp width={24} height={24} />}
          tooltip="返回顶部"
          aria-label="返回演示区域顶部"
        />
      </div>
    </>
  );
}

function ButtonVariants() {
  const [feedback, setFeedback] = useState('将指针移入、按下按钮，或使用 Tab 检查焦点状态。');
  const types = [
    ['primary', '主按钮'],
    ['default', '次按钮'],
    ['dashed', '虚线按钮'],
    ['text', '文本按钮'],
    ['link', '链接按钮'],
  ] as const;
  return (
    <>
      <div className={styles.cards}>
        {types.map(([type, label]) => (
          <article className={styles.card} key={type}>
            <h3>{label}</h3>
            <Button type={type} onClick={() => setFeedback(`已触发${label}。`)}>
              {label}
            </Button>
            <code>type="{type}"</code>
          </article>
        ))}
        <article className={styles.card}>
          <h3>危险操作</h3>
          <Button danger onClick={() => setFeedback('危险样式示例。真实删除请使用上方确认示例。')}>
            删除任务
          </Button>
          <code>danger</code>
        </article>
        <article className={styles.card}>
          <h3>危险主按钮</h3>
          <Button
            type="primary"
            danger
            onClick={() => setFeedback('危险主按钮样式示例。真实删除请使用上方确认示例。')}
          >
            删除任务
          </Button>
          <code>type="primary" danger</code>
        </article>
        <article className={styles.card}>
          <h3>不可用</h3>
          <Button disabled>提交审批</Button>
          <p>缺少必填信息，补全后可提交。</p>
        </article>
        <article className={styles.card}>
          <h3>加载中</h3>
          <Button type="primary" loading>
            正在提交
          </Button>
          <p>等待操作完成，防止重复执行。</p>
        </article>
      </div>
      <div className={styles.example}>
        <h3>尺寸与组合</h3>
        <div className={styles.buttonRow}>
          <Button type="primary" size="small" onClick={() => setFeedback('小尺寸按钮：24px。')}>
            小按钮
          </Button>
          <Button type="primary" onClick={() => setFeedback('默认按钮：32px。')}>
            默认按钮
          </Button>
          <Button type="primary" size="large" onClick={() => setFeedback('大尺寸按钮：40px。')}>
            大按钮
          </Button>
          <Button
            type="primary"
            icon={<Check width={16} height={16} />}
            aria-label="确认选择"
            onClick={() => setFeedback('已确认选择。')}
          />
          <Button
            type="primary"
            shape="circle"
            icon={<Plus width={16} height={16} />}
            aria-label="圆形按钮创建任务"
            onClick={() => setFeedback('已触发圆形按钮。')}
          />
        </div>
      </div>
      <output className={styles.feedback} aria-live="polite">
        {feedback}
      </output>
    </>
  );
}

function FloatVariants() {
  const [feedback, setFeedback] = useState('点击不同变体体验操作反馈。');
  return (
    <>
      <div className={styles.cards}>
        {(['default', 'primary'] as const).flatMap((type) =>
          (['circle', 'square'] as const).map((shape) => (
            <article className={styles.card} key={type + shape}>
              <h3>
                {type === 'primary' ? '品牌色' : '默认'} · {shape === 'circle' ? '圆形' : '方形'}
              </h3>
              <FloatButton
                className={styles.staticFloat!}
                type={type}
                shape={shape}
                icon={<Info width={24} height={24} />}
                tooltip="查看帮助"
                aria-label={`${type} ${shape} 查看帮助`}
                onClick={() =>
                  setFeedback(`已触发${shape === 'circle' ? '圆形' : '方形'}帮助入口。`)
                }
              />
              <code>
                type="{type}" · shape="{shape}"
              </code>
            </article>
          )),
        )}
        <article className={styles.card}>
          <h3>交互状态</h3>
          <p>默认、悬停、按下与键盘焦点直接在示例中体验。</p>
          <p>
            FloatButton 不提供通用 disabled / loading
            参数。无权限操作应隐藏入口；异步操作需由业务层防重并明确反馈。
          </p>
        </article>
      </div>
      <output className={styles.feedback} aria-live="polite">
        {feedback}
      </output>
    </>
  );
}

const buttonProps = [
  [
    'type',
    'primary / default / dashed / text / link',
    '选择操作层级；同一操作区域保留一个主按钮。',
  ],
  ['icon', 'ReactNode', '使用 Lucide 16px 图标，图文间距 8px。'],
  ['loading / disabled', 'boolean', '加载显示等待反馈；禁用时补充不可用原因。'],
  ['size', 'small / middle / large', '24 / 32 / 40px，默认 middle。'],
  ['danger / block', 'boolean', '危险语义与撑满容器宽度。'],
  [
    'onClick / htmlType',
    '事件回调 / button、submit、reset',
    '表单提交设置 htmlType="submit"；跳转使用真实 href。',
  ],
];
const floatProps = [
  ['type / shape', 'default、primary / circle、square', '定义视觉层级和轮廓。'],
  ['icon / tooltip', 'ReactNode / ReactNode', '图标 24px，纯图标入口提供 aria-label。'],
  ['Group.trigger', 'click / hover', '本系统默认 click，兼顾触屏和键盘。'],
  [
    'Group.open / onOpenChange',
    'boolean / (open) => void',
    '受控展开状态；支持业务层关闭与 Esc 收起。',
  ],
  [
    'BackTop.target / visibilityHeight',
    '滚动容器函数 / number',
    '绑定真实滚动容器；滚动超过阈值后显示。',
  ],
  ['onClick', '事件回调', '执行全局辅助操作，避免替代页面内主操作。'],
];

export default function GeneralComponentPage({ kind }: { kind: Kind }) {
  const [theme] = React.useState(createTheme);
  const isButton = kind === 'button';
  const code = isButton
    ? `import { Button } from 'antd';\nimport { Plus } from 'lucide-react';\n\n<Button type="primary" loading={saving}\n  icon={<Plus width={16} height={16} />}\n  onClick={handleCreate}>创建任务</Button>\n<Button onClick={handleCancel}>取消</Button>`
    : `import { FloatButton } from 'antd';\nimport { Plus, Info } from 'lucide-react';\n\n<FloatButton.Group type="primary" trigger="click" open={open}\n  onOpenChange={setOpen} icon={<Plus width={24} height={24} />}>\n  <FloatButton icon={<Info width={24} height={24} />}\n    tooltip="帮助中心" aria-label="帮助中心" onClick={openHelp} />\n</FloatButton.Group>`;
  return (
    <ConfigProvider theme={theme} button={{ autoInsertSpace: false }}>
      <div className={styles.page}>
        <section className="section" id="use-cases">
          <h2>使用场景</h2>
          <div className={styles.cards}>
            {(isButton
              ? [
                  ['主要操作', '创建、保存、提交等即时操作，一处任务区域只设置一个主按钮。'],
                  [
                    '辅助与危险操作',
                    '取消、导出使用次级按钮；删除等不可逆操作明确影响并增加确认。',
                  ],
                ]
              : [
                  [
                    '全局辅助入口',
                    '帮助、客服、返回顶部等跨页面辅助功能，固定于页面边缘。浅色背景下使用品牌色主按钮突出入口，展开后的辅助操作使用白底黑色图标。',
                  ],
                  [
                    '位置与避让',
                    '默认距右侧与底部 24px，按钮组间距 12px；避让固定底栏、弹窗和移动端安全区。',
                  ],
                ]
            ).map(([title, text]) => (
              <article className={styles.card} key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>
        <section className="section" id="interactive">
          <h2>交互示例</h2>
          {isButton ? <ButtonExamples /> : <FloatExamples />}
        </section>
        <section className="section" id="variants">
          <h2>状态与变体</h2>
          {isButton ? <ButtonVariants /> : <FloatVariants />}
        </section>
        <section className="section" id="tokens">
          <h2>Token</h2>
          <TokenList kind={kind} />
        </section>
        <section className="section" id="development">
          <h2>开发用法</h2>
          <p>
            使用 Ant Design 原生 API；在应用入口通过 ConfigProvider 映射 Next Design System Token。
          </p>
          <pre className={styles.code}>
            <code>{code}</code>
          </pre>
          <div className={styles.props}>
            {(isButton ? buttonProps : floatProps).map(([name, type, text]) => (
              <article className={styles.prop} key={name}>
                <h3>
                  <code>{name}</code>
                </h3>
                <code>{type}</code>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </ConfigProvider>
  );
}
