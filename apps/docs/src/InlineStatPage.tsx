import { InlineStat } from '@next-design-system/ui';
import type { InlineStatItem } from '@next-design-system/ui';
import { EyeOutlined, ExportOutlined, LinkOutlined, MailOutlined } from '@ant-design/icons';
import shared from './DividerPage.module.css';
import styles from './InlineStatPage.module.css';

const items: InlineStatItem[] = [
  {
    label: '发送量',
    icon: <MailOutlined />,
    iconTone: 'positive',
    value: '1,121',
    trend: { value: '0.5%', direction: 'up', tone: 'positive' },
    description: '104 封邮件',
  },
  {
    label: '打开率',
    icon: <EyeOutlined />,
    iconTone: 'negative',
    value: '83.04%',
    trend: { value: '1.7%', direction: 'down', tone: 'negative' },
    description: '33 次打开',
  },
  {
    label: '点击率',
    icon: <LinkOutlined />,
    iconTone: 'negative',
    value: '2.40%',
    trend: { value: '2.3%', direction: 'down', tone: 'negative' },
    description: '1 次点击',
  },
  {
    label: '点击通过率',
    icon: <ExportOutlined />,
    iconTone: 'positive',
    value: '2.55%',
    trend: { value: '1.0%', direction: 'up', tone: 'positive' },
    description: '15 次点击通过',
  },
];

const code = `import { InlineStat } from '@next-design-system/ui';
import { MailOutlined, EyeOutlined, LinkOutlined, ExportOutlined } from '@ant-design/icons';

<InlineStat items={[
  { label: '发送量', icon: <MailOutlined />, iconTone: 'positive', value: '1,121', description: '104 封邮件', trend: { value: '0.5%', direction: 'up', tone: 'positive' } },
  { label: '打开率', icon: <EyeOutlined />, iconTone: 'negative', value: '83.04%', description: '33 次打开', trend: { value: '1.7%', direction: 'down', tone: 'negative' } },
  { label: '点击率', icon: <LinkOutlined />, iconTone: 'negative', value: '2.40%', description: '1 次点击', trend: { value: '2.3%', direction: 'down', tone: 'negative' } },
  { label: '点击通过率', icon: <ExportOutlined />, iconTone: 'positive', value: '2.55%', description: '15 次点击通过', trend: { value: '1.0%', direction: 'up', tone: 'positive' } },
]} />`;

export default function InlineStatPage() {
  return (
    <>
      <section className="section" id="interactive">
        <h2>组件示例</h2>
        <p className="sectionLead">
          四项邮箱指标并列呈现。每项依次展示名称、主数值与趋势、补充数量。
        </p>
        <div className={styles.preview}>
          <InlineStat items={items} />
        </div>
      </section>
      <section className="section" id="development">
        <h2>开发用法</h2>
        <p className="sectionLead">
          通过 <code>items</code> 传入指标数据；<code>iconTone</code> 与趋势的正负语义分别设置。
        </p>
        <pre className={shared.code}>
          <code>{code}</code>
        </pre>
      </section>
    </>
  );
}
