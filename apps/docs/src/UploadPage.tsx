import { useState } from 'react';
import { Button, ConfigProvider, Progress, Upload } from 'antd';
import type { UploadFile, UploadProps } from 'antd';
import { InboxOutlined, UploadOutlined } from '@ant-design/icons';
import zhCN from 'antd/locale/zh_CN';
import shared from './DividerPage.module.css';
import styles from './UploadPage.module.css';

const mockRequest: NonNullable<UploadProps['customRequest']> = (options) => {
  let percent = 0;
  const timer = window.setInterval(() => {
    percent = Math.min(percent + 12, 100);
    options.onProgress?.({ percent });
    if (percent === 100) {
      window.clearInterval(timer);
      options.onSuccess?.({ ok: true });
    }
  }, 120);
  return { abort: () => window.clearInterval(timer) };
};

const statusExamples: UploadFile[] = [
  { uid: 'upload-done', name: '设备巡检记录.xlsx', status: 'done', percent: 100, size: 286720 },
  {
    uid: 'upload-error',
    name: '网关配置清单.csv',
    status: 'error',
    percent: 68,
    size: 49152,
    error: { message: '网络连接中断' },
  },
];

const code = `import { Upload } from 'antd';
import type { UploadProps } from 'antd';
import { InboxOutlined } from '@ant-design/icons';

const mockRequest: NonNullable<UploadProps['customRequest']> = (options) => {
  // 将此处替换为真实上传请求，并通过回调同步进度与结果
  options.onProgress?.({ percent: 50 });
  options.onSuccess?.({ ok: true });
};

function FileUpload() {
  return (
    <Upload.Dragger
      name="file"
      multiple
      accept=".pdf,.png,.jpg,.xlsx"
      customRequest={mockRequest}
      onChange={({ file, fileList }) => {
        console.log(file.name, file.status, fileList);
      }}
    >
      <p><InboxOutlined /></p>
      <p>点击或拖拽文件到此区域上传</p>
      <p>支持 PDF、PNG、JPG、XLSX，单个文件不超过 20 MB</p>
    </Upload.Dragger>
  );
}`;

