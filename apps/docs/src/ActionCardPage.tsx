import { useState } from 'react';
import { ActionCard } from '@next-design-system/ui';
import { Button, Tooltip, message } from 'antd';
import {
  ArrowRight,
  Bell,
  CloudUpload,
  Download,
  ExternalLink,
  Info,
  Settings,
} from './vendor/lucide/index.mjs';
import shared from './DividerPage.module.css';
import styles from './ActionCardPage.module.css';

const code = `import { ActionCard } from '@next-design-system/ui';
import { CloudUpload } from 'lucide-react';

<ActionCard
  title="导入项目数据"
  description="支持 Excel 模板导入"
  icon={<CloudUpload size={20} />}
  secondaryAction={{ label: '下载模板', onClick: downloadTemplate }}
  action="开始导入"
  onAction={startImport}
/>`;

export default function ActionCardPage() {
  const [loading, setLoading] = useState({ alert: false, import: false, config: false });
  const [messageApi, contextHolder] = message.useMessage();

  function runAction(card: keyof typeof loading, label: string) {
    setLoading((current) => ({ ...current, [card]: true }));
    window.setTimeout(() => {
      setLoading((current) => ({ ...current, [card]: false }));
      void messageApi.success(`${label}已完成`);
    }, 900);
  }

  return (
    <>
      {contextHolder}
      <section className="section" id="interactive">
        <h2>交互示例</h2>
        <p className="sectionLead">
          动作卡片可以突出待办信息，也可以把相关任务和操作组合在同一容器中。
        </p>
        <div className={styles.examples}>
          <ActionCard
            layout="metric"
            title="待处理告警"
            value="12 条"
            description="其中 2 条已超时"
            action="查看告警"
            actionIcon={<Bell />}
            onAction={() => runAction('alert', '告警列表')}
            loading={loading.alert}
          />
          <ActionCard
            layout="metric"
            title="报告生成"
            value="已暂停"
            description="当前没有可执行的生成任务"
            action="查看设置"
            actionIcon={<Settings />}
            disabled
          />
        </div>

        <h3 className={styles.subheading}>任务操作组合</h3>
        <div className={styles.container}>
          <div className={styles.dividedRow}>
            <ActionCard
              layout="task"
              className={styles.row}
              title="导入项目数据"
              icon={<CloudUpload width={20} height={20} />}
              description={
                <Tooltip title="使用模板整理项目数据后再导入">
                  <Info width={14} height={14} />
                </Tooltip>
              }
              secondaryAction={{
                label: '下载模板',
                icon: <Download />,
                onClick: () => runAction('import', '模板下载'),
              }}
              action="开始导入"
              actionIcon={<ArrowRight />}
              onAction={() => runAction('import', '数据导入')}
              loading={loading.import}
            />
          </div>
          <div className={styles.dividedRow}>
            <ActionCard
              layout="task"
              className={styles.row}
              title="配置通知规则"
              description={
                <Tooltip title="管理项目通知的触发条件">
                  <Info width={14} height={14} />
                </Tooltip>
              }
              action="去配置"
              actionIcon={<ExternalLink />}
              onAction={() => runAction('config', '通知规则配置')}
              loading={loading.config}
            />
          </div>
        </div>
        <Button
          size="middle"
          className={styles.replay ?? ''}
          onClick={() => setLoading({ alert: false, import: false, config: false })}
        >
          重置示例
        </Button>
      </section>

      <section className="section" id="guidance">
        <h2>使用建议</h2>
        <p className="sectionLead">
          动作卡片可组合图标、标题、帮助说明和一个或多个操作。主次操作都由按钮触发；同一容器中的卡片适合承载关联任务。
        </p>
      </section>

      <section className="section" id="development">
        <h2>开发用法</h2>
        <p className="sectionLead">
          通过 <code>onAction</code> 处理主操作，使用 <code>secondaryAction</code> 提供次操作，并用{' '}
          <code>loading</code> 和 <code>disabled</code> 表达当前状态。
        </p>
        <pre className={shared.code}>
          <code>{code}</code>
        </pre>
      </section>
    </>
  );
}
