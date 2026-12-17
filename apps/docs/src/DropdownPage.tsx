import { useState } from 'react';
import { Button, Dropdown, Segmented } from 'antd';
import type { MenuProps } from 'antd';
import {
  DownOutlined,
  MoreOutlined,
  EyeOutlined,
  EditOutlined,
  DeleteOutlined,
  CopyOutlined,
  InboxOutlined,
} from '@ant-design/icons';
import shared from './DividerPage.module.css';
import styles from './DropdownPage.module.css';

type TriggerMode = 'click' | 'hover';
type Placement = 'bottomLeft' | 'bottomRight' | 'topLeft';
type MenuStyle = 'text' | 'icon';

const code = `import { Dropdown, Button } from 'antd';
import { EyeOutlined, EditOutlined, MoreOutlined } from '@ant-design/icons';

const items = [
  { key: 'detail', icon: <EyeOutlined />, label: '查看详情' },
  { key: 'edit', icon: <EditOutlined />, label: '编辑配置' },
  { type: 'divider' },
  { key: 'delete', label: '删除设备', danger: true },
];

<Dropdown
  trigger={['click']}
  placement="bottomLeft"
  menu={{ items, onClick: ({ key }) => handleAction(key) }}
>
  <Button>
    更多操作 <DownOutlined />
  </Button>
</Dropdown>

// 纯图标触发按钮：32 × 32px，图标 16 × 16px
<Dropdown trigger={['click']} menu={{ items }}>
  <Button aria-label="打开快捷菜单" icon={<MoreOutlined />} />
</Dropdown>

// 复杂表单或需要持续展示的内容使用 Popover。`;