export default function UploadPage() {
  const [fileList, setFileList] = useState<UploadFile[]>([]);
  const readColor = (name: string) =>
    getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  const uploadTheme = {
    colorPrimary: readColor('--color-primary'),
    colorPrimaryHover: readColor('--color-primary-hover'),
    colorPrimaryBorder: readColor('--color-primary-border'),
    colorBorder: readColor('--color-border'),
    colorFillAlter: readColor('--color-fill-quaternary'),
    colorTextHeading: readColor('--color-text'),
    colorTextDescription: readColor('--color-text-secondary'),
    colorTextDisabled: readColor('--control-text-disabled'),
    colorError: readColor('--color-error'),
    colorSuccess: readColor('--color-success'),
    colorIcon: readColor('--color-icon-secondary'),
    colorBgContainer: readColor('--color-bg-container'),
    colorBgElevated: readColor('--color-bg-elevated'),
    borderRadiusLG: 8,
  };

  const draggerProps: UploadProps = {
    name: 'file',
    multiple: true,
    accept: '.pdf,.png,.jpg,.xlsx',
    maxCount: 5,
    fileList,
    customRequest: mockRequest,
    onChange: ({ fileList: nextList }) => setFileList(nextList),
  };

  return (
    <ConfigProvider locale={zhCN} theme={{ token: uploadTheme }}>
      <div className={`${shared.page} ${styles.page}`}>
        <section className="section" id="use-cases">
          <h2>使用场景</h2>
          <p className="sectionLead">
            上传组件用于将本地文件提交到业务系统，并清楚反馈格式要求、进度和处理结果。
          </p>
          <div className={shared.cards}>
            <article>
              <h3>表单附件</h3>
              <p>上传合同、巡检记录或配置文件，并与当前业务记录关联。</p>
            </article>
            <article>
              <h3>批量导入</h3>
              <p>接受表格或压缩包，说明模板、格式限制和最大文件数量。</p>
            </article>
            <article>
              <h3>图片与资料</h3>
              <p>上传设备照片或证明材料；需要预览时选择图片列表样式。</p>
            </article>
          </div>
          <p className={shared.note}>
            上传前说明支持的文件类型、大小和数量；敏感文件应明确权限、保留周期及失败后的处理方式。
          </p>
        </section>

        <section className="section" id="interactive">
          <h2>交互示例</h2>
          <p className="sectionLead">
            尝试点击或拖拽文件；示例在本地模拟上传进度，不会将文件发送到服务器。
          </p>
          <div className={styles.demo}>
            <Upload.Dragger {...draggerProps} className={styles.dragger ?? ''}>
              <p className={styles.dragIcon}>
                <InboxOutlined />
              </p>
              <p className={styles.dragTitle}>点击或拖拽文件到此区域上传</p>
              <p className={styles.dragHint}>
                支持 PDF、PNG、JPG、XLSX，最多 5 个文件，单个文件不超过 20 MB
              </p>
            </Upload.Dragger>
            <div className={styles.demoFooter}>
              <span>{fileList.length ? `已添加 ${fileList.length} 个文件` : '尚未选择文件'}</span>
              <Button onClick={() => setFileList([])} disabled={fileList.length === 0}>
                清空列表
              </Button>
            </div>
          </div>
          <p className={shared.note}>
            校验文件格式与大小后再开始上传；上传完成后保留文件名和状态，失败时提供重试或移除入口。
          </p>
        </section>

        <section className="section" id="variants">
          <h2>状态与变体</h2>
          <p className="sectionLead">
            根据文件类型、上传方式和任务结果，选择按钮、拖拽区域或图片列表。
          </p>
          <div className={styles.variants}>
            <article>
              <h3>按钮上传</h3>
              <p>适合表单中的单个附件，入口紧凑且不占用额外区域。</p>
              <Upload customRequest={mockRequest} showUploadList={false}>
                <Button icon={<UploadOutlined />}>选择文件</Button>
              </Upload>
            </article>
            <article>
              <h3>拖拽上传</h3>
              <p>适合批量文件；保持操作提示、支持格式和限制说明可见。</p>
              <Upload.Dragger
                aria-label="拖拽上传示例"
                customRequest={mockRequest}
                accept=".pdf,.png,.jpg"
                maxCount={3}
                showUploadList={false}
                className={styles.compactDragger ?? ''}
              >
                <p className={styles.compactIcon}>
                  <InboxOutlined />
                </p>
                <p>点击或拖拽文件</p>
                <p className={styles.muted}>支持 PDF、PNG、JPG</p>
              </Upload.Dragger>
            </article>
            <article>
              <h3>上传进度</h3>
              <p>处理中显示明确进度；任务时间较长时保留取消入口。</p>
              <Progress percent={64} status="active" />
            </article>
            <article>
              <h3>成功与失败</h3>
              <p>成功状态可查看或移除；失败时说明原因并允许重新上传。</p>
              <Upload
                fileList={statusExamples}
                showUploadList={{ showPreviewIcon: false, showRemoveIcon: false }}
              />
            </article>
            <article>
              <h3>禁用状态</h3>
              <p>提交中或无上传权限时禁用入口，并保留原因说明。</p>
              <div>
                <Upload disabled>
                  <Button disabled icon={<UploadOutlined />}>
                    暂不可上传
                  </Button>
                </Upload>
                <span className={styles.muted}>当前账号没有文件上传权限。</span>
              </div>
            </article>
          </div>
        </section>

        <section className="section" id="tokens">
          <h2>Token</h2>
          <p className="sectionLead">
            上传区域和文件列表沿用全局语义颜色；拖拽强调、边框和结果状态使用对应反馈 Token。
          </p>
          <div className={shared.tokens}>
            <div>
              <code>--color-fill-quaternary</code>
              <span>拖拽区域背景</span>
              <code>colorFillAlter</code>
            </div>
            <div>
              <code>--color-border</code>
              <span>默认虚线边框</span>
              <code>colorBorder</code>
            </div>
            <div>
              <code>--color-primary-hover</code>
              <span>拖拽悬停边框</span>
              <code>colorPrimaryHover</code>
            </div>
            <div>
              <code>--color-primary</code>
              <span>上传图标与进度强调</span>
              <code>colorPrimary</code>
            </div>
            <div>
              <code>--color-text</code>
              <span>拖拽标题</span>
              <code>colorTextHeading</code>
            </div>
            <div>
              <code>--color-text-secondary</code>
              <span>格式与辅助说明</span>
              <code>colorTextDescription</code>
            </div>
            <div>
              <code>--color-success</code>
              <span>上传成功状态</span>
              <code>colorSuccess</code>
            </div>
            <div>
              <code>--color-error</code>
              <span>上传失败状态</span>
              <code>colorError</code>
            </div>
            <div>
              <code>--color-icon-secondary</code>
              <span>列表操作图标</span>
              <code>colorIcon</code>
            </div>
            <div>
              <code>--radius-lg</code>
              <span>拖拽区域圆角</span>
              <code>borderRadiusLG</code>
            </div>
          </div>
        </section>

        <section className="section" id="development">
          <h2>开发用法</h2>
          <p className="sectionLead">
            用 customRequest 接入上传服务，并通过 onChange 统一管理文件状态。
          </p>
          <pre className={shared.code}>
            <code>{code}</code>
          </pre>
          <p className={shared.note}>
            在 beforeUpload 中校验类型、大小和业务条件；服务端返回文件标识后再提交业务表单。处理
            onRemove、重试、取消和重复提交，避免仅凭前端文件名判断上传成功。
          </p>
        </section>
      </div>
    </ConfigProvider>
  );
}
