import { useState } from 'react';
import { Button, ConfigProvider, Segmented, Steps, Switch } from 'antd';
import shared from './DividerPage.module.css';
import styles from './StepsPage.module.css';

type Direction = 'horizontal' | 'vertical';

const steps = [
  { title: '基本信息', description: '填写设备与所属项目' },
  { title: '参数配置', description: '设置网络与运行参数' },
  { title: '确认提交', description: '核对并提交配置' },
];

const code = `import { useState } from 'react';
import { Steps, Button } from 'antd';

const items = [
  { title: '基本信息', description: '填写设备与所属项目' },
  { title: '参数配置', description: '设置网络与运行参数' },
  { title: '确认提交', description: '核对并提交配置' },
];

function SetupFlow() {
  const [current, setCurrent] = useState(0);
  return (
    <>
      <Steps current={current} items={items} />
      <div>{/* 渲染当前步骤的业务内容 */}</div>
      <Button disabled={current === 0} onClick={() => setCurrent(current - 1)}>上一步</Button>
      <Button type="primary" onClick={() => setCurrent(Math.min(current + 1, items.length))}>
        {current === items.length - 1 ? '提交' : '下一步'}
      </Button>
    </>
  );
}

// 带字段校验、暂存与提交的分步表单，使用项目中的 StepsForm 模板。`;