export default function DropdownPage() {
  const [trigger, setTrigger] = useState<TriggerMode>('click');
  const [placement, setPlacement] = useState<Placement>('bottomLeft');
  const [menuStyle, setMenuStyle] = useState<MenuStyle>('text');
  const [message, setMessage] = useState('选择菜单项后会显示操作反馈');
  const [open, setOpen] = useState(false);
  const menuItems: MenuProps['items'] = [
    {
      key: 'detail',
      ...(menuStyle === 'icon' && { icon: <EyeOutlined className={styles.menuIcon} /> }),
      label: '查看详情',
    },
    {
      key: 'edit',
      ...(menuStyle === 'icon' && { icon: <EditOutlined className={styles.menuIcon} /> }),
      label: '编辑配置',
    },
    { key: 'disabled', label: '暂不可用', disabled: true },
    { type: 'divider' },
    {
      key: 'delete',
      ...(menuStyle === 'icon' && { icon: <DeleteOutlined className={styles.menuIcon} /> }),
      label: '删除设备',
      danger: true,
    },
  ];
  const onMenuClick: MenuProps['onClick'] = ({ key }) => setMessage(`已选择操作：${key}`);

  return (
    <div className={shared.page}>
      <section className="section" id="use-cases">
        <h2>使用场景</h2>
        <p className="sectionLead">
          将少量次要操作或选项收纳在触发控件下方，点击或悬停后再展示，节省页面空间。
        </p>
        <div className={shared.cards}>
          <article>
            <h3>更多操作</h3>
            <p>将编辑、复制、归档等非主要操作放入按钮菜单，避免操作栏过长。</p>
          </article>
          <article>
            <h3>视图与筛选</h3>
            <p>收纳导出格式、排序方式或可选视图，选择后立即执行或更新页面。</p>
          </article>
          <article>
            <h3>层级选项</h3>
            <p>选项存在明确父子关系时使用级联菜单，逐层展开并保留路径。</p>
          </article>
        </div>
        <p className={shared.note}>
          菜单项应是短小、可执行的操作或选择；需要复杂表单和持续说明时使用 Popover。
        </p>
      </section>

      <section className="section" id="interactive">
        <h2>交互示例</h2>
        <p className="sectionLead">
          切换触发方式和弹出位置，使用“更多操作”查看菜单；禁用项不可选择。
        </p>
        <div className={styles.controls}>
          <div>
            触发方式{' '}
            <Segmented
              aria-label="触发方式"
              value={trigger}
              onChange={(value) => setTrigger(value as TriggerMode)}
              options={[
                { label: '点击', value: 'click' },
                { label: '悬停', value: 'hover' },
              ]}
            />
          </div>
          <div>
            弹出位置{' '}
            <Segmented
              aria-label="弹出位置"
              value={placement}
              onChange={(value) => setPlacement(value as Placement)}
              options={[
                { label: '左下', value: 'bottomLeft' },
                { label: '右下', value: 'bottomRight' },
                { label: '左上', value: 'topLeft' },
              ]}
            />
          </div>
          <div>
            菜单项样式{' '}
            <Segmented
              aria-label="菜单项样式"
              value={menuStyle}
              onChange={(value) => setMenuStyle(value as MenuStyle)}
              options={[
                { label: '纯文字', value: 'text' },
                { label: '图标＋文字', value: 'icon' },
              ]}
            />
          </div>
        </div>
        <div className={styles.preview}>
          <div className={styles.actionRow}>
            <Dropdown
              trigger={[trigger]}
              placement={placement}
              open={open}
              onOpenChange={setOpen}
              menu={{ items: menuItems, onClick: onMenuClick }}
            >
              <Button type="primary" aria-expanded={open}>
                更多操作 <DownOutlined />
              </Button>
            </Dropdown>
            <Dropdown
              trigger={[trigger]}
              placement="bottomLeft"
              menu={{
                items: [
                  {
                    key: 'rename',
                    ...(menuStyle === 'icon' && {
                      icon: <EditOutlined className={styles.menuIcon} />,
                    }),
                    label: '重命名',
                  },
                  {
                    key: 'copy',
                    ...(menuStyle === 'icon' && {
                      icon: <CopyOutlined className={styles.menuIcon} />,
                    }),
                    label: '复制链接',
                  },
                  {
                    key: 'archive',
                    ...(menuStyle === 'icon' && {
                      icon: <InboxOutlined className={styles.menuIcon} />,
                    }),
                    label: '归档',
                  },
                ],
                onClick: onMenuClick,
              }}
            >
              <Button
                className={styles.iconButton!}
                aria-label="打开快捷菜单"
                icon={<MoreOutlined />}
              />
            </Dropdown>
            <output className={styles.feedback}>{message}</output>
          </div>
          <p className={styles.hint}>
            当前触发：{trigger === 'click' ? '点击' : '悬停'} · 位置：{placement}
          </p>
        </div>
        <p className={shared.note}>
          鼠标、键盘焦点均可打开菜单；菜单关闭后焦点应回到触发控件。移动端优先使用点击触发。
        </p>
      </section>

      <section className="section" id="variants">
        <h2>状态与变体</h2>
        <p className="sectionLead">
          按菜单层级、选项状态和触发控件区分变体，确保每个菜单项的结果清楚可预期。
        </p>
        <div className={shared.cards}>
          <article>
            <h3>基础菜单</h3>
            <p>展示同级操作；菜单项可组合图标与文字，也支持危险操作样式、禁用项和分隔线。</p>
          </article>
          <article>
            <h3>级联菜单</h3>
            <p>用于有父子关系的层级选项；控制展开方向，避免层级过深。</p>
          </article>
          <article>
            <h3>按钮菜单</h3>
            <p>主按钮执行默认动作，旁侧箭头打开相关选项；主要操作保持可见。</p>
          </article>
        </div>
        <p className={shared.note}>
          点击、悬停与右键触发要结合设备能力选择；触屏设备不依赖 hover。
        </p>
      </section>

      <section className="section" id="tokens">
        <h2>Token</h2>
        <p className="sectionLead">
          弹出菜单沿用容器表面、边框、文本和悬停状态 Token，层级关系由间距与阴影表达。
        </p>
        <div className={shared.tokens}>
          <div>
            <code>--color-bg-container</code>
            <span>菜单面板背景</span>
            <code>colorBgElevated</code>
          </div>
          <div>
            <code>--color-border-secondary</code>
            <span>菜单边界</span>
            <code>colorBorder</code>
          </div>
          <div>
            <code>--color-text</code>
            <span>菜单项文字</span>
            <code>colorText</code>
          </div>
          <div>
            <code>--color-primary-bg-hover</code>
            <span>菜单项悬停背景</span>
            <code>itemHoverBg</code>
          </div>
          <div>
            <code>--radius-md</code>
            <span>弹出面板圆角</span>
            <code>borderRadiusLG</code>
          </div>
          <div>
            <code>--shadow</code>
            <span>菜单浮层阴影</span>
            <code>boxShadowSecondary</code>
          </div>
          <div>
            <code>32px / 16px</code>
            <span>纯图标按钮尺寸 / 图标尺寸</span>
            <code>Button / icon</code>
          </div>
        </div>
      </section>

      <section className="section" id="development">
        <h2>开发用法</h2>
        <p className="sectionLead">
          使用 Dropdown 包裹可交互触发器，通过 menu.items 声明菜单项与操作回调。
        </p>
        <pre className={shared.code}>
          <code>{code}</code>
        </pre>
        <p className={shared.note}>
          触发元素需能接收鼠标、焦点和点击事件；用 <code>open</code> 与 <code>onOpenChange</code>{' '}
          受控时，菜单项点击后的关闭行为仍按 Menu 处理。
        </p>
      </section>
    </div>
  );
}
