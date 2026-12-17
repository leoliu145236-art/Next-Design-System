import { useState } from 'react';
import { ConfigProvider, Mentions } from 'antd';
import shared from './DividerPage.module.css';
import styles from './MentionsPage.module.css';

const people = [
  { value: '张工', label: '张工 · 设备运维' },
  { value: '李经理', label: '李经理 · 项目负责人' },
  { value: '王工', label: '王工 · 现场支持' },
];

const code = `import { useState } from 'react';
import { Mentions } from 'antd';

const people = [
  { value: '张工', label: '张工 · 设备运维' },
  { value: '李经理', label: '李经理 · 项目负责人' },
];

function TaskComment() {
  const [value, setValue] = useState('');
  return (
    <Mentions
      aria-label="任务评论"
      value={value}
      onChange={setValue}
      prefix="@"
      options={people}
      placeholder="输入 @ 提及协作成员"
      rows={3}
    />
  );
}

// 提交前依据业务成员 ID 解析提及对象，避免仅依赖显示名称。`;

export default function MentionsPage() {
  const [value, setValue] = useState('');
  const mentions = Mentions.getMentions(value);

  return (
    <ConfigProvider
      theme={{ token: { colorPrimary: 'var(--color-primary)', colorError: 'var(--color-error)' } }}
    >
      <div className={shared.page}>
        <section className="section" id="use-cases">
          <h2>使用场景</h2>
          <p className="sectionLead">在评论或协作消息中定位具体成员，让通知对象与正文保持关联。</p>
          <div className={shared.cards}>
            <article>
              <h3>任务协作</h3>
              <p>在处理记录中 @ 负责人，明确待跟进的人。</p>
            </article>
            <article>
              <h3>工单讨论</h3>
              <p>把相关运维人员加入上下文，便于后续通知。</p>
            </article>
            <article>
              <h3>团队公告</h3>
              <p>需要群组提及时可扩展候选项，并由业务权限控制范围。</p>
            </article>
          </div>
          <p className={shared.note}>
            提及用于编辑正文中的成员引用；只选择负责人时使用普通选择器。
          </p>
        </section>

        <section className="section" id="interactive">
          <h2>交互示例</h2>
          <p className="sectionLead">
            输入 @ 查看成员候选，继续输入名称筛选，选中后可接着编写评论。
          </p>
          <div className={styles.preview}>
            <label className={styles.field} htmlFor="task-mentions">
              任务评论
            </label>
            <Mentions
              id="task-mentions"
              aria-label="任务评论"
              className={styles.editor ?? ''}
              value={value}
              onChange={setValue}
              prefix="@"
              options={people}
              placeholder="输入 @ 提及协作成员"
              rows={3}
            />
            <output className={styles.feedback} aria-live="polite">
              {mentions.length
                ? `已提及：${mentions.map((item) => item.value).join('、')}`
                : '尚未提及成员'}
            </output>
          </div>
          <p className={shared.note}>
            候选列表支持键盘方向键与回车选择；正文和提及名单会随着输入同步变化。
          </p>
        </section>

        <section className="section" id="variants">
          <h2>状态与变体</h2>
          <p className="sectionLead">根据评论长度选择行数；禁用和校验状态要清楚传达是否可编辑。</p>
          <div className={styles.variants}>
            <article>
              <h3>基础提及</h3>
              <p>单一 @ 前缀，适合成员协作消息。</p>
              <Mentions
                aria-label="基础提及"
                className={styles.editor ?? ''}
                options={people}
                placeholder="输入 @ 选择成员"
                rows={2}
              />
            </article>
            <article>
              <h3>多行内容</h3>
              <p>较长的任务说明留出完整的编辑空间。</p>
              <Mentions
                aria-label="多行提及"
                className={styles.editor ?? ''}
                options={people}
                placeholder="描述问题并 @ 相关成员"
                rows={4}
              />
            </article>
            <article>
              <h3>禁用状态</h3>
              <p>已归档的讨论仅供阅读。</p>
              <Mentions
                aria-label="禁用提及"
                className={styles.editor ?? ''}
                options={people}
                defaultValue="@张工 已完成处理。"
                disabled
                rows={2}
              />
            </article>
            <article>
              <h3>错误状态</h3>
              <p>提交失败时用错误边框与说明定位问题。</p>
              <Mentions
                aria-label="错误提及"
                className={styles.editor ?? ''}
                options={people}
                status="error"
                defaultValue="请 @负责人 跟进"
                rows={2}
              />
              <span className={styles.errorText}>请从候选列表选择有效成员。</span>
            </article>
          </div>
        </section>

        <section className="section" id="tokens">
          <h2>Token</h2>
          <p className="sectionLead">输入区域沿用表单字段 Token，候选浮层和错误提示使用语义色。</p>
          <div className={shared.tokens}>
            <div>
              <code>--input-border</code>
              <span>默认边框</span>
              <code>colorBorder</code>
            </div>
            <div>
              <code>--input-border-hover</code>
              <span>悬停边框</span>
              <code>hoverBorderColor</code>
            </div>
            <div>
              <code>--input-border-focus</code>
              <span>焦点边框</span>
              <code>activeBorderColor</code>
            </div>
            <div>
              <code>--input-shadow-focus</code>
              <span>焦点外发光</span>
              <code>activeShadow</code>
            </div>
            <div>
              <code>--color-bg-container</code>
              <span>编辑区域背景</span>
              <code>colorBgContainer</code>
            </div>
            <div>
              <code>--color-primary-bg</code>
              <span>候选项高亮背景</span>
              <code>optionActiveBg</code>
            </div>
            <div>
              <code>--color-error</code>
              <span>错误边框与说明</span>
              <code>colorError</code>
            </div>
          </div>
        </section>

        <section className="section" id="development">
          <h2>开发用法</h2>
          <p className="sectionLead">
            用 options 提供候选，value 与 onChange 保存正文；提交时解析并校验提及对象。
          </p>
          <pre className={shared.code}>
            <code>{code}</code>
          </pre>
          <p className={shared.note}>
            候选来自接口时应限制可提及范围，并处理同名成员与成员离职后的标识映射。
          </p>
        </section>
      </div>
    </ConfigProvider>
  );
}
