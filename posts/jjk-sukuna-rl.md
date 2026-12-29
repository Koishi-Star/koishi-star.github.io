---
title: 强化，策略，以及搜索：基于强化学习 RL 的自动斗傩
excerpt: AI 技术的发展使得使用一些困难复杂的技术执行一些日常任务变得可能。以网页游戏为例，从前实现 RL 需要大量精力，现在只需要合适的 AI 加上一点时间。
date: 2026-12-29T01:00:00+08:00
tags:
  - AI
  - 强化学习
  - 游戏
---

<style>
.prose table:not(.jjtab) { display:table; width:100%; line-height:1.65 }
.prose table:not(.jjtab) :is(td,th) { white-space:normal; vertical-align:top; padding:.55em .65em }
.prose table:not(.jjtab) :is(td,th):first-child { width:6.6em }
.prose table:not(.jjtab) tr > :nth-child(3) { width:5.6em; white-space:nowrap; text-align:right; font-variant-numeric:tabular-nums }
@media (max-width:520px) {
  .prose table:not(.jjtab) { font-size:.85em }
  .prose table:not(.jjtab) :is(td,th) { padding:.45em }
  .prose table:not(.jjtab) :is(td,th):first-child { width:4.9em }
  .prose math { font-size:.82em }
}
.jjk-fig {
  margin:1.7em 0; font-size:.79em; line-height:1.5;
  --jp-bg:#f3f7fc; --jp-border:#c5d3e6; --jp-ink:#17263f; --jp-sub:#435a79;
  --jp-muted:#4a5d78; --jp-box:#ffffffd9; --jp-line:#d5deec;
  --jp-blue-bg:#edf4fe; --jp-blue-bd:#a8c3ea; --jp-blue-h1:#1d5bc8; --jp-blue-h2:#3985e4;
  --jp-violet-bg:#f4f0fd; --jp-violet-bd:#c6b8e9; --jp-violet-h1:#5739ad; --jp-violet-h2:#7b5bd1;
  --jp-green-bg:#eefbf1; --jp-green-bd:#aadabd; --jp-green-h1:#187e43; --jp-green-h2:#2e9f5e;
  --jp-orange-bg:#fff5e8; --jp-orange-bd:#f0c28d; --jp-orange-h1:#bf6418; --jp-orange-h2:#dd8126;
  --jp-teal-bg:#edf8f8; --jp-teal-bd:#a6d3d7; --jp-teal-h1:#0e6e78; --jp-teal-h2:#16959e;
  --jp-note-bg:#dbeafd; --jp-note:#274a75;
  --jp-chip-bg:#e6f0fd; --jp-chip-bd:#bfd3ee;
  --jp-ver-bg:#ffffffb0; --jp-ver-bd:#c8d8ef; --jp-ver-b:#1856b8;
  --jp-ver-final-bg:#e3efff; --jp-ver-final-bd:#76a7e8;
  --jp-arrow:#553cae; --jp-layer-bg:#ffffff; --jp-layer-bd:#9177d9; --jp-layer-b:#4a2fa3; --jp-layer-sub:#4c5d78;
  --jp-act-bg:#fff8ee; --jp-act-bd:#e4ac72; --jp-val-bg:#f8fafd; --jp-val-bd:#97a4bb;
  --jp-pill-dir:#d97a22; --jp-pill-key:#2d8590;
  --jp-th-bg:#e3f2f3; --jp-th:#155c65; --jp-td-line:#d5e3e6; --jp-sum:#0e5962;
}
html.dark .jjk-fig {
  --jp-bg:#111a29; --jp-border:#2c3e58; --jp-ink:#e8eef8; --jp-sub:#a8bbd6;
  --jp-muted:#aab9ce; --jp-box:#1a2639e6; --jp-line:#33465f;
  --jp-blue-bg:#14233a; --jp-blue-bd:#2c4c78; --jp-blue-h1:#235fbd; --jp-blue-h2:#3a88e6;
  --jp-violet-bg:#211b37; --jp-violet-bd:#463779; --jp-violet-h1:#6445bb; --jp-violet-h2:#8663d6;
  --jp-green-bg:#12271e; --jp-green-bd:#28543c; --jp-green-h1:#1d8249; --jp-green-h2:#2ca763;
  --jp-orange-bg:#2a2118; --jp-orange-bd:#5b4128; --jp-orange-h1:#b8651d; --jp-orange-h2:#dc812c;
  --jp-teal-bg:#11282b; --jp-teal-bd:#22555c; --jp-teal-h1:#0f7d88; --jp-teal-h2:#18a0aa;
  --jp-note-bg:#1c304b; --jp-note:#c1d4ee;
  --jp-chip-bg:#22395a; --jp-chip-bd:#385a88;
  --jp-ver-bg:#18253a; --jp-ver-bd:#334a6d; --jp-ver-b:#8cbcf7;
  --jp-ver-final-bg:#1d355d; --jp-ver-final-bd:#5a8fda;
  --jp-arrow:#bca6f2; --jp-layer-bg:#1a2439; --jp-layer-bd:#806ad0; --jp-layer-b:#cdbdf8; --jp-layer-sub:#b4c3d8;
  --jp-act-bg:#2b2118; --jp-act-bd:#75512d; --jp-val-bg:#182233; --jp-val-bd:#4b6385;
  --jp-pill-dir:#c97725; --jp-pill-key:#2d929c;
  --jp-th-bg:#1b343b; --jp-th:#9bd9de; --jp-td-line:#2c434c; --jp-sum:#a6e0e5;
}
.jjk-fig-scroll { overflow-x:auto; padding:2px; margin:0 -2px }
.jjk-poster { min-width:688px; background:var(--jp-bg); border:1px solid var(--jp-border); border-radius:12px; padding:12px; color:var(--jp-ink); font-family:"Microsoft YaHei","PingFang SC",sans-serif; box-shadow:0 1px 0 #ffffff14 }
.jjk-poster * { box-sizing:border-box }
.jjk-ph { text-align:center; margin-bottom:9px }
.jjk-ph strong { display:block; font-size:1.55em; line-height:1.3; letter-spacing:.02em; color:var(--jp-ink) }
.jjk-ph span { display:block; margin-top:2px; font-size:.92em; color:var(--jp-sub) }
.jjk-grid { display:grid; grid-template-columns:1.06fr 1.5fr 1fr; gap:8px; align-items:stretch }
.jjk-grid2 { display:grid; grid-template-columns:1.2fr 1fr; gap:8px; margin-top:8px; align-items:stretch }
.jjk-panel { border:1px solid var(--jp-border); border-radius:8px; overflow:hidden; display:flex; flex-direction:column; background:var(--jp-bg) }
.jjk-panel > .jjh { padding:4px 8px; color:#fff; font-weight:700; font-size:1.05em; letter-spacing:.01em }
.jjk-panel > .jjb { padding:6px 7px 7px; display:flex; flex-direction:column; gap:5px; flex:1 }
.p-blue { background:var(--jp-blue-bg); border-color:var(--jp-blue-bd) }
.p-blue > .jjh { background:linear-gradient(90deg,var(--jp-blue-h1),var(--jp-blue-h2)) }
.p-violet { background:var(--jp-violet-bg); border-color:var(--jp-violet-bd) }
.p-violet > .jjh { background:linear-gradient(90deg,var(--jp-violet-h1),var(--jp-violet-h2)) }
.p-green { background:var(--jp-green-bg); border-color:var(--jp-green-bd) }
.p-green > .jjh { background:linear-gradient(90deg,var(--jp-green-h1),var(--jp-green-h2)) }
.p-orange { background:var(--jp-orange-bg); border-color:var(--jp-orange-bd) }
.p-orange > .jjh { background:linear-gradient(90deg,var(--jp-orange-h1),var(--jp-orange-h2)) }
.p-teal { background:var(--jp-teal-bg); border-color:var(--jp-teal-bd) }
.p-teal > .jjh { background:linear-gradient(90deg,var(--jp-teal-h1),var(--jp-teal-h2)) }
.jjk-fig .jjbox { background:var(--jp-box); border:1px solid var(--jp-line); border-radius:6px; padding:4px 6px }
.jjk-fig .jjt { font-weight:700; font-size:1em; line-height:1.35; color:var(--jp-ink) }
.jjk-fig .jjn { color:var(--jp-muted); font-size:.87em; line-height:1.45 }
.jjk-fig .jjchips { display:flex; flex-wrap:wrap; gap:3px; margin-top:3px }
.jjk-fig .jjchips span { background:var(--jp-chip-bg); border:1px solid var(--jp-chip-bd); border-radius:4px; padding:0 4px; font-size:.85em; white-space:nowrap }
.jjk-fig .jjver { border:1px solid var(--jp-ver-bd); border-radius:5px; background:var(--jp-ver-bg); padding:3px 5px; font-size:.88em; line-height:1.45 }
.jjk-fig .jjver b { display:inline-block; min-width:3.4em; color:var(--jp-ver-b) }
.jjk-fig .jjver.final { background:var(--jp-ver-final-bg); border-color:var(--jp-ver-final-bd) }
.jjk-fig .jjnote { font-size:.86em; color:var(--jp-note); background:var(--jp-note-bg); border-radius:5px; padding:3px 5px; line-height:1.45 }
.jjk-fig .jjflow { display:flex; flex-direction:column; gap:0 }
.jjk-fig .jjarrow { text-align:center; color:var(--jp-arrow); font-size:.85em; font-weight:600; line-height:1.35; padding:1px 0 }
.jjk-fig .jjlayer { text-align:center; border:1.5px solid var(--jp-layer-bd); background:var(--jp-layer-bg); border-radius:6px; padding:3px 5px; line-height:1.4 }
.jjk-fig .jjlayer b { color:var(--jp-layer-b) }
.jjk-fig .jjlayer span { display:block; font-size:.88em; color:var(--jp-layer-sub) }
.jjk-fig .jjheads { display:grid; grid-template-columns:1.25fr .8fr; gap:5px }
.jjk-fig .jjact { border-color:var(--jp-act-bd); background:var(--jp-act-bg) }
.jjk-fig .jjval { border:1px dashed var(--jp-val-bd); background:var(--jp-val-bg); text-align:center }
.jjk-fig .jjrow { font-size:.88em; line-height:1.55 }
.jjk-fig .jjpill { display:inline-block; min-width:3.3em; text-align:center; border-radius:4px; padding:0 3px; color:#fff; font-size:.92em; font-weight:700 }
.jjk-fig .pill-dir { background:var(--jp-pill-dir) }
.jjk-fig .pill-key { background:var(--jp-pill-key) }
.jjk-fig .jjformula { text-align:center; font-family:"Times New Roman",Georgia,serif; font-size:1.08em; line-height:1.5 }
.jjk-fig .jjtab { display:table; width:100%; margin:0; border-collapse:collapse; font-size:.9em; line-height:1.45; font-variant-numeric:tabular-nums }
.prose .jjk-fig .jjtab :is(th,td) { border:0; border-bottom:1px solid var(--jp-td-line); padding:2px 4px; white-space:nowrap; background:transparent; color:var(--jp-ink) }
.prose .jjk-fig .jjtab th { color:var(--jp-th); font-weight:700; background:var(--jp-th-bg) }
.prose .jjk-fig .jjtab :is(th,td):nth-child(2) { text-align:right }
.prose .jjk-fig .jjtab tr.sum td { font-weight:700; border-bottom:0; color:var(--jp-sum) }
.jjk-fig figcaption { margin-top:6px; font-size:.9em; color:var(--muted); text-align:left; line-height:1.55 }
.jjk-fig figcaption b { color:var(--fg); font-weight:600; margin-right:.5em }
</style>

## 一、模型与架构

最近看到一款还算有趣的网页游戏，[《宇宙无敌超级霹雳咒术回战》](https://www.bilibili.com/toy/3avpeuj9fIhdehr3/index.html)。

我其实不怎么擅长玩格斗游戏，所以我决定尝试训练一个 RL 模型。模型架构图如下：

<figure class="jjk-fig" aria-label="自动斗傩网络结构图：游戏状态经 61、122 或 129 维输入，通过两层各 64 个神经元的全连接网络，输出方向、按键和状态价值">
<div class="jjk-fig-scroll"><div class="jjk-poster">
<div class="jjk-ph"><strong>自动斗傩网络结构图（从游戏状态到动作）</strong><span>五条悟 vs 宿傩·绝境 · 每 10 帧做一次决策 · 两层各 64 个神经元的全连接网络</span></div>
<div class="jjk-grid">
<div class="jjk-panel p-blue"><div class="jjh">1　输入：游戏状态写成数字</div><div class="jjb">
<div class="jjbox"><div class="jjt">游戏某一瞬间</div><div class="jjchips"><span>双方血量</span><span>坐标 / 速度 / 朝向</span><span>技能冷却</span><span>硬直 / 浮空</span><span>弹道与斩击</span><span>落雷预警</span><span>空间斩瞄准线</span></div><div class="jjn" style="margin-top:3px">每个量归一化后写成 1 个数</div></div>
<div class="jjver"><b>第一版</b>61 个数 · 基础状态</div>
<div class="jjver"><b>第二版</b>122 个数<br>补绝境：落雷、魔虚罗、空间斩蓄力……</div>
<div class="jjver final"><b>最终版</b>129 个数<br>再补 7 个瞄准线量：位置、斜率、锁定、自己是否在刀上</div>
<div class="jjnote"><b>61 → 122 → 129</b> 是三版不同的输入，任选一版喂给网络，不是网络里的三层。</div>
</div></div>
<div class="jjk-panel p-violet"><div class="jjh">2　网络：两层全连接 MLP</div><div class="jjb">
<div class="jjnote">全连接 = 上一层每个数都接到下一层每个神经元；“64”是每层神经元个数，不是输入维数。这是普通 MLP，不含注意力、残差和 FFN。</div>
<div class="jjflow">
<div class="jjlayer"><b>输入层：129 个数</b><span>最终版；第一版 61、第二版 122</span></div>
<div class="jjarrow">↓　W₁ 129×64 + b₁ · tanh</div>
<div class="jjlayer"><b>隐藏层 1：64 个神经元</b><span>每个接全部 129 个数，输出 64 个数</span></div>
<div class="jjarrow">↓　W₂ 64×64 + b₂ · tanh</div>
<div class="jjlayer"><b>隐藏层 2：64 个神经元</b><span>每个接全部 64 个数，输出 64 个数</span></div>
<div class="jjarrow">↓　最后一层的 64 个数分给两个头</div>
</div>
<div class="jjheads">
<div class="jjbox jjact"><div class="jjt">动作头　Wp 64×12</div><div class="jjrow"><span class="jjpill pill-dir">方向 4</span> Softmax → 选 1 个</div><div class="jjrow"><span class="jjpill pill-key">按键 8</span> Softmax → 选 1 个</div><div class="jjn">12 个输出里前 4 个属于方向，后 8 个属于按键</div></div>
<div class="jjbox jjval"><div class="jjt">价值头<br>Wv 64×1</div><div style="font-size:1.05em"><i>V</i>(<i>s</i>)</div><div class="jjn">仅训练时用</div></div>
</div>
</div></div>
<div class="jjk-panel p-green"><div class="jjh">3　动作：交给游戏执行</div><div class="jjb">
<div class="jjbox"><div class="jjt">方向（按住类）</div><div><b>4 选 1</b>　不动 / 左 / 右 / 下</div><div class="jjn">写进按键状态</div></div>
<div class="jjbox"><div class="jjt">按键（按一下）</div><div><b>8 选 1</b>　无 / 跳 / 瞬移 / 普攻 / Q / E / F / R</div><div class="jjn">调用游戏里的出招函数</div></div>
<div class="jjbox"><div class="jjt">决策节奏</div><div>每 <b>10 帧</b> 决策一次</div><div class="jjn">约每秒 6 次；训练按概率抽样，评估和扩展取概率最大的动作</div></div>
<div class="jjbox"><div class="jjt">两个头各选各的</div><div class="jjn">方向和按键互不冲突，可以一边移动一边出招。</div></div>
</div></div>
</div>
<div class="jjk-grid2">
<div class="jjk-panel p-orange"><div class="jjh">4　奖励：网络在优化什么</div><div class="jjb">
<div class="jjbox"><div class="jjformula"><i>r</i><sub>t</sub> = 本步造成的伤害 / 6000 − 本步受到的伤害 / 1000 + <i>b</i><sub>t</sub></div><div class="jjn" style="text-align:center"><i>b</i><sub>t</sub>：赢 +1；输或超时 −1；一局没打完时为 0</div></div>
<div class="jjbox"><div class="jjt">PPO 训练循环</div><div class="jjn">状态 <i>s</i><sub>t</sub> → 网络选动作 <i>a</i><sub>t</sub> → 游戏推进 10 帧 → 得到 <i>r</i><sub>t</sub> 和新状态 <i>s</i><sub>t+1</sub>；攒一批后按回报更新权重，让得分高的动作在相似局面更常被选中。</div></div>
</div></div>
<div class="jjk-panel p-teal"><div class="jjh">5　参数量核对（最终版 129 个数）</div><div class="jjb">
<table class="jjtab"><tr><th>层与形状</th><th>参数量</th></tr><tr><td>W₁ + b₁　129×64 + 64</td><td>8,320</td></tr><tr><td>W₂ + b₂　64×64 + 64</td><td>4,160</td></tr><tr><td>动作头 Wp + bp　64×12 + 12</td><td>780</td></tr><tr><td>价值头 Wv + bv　64×1 + 1</td><td>65</td></tr><tr class="sum"><td>合计</td><td>13,325</td></tr></table>
<div class="jjn">第一版 61 个数：8,973 个参数<br>第二版 122 个数：12,877 个参数</div>
</div></div>
</div>
</div></div>
<figcaption><b>图 1</b>网络结构。三版输入任选一版；隐藏层宽度固定为 64 个神经元。“全连接”指上一层每个数都接到下一层每个神经元。W 是权重，b 是偏置：b₁、b₂ 各有 64 个数，bp 有 12 个数，bv 只有 1 个数，这些参数都在训练中通过梯度下降更新。</figcaption>
</figure>

为了让这个模型能在网页上即时运行，肯定不能选择大模型。所以我先从最小参数开始。

| 第一版 | 配置 |
| --- | --- |
| 输入 | 61 个数。五条悟和宿傩的血量、位置、速度、技能冷却及状态，双方相对位置，弹道、斩击、领域和时间等，各写成 1 个数字。 |
| 方向 | 4 选 1：不动、左、右、下。 |
| 按键 | 8 选 1：不按、跳跃、瞬移、普攻、Q、E、F、R。 |
| 状态价值 | 1 个数，估计从当前状态开始能拿到的折扣回报。 |
| 总参数量 | **8,973**（含偏置和价值头）。 |
| 奖励 | 每一步按双方掉血比例的差值计算。赢了另加 1 分，输了或超时另扣 1 分。 |

<div style="overflow-x:auto;padding:.5em 0;font-size:1.08em">
  <math display="block" aria-label="每步奖励等于本步造成的伤害除以六千，减去受到的伤害除以一千，加上结算奖励">
    <msub><mi>r</mi><mi>t</mi></msub><mo>=</mo>
    <mfrac><mtext>本步造成的伤害</mtext><mn>6000</mn></mfrac><mo>−</mo>
    <mfrac><mtext>本步受到的伤害</mtext><mn>1000</mn></mfrac><mo>+</mo>
    <msub><mi>b</mi><mi>t</mi></msub>
  </math>
</div>

其中，<i>b</i><sub>t</sub> 是结算奖励，没打完的时候为 0。

如果每一帧都训练输出，模型的长期信用分配会有问题，而且需要的决策量也非常巨大。所以这里我们参考类似视频生成模型的时空 VAE，每 10 帧只预测一次输出，分别给方向和按键分配概率。

使用 PPO 算法，根据上面的奖励更新策略。

## 二、固定形状的输入无需注意力机制

图里的 64 指的是每个隐藏层有 64 个神经元，和输入有多少个数没关系。每个神经元把上一层的所有数字乘上各自的权重再相加，加上一个偏置，过一遍 tanh，输出一个数。129 个数送进第一层的 64 个神经元，得到的就是 64 个数；第二层再把这 64 个数变成 64 个数。

W 是权重，b 是偏置。b₁、b₂ 对应两个隐藏层，各有 64 个数；bp 对应动作头的 12 个输出，bv 对应价值头的 1 个输出。这些参数都在训练中一起更新。

这东西是个普通的两层 MLP，没有注意力、位置编码、残差连接，也没有 Transformer 里的 FFN。它每一次只看当前这一组观测，不是 token 序列，所以也不存在把维度放大再压缩回来的FFN机制。

## 三、如何衡量当前局面价值

游戏不会告诉我们某个局面值多少分，只给每一步的奖励 r。价值头 V(s) 预测的是从当前局面开始，以后能拿到的折扣总回报：

<div style="text-align:center;margin:.5em 0"><i>G</i><sub>t</sub> = <i>r</i><sub>t</sub> + γ<i>r</i><sub>t+1</sub> + γ²<i>r</i><sub>t+2</sub> + …</div>

这里 γ 取 0.99。

训练时，12 个 worker 各跑 512 步，把每一步的观测、动作、奖励和当时的 V(s<sub>t</sub>) 存下来。一批跑完后，从后往前用 GAE 算每一步的优势：

<div style="text-align:center;margin:.5em 0"><i>δ</i><sub>t</sub> = <i>r</i><sub>t</sub> + γ<i>V</i>(<i>s</i><sub>t+1</sub>) − <i>V</i>(<i>s</i><sub>t</sub>)<br><i>A</i><sub>t</sub> = <i>δ</i><sub>t</sub> + γλ<i>A</i><sub>t+1</sub>，λ 取 0.95</div>

一局结束时就不再往后自举，免得把下一局的回报算进这一局。价值头的回归目标是 ret<sub>t</sub> = <i>A</i><sub>t</sub> + <i>V</i>(<i>s</i><sub>t</sub>)，用平方误差让它逼近实际回报。这份误差会和策略的损失一起回传，前面的两层隐藏层是两个头共用的。

刚开始 V(s) 基本是随机的，随着采样里真实的扣血、输赢分数一步步算进来，它才慢慢学会估这个局面后面能拿多少分。评估和浏览器扩展里选动作只看两个策略头，价值头不参与操作，它只在训练时当基线，降低优势估计的方差。

## 四、吞吐量与速度

为了训练速度，使用一个无头的模拟引擎采样，吞吐约每秒 4000 个决策。移除所有用于视觉效果的渲染机制。

第一版花费约 1 小时，训练了约 3380 万次决策，评估胜率为 0。*（对于 12 个 CPU 工作进程而言其实相当迅速。）*

## 五、第一个问题：强化学习的场景覆盖不足

检查后发现，为了训练吞吐量，设置时间上限为 2 分钟，超时单独统计，奖励和输掉一局一样。此时进行不限时测试，发现 AI 不知道如何应对二阶段，3380 万次决策中几乎没见过二阶段。

解决方法就是把时限放宽到五分钟。这只是时间上的延长。这使得决策吞吐量降低到 2000/s。

## 六、第二个问题：模型的输入

我们把时限放到五分钟后，发现二阶段胜率依旧接近于 0。经过排查，发现二阶段的无敌弹幕阶段，神武解的落雷和魔虚罗的位置，并没有在强化学习中明确作为输入。这使得 AI 只能隐式地去学习经验。

许多论文都已证明，隐式条件让神经网络自行学习非常困难。应当明确告知神经网络所需的信息。所以这里又补充几个维度：

| 第二版 | 输入和输出 | 总参数量 |
| --- | --- | ---: |
| 补充绝境难度的观测 | **61 → 122 维**。补充神武解落雷的位置及倒计时、招式预警、魔虚罗、嵌合兽、法轮、空间斩蓄力、灶和光束等。 | 12,877 |
| 再补空间斩瞄准线 | **122 → 129 维**。瞄准线是否出现、是否锁定、斜率、瞄准点的相对横纵坐标、自己和斩线的高度差、是否在斩击范围内。 | 13,325 |
| 输出不变 | 方向 4 选 1，按键 8 选 1，另有 1 个状态价值。 | — |

现在准备都非常充分。接下来继续完成了训练，在最后 20 次评估中，平均胜率达到约 **84.6%**。

<figure style="margin:1.5em 0;text-align:center">
  <a href="/img/jjk-sukuna-rl/monitor.png" target="_blank" rel="noopener"><img src="/img/jjk-sukuna-rl/monitor.png" alt="由 ppo-005 日志恢复的训练监控台，训练至第 10473 轮，含训练和评估胜率曲线" loading="lazy"></a>
  <figcaption style="font-size:.85em;margin-top:.6em">训练监控台。图中的 79.2% 是最后一次评估的胜率，24 局赢了 19 局。</figcaption>
</figure>

在实机测试中，效果最好的一局达到 SSS 评分，1233 分，几乎已经是人类顶尖专家的水准。

[![实机测试，SSS 评分，1233 分](/img/jjk-sukuna-rl/sss.png)](/img/jjk-sukuna-rl/sss.png)

## 七、反思与复盘

1. 本实验所有代码全部由 deepseek-4.1flash-1214 独立完成。这就是说，对于简单的训练任务，DeepSeek 已经具备一定程度的自主开发能力（虽然在无监督条件下缺乏自我反省能力）。

   <img src="/img/jjk-sukuna-rl/deepseek.jpg" alt="骄傲叉腰的 DeepSeek" loading="lazy" style="display:block;width:min(100%, 20rem);margin:1.2em auto">

2. PPO 的奖励训练只使用最简单的掉血比例奖励和胜负奖励。未尝试：时间惩罚奖励（追求速通表演性）、受击判定奖励（无伤表演性），以及多角色适配。五条悟具备无下限抵消伤害的能力，训练难度理论上较低。

3. 没有见识到 PPO 的经典 reward hack：满场乱跑拖平局来获得奖励。也没有使用课程训练法，先用一个难度较低的任务，激活模型取得胜利奖励的倾向，然后再去训练模型的其他能力，避免模型完全不考虑拿胜利分。

4. 由于效果本身已经非常优秀，没有采取 RL 中的阶段性奖励策略。

5. 观察到和[《杀戮尖塔 2》的 AI（AlphaDefect）](https://github.com/hmty-CHEN/AlphaDefect-Public)同样的问题，在 AI 认为“够用”的情况下，会出现无意义的行为。例如在领域展开时，由于领域固定造成伤害且眩晕敌人，此时 AI 无论做什么都是满足奖励的。这是一个经典问题。

对应代码和模型已开源在：[代码和训练好的模型](https://github.com/Koishi-Star/jjk-sukuna-rl)