export default function StepsPage() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState<Direction>('horizontal');
  const [error, setError] = useState(false);
  const finished = current === steps.length;
  const goTo = (step: number) => {
    setCurrent(step);
    setError(false);
  };

  return (
    <div className={shared.page}>
      <section className="section" id="use-cases">
        <h2>使用场景</h2>
        <p className="sectionLead">
          步骤条表达有顺序的任务阶段，帮助用户识别已完成、正在进行和待处理的步骤。
        </p>
        <div className={shared.cards}>
          <article>
            <h3>分步配置</h3>
            <p>设备接入、参数配置和提交确认有明确先后关系时，展示当前阶段。</p>
          </article>
          <article>
            <h3>分步表单</h3>
            <p>较长的填写任务拆分为多个阶段；需要独立校验和暂存时使用 StepsForm 模板。</p>
          </article>
          <article>
            <h3>流程进度</h3>
            <p>审批或开通流程可只读展示各阶段，当前阶段与错误阶段需明确区分。</p>
          </article>
        </div>
        <p className={shared.note}>只有单个操作或没有固定顺序的内容，不需要使用步骤条。</p>
      </section>

      <section className="section" id="interactive">
        <h2>交互示例</h2>
        <p className="sectionLead">
          切换方向，使用按钮推进或返回；打开错误状态可观察当前步骤的反馈。
        </p>
        <div className={styles.controls}>
          <div>
            排列方向{' '}
            <Segmented
              aria-label="步骤条排列方向"
              value={direction}
              onChange={(value) => setDirection(value as Direction)}
              options={[
                { label: '横向', value: 'horizontal' },
                { label: '纵向', value: 'vertical' },
              ]}
            />
          </div>
          <div className={styles.switchLabel}>
            当前步骤错误{' '}
            <Switch
              aria-label="当前步骤错误"
              checked={error}
              disabled={finished}
              onChange={setError}
            />
          </div>
        </div>
        <ConfigProvider
          theme={{
            token: { colorPrimary: 'var(--color-primary)', colorError: 'var(--color-error)' },
          }}
        >
          <div
            className={`${styles.preview} ${direction === 'vertical' ? styles.verticalPreview : ''}`}
          >
            <div className={styles.stepsWrap}>
              <Steps
                direction={direction}
                current={current}
                status={error && !finished ? 'error' : 'process'}
                items={steps}
              />
            </div>
            <div className={styles.stage}>
              <span className={styles.eyebrow}>设备接入流程</span>
              <h3>{finished ? '配置完成' : steps[current]?.title}</h3>
              <p>
                {finished
                  ? '三个步骤均已完成，可继续查看设备详情。'
                  : error
                    ? '当前步骤存在待修正内容，请处理后继续。'
                    : steps[current]?.description}
              </p>
              <div className={styles.actions}>
                <Button
                  disabled={current === 0}
                  onClick={() => goTo(finished ? steps.length - 1 : current - 1)}
                >
                  上一步
                </Button>
                {!finished && (
                  <Button
                    type="primary"
                    className={styles.primaryAction ?? ''}
                    disabled={error}
                    onClick={() => goTo(current + 1)}
                  >
                    {current === steps.length - 1 ? '提交' : '下一步'}
                  </Button>
                )}
              </div>
            </div>
          </div>
        </ConfigProvider>
        <p className={shared.note}>
          步骤条本身仅展示状态，不响应点击。只能通过“上一步”“下一步”推进或返回；示例以开关模拟错误，实际项目中应由业务校验结果控制。
        </p>
      </section>

      <section className="section" id="variants">
        <h2>状态与变体</h2>
        <p className="sectionLead">
          根据步骤数量和说明长度选择方向；完成、进行中、等待与错误使用各自的状态语义。
        </p>
        <ConfigProvider
          theme={{
            token: { colorPrimary: 'var(--color-primary)', colorError: 'var(--color-error)' },
          }}
        >
          <div className={styles.variants}>
            <article>
              <h3>横向 · 标准</h3>
              <p>步骤较少且标题简短，当前步骤以主题色强调。</p>
              <Steps
                current={1}
                items={[{ title: '创建' }, { title: '配置' }, { title: '完成' }]}
              />
            </article>
            <article>
              <h3>纵向 · 带说明</h3>
              <p>阶段较多或说明较长时，逐项展开便于阅读。</p>
              <Steps
                direction="vertical"
                current={1}
                items={[
                  { title: '创建任务', description: '填写任务信息' },
                  { title: '配置规则', description: '设置执行条件' },
                  { title: '确认提交', description: '核对配置内容' },
                  { title: '执行完成', description: '查看处理结果' },
                ]}
              />
            </article>
            <article>
              <h3>错误状态</h3>
              <p>当前阶段校验失败时用错误色提示，修正后才继续。</p>
              <Steps
                current={1}
                status="error"
                items={[{ title: '创建' }, { title: '配置' }, { title: '完成' }]}
              />
            </article>
            <article>
              <h3>小尺寸</h3>
              <p>辅助区中的短流程可缩小尺寸，但仍保留完整状态。</p>
              <Steps
                size="small"
                current={1}
                items={[{ title: '创建' }, { title: '配置' }, { title: '完成' }]}
              />
            </article>
          </div>
        </ConfigProvider>
      </section>

      <section className="section" id="tokens">
        <h2>Token</h2>
        <p className="sectionLead">
          步骤图标与连接线跟随主题及状态语义色，文字遵循设计系统的文本层级。
        </p>
        <div className={shared.tokens}>
          <div>
            <code>--color-primary</code>
            <span>当前步骤标题与圆点、已完成对勾</span>
            <code>colorPrimary / process / finish</code>
          </div>
          <div>
            <code>--color-primary-bg</code>
            <span>已完成步骤的浅蓝圆底</span>
            <code>finish icon background</code>
          </div>
          <div>
            <code>--color-error</code>
            <span>错误步骤</span>
            <code>colorError</code>
          </div>
          <div>
            <code>--color-text</code>
            <span>默认步骤标题</span>
            <code>colorText</code>
          </div>
          <div>
            <code>--color-text-secondary</code>
            <span>步骤说明</span>
            <code>colorTextDescription</code>
          </div>
          <div>
            <code>--color-border-secondary</code>
            <span>等待步骤连接线</span>
            <code>tailColor</code>
          </div>
          <div>
            <code>--space-lg</code>
            <span>步骤条与内容区间距 · 24px</span>
            <code>layout gap</code>
          </div>
        </div>
      </section>

      <section className="section" id="development">
        <h2>开发用法</h2>
        <p className="sectionLead">
          使用 Steps 的 items 描述阶段，current 控制位置；状态来自业务流程或字段校验。
        </p>
        <pre className={shared.code}>
          <code>{code}</code>
        </pre>
        <p className={shared.note}>
          纯流程指示用 <code>Steps</code>；包含多步字段、独立校验和暂存的表单按项目模板实现{' '}
          <code>StepsForm</code>，不要在其上方再叠加一套步骤进度。
        </p>
      </section>
    </div>
  );
}
