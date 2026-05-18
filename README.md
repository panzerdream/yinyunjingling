# 音韵精灵 🎵

**智能扒谱软件 - 支持音频/视频识别，自动生成五线谱和简谱！**

![项目截图](https://images.unsplash.com/photo-1465847899084-d164df4dedc6?w=800&h=400&fit=crop)

## ✨ 功能特性

- 📤 **文件上传**: 支持拖拽或点击上传音频和视频文件
- 🎼 **五线谱显示**: 自动生成标准五线谱（带符头、符干、加线）
- 🎵 **简谱显示**: 支持数字简谱显示
- 🔄 **视图切换**: 一键切换五线谱/简谱视图
- 📷 **图片导出**: 将乐谱导出为PNG图片
- 🎹 **MIDI导出**: 将识别结果导出为MIDI文件
- 🎶 **音频分析**: 使用Python后端进行音频分析（可选）
- 📁 **格式支持**: 
  - 音频: MP3, WAV, OGG, FLAC等
  - 视频: MP4, WebM, AVI, MOV等

## 🛠️ 技术栈

### 前端
- **React 18** + **TypeScript**
- **Vite** - 构建工具
- **VexFlow** - 乐谱渲染（当前使用自定义SVG）
- **wavesurfer.js** - 波形可视化

### 后端 (可选)
- **Python 3.8+**
- **Flask** - Web框架
- **librosa** - 音频处理
- **basic-pitch** - 音符识别（需要模型文件）

## 🚀 快速开始

### 前置需求

- **Node.js** (v16+)
- **Python 3.8+** (仅在需要真实音频识别时)

### 1. 克隆项目

```bash
git clone <你的仓库地址>
cd 音韵精灵
```

### 2. 安装Node.js依赖

```bash
npm install
```

### 3. 启动前端开发服务器

```bash
npm run dev
```

然后打开浏览器访问 **http://localhost:5173** 即可使用！

### 4. (可选) 启动Python后端

如果你想要真实的音频识别功能，需要启动后端：

**方法一: 使用启动脚本 (推荐)**

macOS/Linux:
```bash
chmod +x start-python.sh
./start-python.sh
```

Windows:
```cmd
start-python.bat
```

**方法二: 手动设置**

```bash
cd python
python3 -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
python server.py
```

**注意:** 首次运行时，如果使用basic-pitch，会下载约400MB的模型文件。

## 📖 使用说明

1. 启动前端开发服务器（如果需要真实识别，同时启动Python后端）
2. 点击"选择文件"或拖拽音频/视频文件到上传区域
3. 等待识别完成，查看五线谱或简谱
4. 使用工具栏切换视图或导出乐谱

### 乐谱导出

- 📷 **导出图片**: 点击"📷 导出图片"按钮，保存为PNG
- 🎵 **导出MIDI**: 点击"🎵 导出MIDI"按钮，保存为MIDI文件

## 📂 项目结构

```
音韵精灵/
├── electron/              # (旧版) Electron 主进程代码
├── python/                # Python 后端服务
│   ├── server.py          # Flask 服务器
│   ├── generate_test_audio.py  # 测试音频生成
│   └── requirements.txt   # Python 依赖
├── src/                   # React 前端代码
│   ├── components/        # React 组件
│   │   ├── FileUpload.tsx    # 文件上传组件
│   │   ├── Waveform.tsx      # 音频波形组件
│   │   ├── ScoreViewer.tsx   # 乐谱查看器
│   │   ├── StaffNotation.tsx # 五线谱渲染
│   │   ├── NumberNotation.tsx # 简谱渲染
│   │   └── Toolbar.tsx      # 工具栏组件
│   ├── App.tsx           # 主应用
│   ├── main.tsx          # 入口文件
│   ├── types.ts          # TypeScript 类型定义
│   └── index.css         # 全局样式
├── index.html            # HTML 模板
├── package.json          # 项目配置
├── tsconfig.json         # TypeScript 配置
├── vite.config.ts        # Vite 配置
├── start-python.sh       # macOS/Linux 后端启动脚本
├── start-python.bat      # Windows 后端启动脚本
└── README.md             # 这个文件！
```

## 🏗️ 构建

### 构建前端

```bash
npm run build
```

构建产物会输出到 `dist/` 目录。

## 📝 注意事项

1. **模拟数据模式**: 如果没有启动Python后端，会自动使用C大调音阶的模拟音符数据
2. **模型下载**: 首次使用basic-pitch时会下载约400MB的模型文件，需要保持网络连接
3. **音频质量**: 为获得更好的识别效果，推荐使用单音轨、高质量的音频文件
4. **浏览器兼容**: 推荐使用最新版Chrome、Firefox或Safari浏览器

## 🐛 故障排除

### 问题: `npm install` 报错

**解决方案**: 确保使用 Node.js v16 或更高版本。

### 问题: 音符识别结果不准确

**解决方案**: 
- 使用单音轨音频文件
- 提高音频质量
- 减少背景噪音

### 问题: 五线谱不显示

**解决方案**: 检查浏览器控制台错误，确保所有依赖正确安装。

### 问题: Python后端无法启动

**解决方案**:
```bash
cd python
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python server.py
```

## 🤝 贡献

欢迎贡献！请提交Pull Request或创建Issue！

## 📄 许可证

MIT License - 详见 [LICENSE](LICENSE) (如果有的话)

---

**Made with ❤️ and SOLO**
