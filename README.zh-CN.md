<a href="https://qiansen0809-droid.github.io/qiansen0809-droid/?lang=zh"><img src="assets/header.svg" alt="Qian Sen 钱森 · Hohai University · Computer Science" width="100%"></a>

<p align="center">
  <a href="https://github.com/qiansen0809-droid">English</a> · <a href="https://github.com/qiansen0809-droid/qiansen0809-droid/blob/main/README.zh-CN.md"><b>中文</b></a>
  &nbsp; / &nbsp;
  <a href="https://qiansen0809-droid.github.io/qiansen0809-droid/?lang=zh"><b>个人主页 ↗</b></a>
  ·
  <a href="mailto:seanchian@foxmail.com">邮箱</a>
</p>

你好，我是**钱森**，**河海大学**计算机科学与技术专业本科生，也是边缘智能课题组的一员。我研究大语言模型的 **KV Cache** 该怎样分配，最近也在测试 **AI 生成的代码** 能否让模型推理更快。

<p align="center">
  <b>国家奖学金</b> ·
  绩点排名 <b>3 / 210</b> ·
  大一物联网排名 <b>第 1 名</b>
</p>

## 研究方向

<table>
  <tr>
    <td width="28%" align="center"><a href="https://github.com/qiansen0809-droid/SketchAlloc-KV"><img src="docs/assets/cache.svg" width="100%" alt="KV Cache 预算分配"></a></td>
    <td>
      <b><a href="https://github.com/qiansen0809-droid/SketchAlloc-KV">KV Cache 预算分配</a></b><br>
      我设计了缓存重要性和驱逐损失指标，用强化学习在注意力头之间分配预算。现在我想知道，针对每条输入调整分配比例，效果会比固定比例好吗？<br>
      <a href="https://github.com/qiansen0809-droid/SketchAlloc-KV/blob/main/evaluation/sketchalloc/analyze_gate0a.py">查看分析代码 ↗</a>
    </td>
  </tr>
  <tr>
    <td width="28%" align="center"><a href="https://github.com/qiansen0809-droid/ai4ai-deployment-bench"><img src="docs/assets/serving.svg" width="100%" alt="AI4AI 推理部署评测"></a></td>
    <td>
      <b><a href="https://github.com/qiansen0809-droid/ai4ai-deployment-bench">AI4AI 推理部署评测</a></b><br>
      我在搭建一套评测环境，检验 AI 提出的部署优化方案。仓库提供了 11 套基线配置，涵盖缓存管理、请求调度和数据搬运等环节。<br>
      <a href="https://github.com/qiansen0809-droid/ai4ai-deployment-bench/blob/main/baselines/README.md">查看基线配置 ↗</a>
    </td>
  </tr>
  <tr>
    <td width="28%" align="center"><a href="https://github.com/qiansen0809-droid/release-vote-handoffs"><img src="docs/assets/votes.svg" width="100%" alt="Apache 发布投票追溯"></a></td>
    <td>
      <b><a href="https://github.com/qiansen0809-droid/release-vote-handoffs">Apache 发布投票追溯</a></b><br>
      发布投票通过的究竟是哪一次代码提交？我和合作者对照邮件列表与 Git 标签，追溯了 10 个 Apache 项目的 15 次发布投票。<br>
      <a href="https://github.com/qiansen0809-droid/release-vote-handoffs/blob/main/APPENDIX.md#worked-example-hudi-0150-rc3">查看 Hudi 案例 ↗</a>
    </td>
  </tr>
</table>

我也在学习世界模型、视频生成和具身智能，希望从中找到下一步想研究的问题。

## 精选项目

| 项目 | 主要内容 |
| :--- | :--- |
| [**青河流域洪水预报**](https://github.com/qiansen0809-droid/qinghe-flood) | 我把新安江模型接入网页工作台，用四场教学洪水和 15 种降雨情景对比预报结果，并支持历史回放。 [工作台截图 ↗](https://github.com/qiansen0809-droid/qinghe-flood/blob/main/docs/figures/workbench.png) |
| [**设备检修知识问答**](https://github.com/qiansen0809-droid/RepairSystem) | 用 BGE 向量检索维修手册和历史案例，把相关段落交给本地或云端大模型回答检修问题。 |
| [**无人机鸟瞰地图**](https://github.com/qiansen0809-droid/BEV_Drone_Project) | 我们用 AirSim 采集彩色图和深度图，通过几何投影生成鸟瞰地图。仓库附有可离线运行的样例。 [离线样例 ↗](https://github.com/qiansen0809-droid/BEV_Drone_Project#快速体验) |
| [**风电与光伏功率预测**](https://github.com/qiansen0809-droid/FarmProject) | 基于多源气象预报，用线性回归、随机森林和 LightGBM 估算场站发电功率，插值到 15 分钟间隔。 |
| [**EAR 音频身份识别**](https://github.com/qiansen0809-droid/EAR-Recognition-x-vectors) | 我把已有的 x-vector 声纹识别流程适配到 EAR 音频，用 PLDA 给身份匹配结果打分。 [项目架构 ↗](https://github.com/qiansen0809-droid/EAR-Recognition-x-vectors/blob/main/ARCHITECTURE.md) |
| [**学生行为分析**](https://github.com/qiansen0809-droid/StudentBehavior) | 通过五折交叉验证比较就业风险分类器，再用 K-Means 分析校园行为数据中的不同群体。 |

## 我的经历

高考失利后，我在河海大学读了物联网工程。大一结束，我的绩点排在专业第一。那时我还是最想学计算机，于是申请转了专业。

现在做实验，我常问自己，怎样比才公平？做缓存分配时，我想知道换一批输入后，新策略还能不能赢过固定分配。做部署优化时，我想让改动前后的代码跑同一批请求，看看差别究竟在哪儿。

[在个人主页阅读完整经历 ↗](https://qiansen0809-droid.github.io/qiansen0809-droid/?lang=zh#journey)

<details>
<summary><b>从转专业到第一次做科研</b></summary>

大二那年，我用一年时间修读了原本分布在大一、大二的课程，累计绩点排到专业第 3 名，在转入计算机专业的同学中排第 1 名。直到大三，我才补完转专业的所有课程，有了些许喘息的机会。

大二升大三的暑假，我加入了边缘智能课题组。我先读了一周综述和经典论文，随后一个月，每天从早上六点读到晚上十点，围绕 KV Cache 的驱逐、合并、量化和预算分配读了六十余篇论文，挑了约十篇反复精读。

> 我可能并不是一个有着出色起点的学生，但我相信勤能补拙，相信踏踏实实做事一定会有所回报。我也希望，有一天能靠自己的不懈努力，在计算机领域闯出属于自己的一片天地。

</details>

<details>
<summary><b>教育背景与个人技能</b></summary>

**河海大学** · 计算机科学与技术本科在读

| 类别 | 相关技能 |
| :--- | :--- |
| 编程语言 | Python · C++ · Java · Rust · MATLAB · Verilog |
| 框架与数据 | PyTorch · scikit-learn · NumPy · pandas |
| 神经网络架构 | Transformer · TDNN |
| 机器学习方法 | 随机森林 · LightGBM · XGBoost · K-Means |
| 仿真与开发 | AirSim · OpenCV · FastAPI · Git |

</details>

---

<p align="center">
  <a href="https://qiansen0809-droid.github.io/qiansen0809-droid/?lang=zh">个人主页 ↗</a>
  &nbsp; · &nbsp;
  <a href="mailto:seanchian@foxmail.com">seanchian@foxmail.com</a>
</p>
