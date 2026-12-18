/**
 * Voice Flow CN 声学试说台交互仿真脚本
 * 纯前端状态机，面向招聘与技术评审还原桌面版 Voice Flow CN Studio 的核心交互：
 * 1) 本地离线 sherpa-onnx (INT8) / 云端高精度 ASR（含模拟断网自动回退）切换
 * 2) 三种排版模式（保留原意轻整理 / 会议待办结构化 / ≤4 字超短句直出）
 * 3) 3 组预设口述样例（给 AI 提开发需求 / 学术笔记口述 / 超短指令），每组一键纠错均即时生效高亮
 * 4) 点击「模拟试说」触发 32 柱动态声波动画（高对比停止按钮）
 * 5) 口述原文 vs 排版结果并排两栏，长样例切 ≤4 字模式诚实走纯规则去口头语并提示一键体验 4 字真直出
 * 6) VAD / ASR / LLM 三段毫秒级典型示例耗时拆解条（顶部与底部耗时实时同步，回退时进度条同步切琥珀色）
 */
(function () {
  "use strict";

  const BAR_COUNT = 32;

  const ASR_CONFIG = {
    local: {
      badge: "本地 SenseVoiceSmall (INT8)",
      label: "sherpa-onnx 本地离线",
      vadBase: 18,
      asrMap: { ai_prompt: 145, academic: 175, short_cmd: 78 }
    },
    cloud: {
      badge: "云端高精度 ASR（已就绪）",
      fallbackBadge: "云端超时 → 已自动回退本地",
      label: "云端高精 ASR",
      vadBase: 20,
      asrMap: { ai_prompt: 410, academic: 465, short_cmd: 295 }
    }
  };

  const MODE_LABELS = {
    light: "保留原意轻整理",
    todo: "会议待办结构化",
    short: "≤4 字超短句直出"
  };

  const SAMPLES = {
    ai_prompt: {
      title: "给 AI 提开发需求",
      isShortEligible: false,
      note: "当前样例：给 AI 提开发需求（含口头语、中英混说与专名纠偏）",
      quickFix: { wrong: "感声小模型", right: "SenseVoiceSmall", note: "模型名" },
      llmBase: { light: 215, todo: 310, short: 0 },
      segments: [
        {
          rawPlain: "嗯，把那个雪帕的本地识别接到试说台里，就是说先裁剪首尾静音。",
          rawTokens: [
            { type: "del", text: "嗯，" },
            { type: "text", text: "把" },
            { type: "del", text: "那个" },
            { type: "rep", text: "雪帕", hint: "→ sherpa-onnx" },
            { type: "text", text: "的本地识别接到试说台里，" },
            { type: "del", text: "就是说" },
            { type: "text", text: "先裁剪首尾静音。" }
          ],
          polished: {
            light: "将 sherpa-onnx 本地识别接入试说台，前置执行首尾静音裁剪。",
            todo: "1. 【识别接入】将 sherpa-onnx 本地引擎接入试说台，先裁剪首尾静音。",
            short: "把 sherpa-onnx 的本地识别接到试说台里，先裁剪首尾静音。"
          }
        },
        {
          rawPlain: "呃，然后呢，如果云端接口超时了，一定要自动回退到本地模型，对，别卡死。",
          rawTokens: [
            { type: "del", text: "呃，然后呢，" },
            { type: "text", text: "如果云端接口超时了，一定要自动回退到本地模型，" },
            { type: "del", text: "对，" },
            { type: "text", text: "别卡死。" }
          ],
          polished: {
            light: "若云端接口超时，必须自动回退至本地离线模型，防止界面阻塞。",
            todo: "2. 【容错回退】配置云端 ASR 超时回退策略，异常时无缝切回本地模型。",
            short: "如果云端接口超时了，一定要自动回退到本地模型，别卡死。"
          }
        },
        {
          rawPlain: "最后把 KV 缓存前缀固定住，那个短句不要走大模型，感声小模型直接出。",
          rawTokens: [
            { type: "text", text: "最后把" },
            { type: "rep", text: "KV 缓存", hint: "→ KV-Cache" },
            { type: "text", text: "前缀固定住，" },
            { type: "del", text: "那个" },
            { type: "text", text: "短句不要走大模型，" },
            { type: "rep", text: "感声小模型", hint: "待入库 → SenseVoiceSmall" },
            { type: "text", text: "直接出。" }
          ],
          polished: {
            light: "固定 KV-Cache 提示词前缀，短句绕过 LLM，由 感声小模型 快速出字。",
            todo: "3. 【缓存与旁路】锁定 KV-Cache 前缀，≤4 字短句由 感声小模型 绕过 LLM 直出。",
            short: "最后把 KV-Cache 前缀固定住，短句不要走大模型，感声小模型 直接出。"
          }
        }
      ]
    },

    academic: {
      title: "学术笔记口述",
      isShortEligible: false,
      note: "当前样例：学术笔记口述（模拟 Tab 锁麦长口述，严格保留条件限定词）",
      quickFix: { wrong: "全能算子", right: "DeepONet", note: "科研术语" },
      llmBase: { light: 230, todo: 335, short: 0 },
      segments: [
        {
          rawPlain: "嗯，今天复盘一下全能算子在跨物性实验里的表现。",
          rawTokens: [
            { type: "del", text: "嗯，" },
            { type: "text", text: "今天复盘一下" },
            { type: "rep", text: "全能算子", hint: "待入库 → DeepONet" },
            { type: "text", text: "在跨物性实验里的表现。" }
          ],
          polished: {
            light: "复盘 全能算子 在跨物性参数迁移实验中的表现。",
            todo: "• 研究主题：复盘 全能算子 跨物性迁移实验表现",
            short: "今天复盘一下 全能算子 在跨物性实验里的表现。"
          }
        },
        {
          rawPlain: "就是说，在百分之五的低秩微调预算下，均衡分配其实最稳。",
          rawTokens: [
            { type: "del", text: "就是说，" },
            { type: "text", text: "在百分之五的" },
            { type: "rep", text: "低秩微调", hint: "→ LoRA" },
            { type: "text", text: "预算下，均衡分配其实最稳。" }
          ],
          polished: {
            light: "在 5% 的 LoRA 参数预算下，Branch 与 Trunk 均衡分配稳定性最优。",
            todo: "• 核心观察：5% LoRA 等预算下，双分支均衡分配（α = 0.5）跨 20 工况最稳健",
            short: "在百分之五的 LoRA 预算下，均衡分配其实最稳。"
          }
        },
        {
          rawPlain: "呃，不过要记得标明，这只是周期算例上的观察，对，别乱外推。",
          rawTokens: [
            { type: "del", text: "呃，" },
            { type: "text", text: "不过要记得标明，这只是周期算例上的观察，" },
            { type: "del", text: "对，" },
            { type: "text", text: "别乱外推。" }
          ],
          polished: {
            light: "注意限定边界：该观察仅适用于周期标量算例，不可无条件外推。",
            todo: "• 实验边界：结论限定于周期演化算例，严禁跨边界无条件外推",
            short: "不过要记得标明，这只是周期算例上的观察，别乱外推。"
          }
        }
      ]
    },

    short_cmd: {
      title: "超短指令",
      isShortEligible: true,
      note: "当前样例：超短指令（去标点有效 4 字，命中 ≤4 字旁路绕过 LLM 零等待）",
      quickFix: { wrong: "确认提焦", right: "确认提交", note: "同音错字" },
      llmBase: { light: 0, todo: 95, short: 0 },
      segments: [
        {
          rawPlain: "嗯，确认提焦。",
          rawTokens: [
            { type: "del", text: "嗯，" },
            { type: "rep", text: "确认提焦", hint: "待入库 → 确认提交" },
            { type: "text", text: "。" }
          ],
          polished: {
            light: "确认提焦",
            todo: "• 动作指令：确认提焦",
            short: "确认提焦"
          }
        }
      ]
    }
  };

  function initVoiceFlowStudio() {
    const root = document.getElementById("vfStudioRoot");
    if (!root) return;

    const els = {
      asrBtns: Array.from(root.querySelectorAll("[data-vf-asr]")),
      modeBtns: Array.from(root.querySelectorAll("[data-vf-mode]")),
      sampleBtns: Array.from(root.querySelectorAll("[data-vf-sample]")),
      fallbackWrap: document.getElementById("vfFallbackWrap"),
      fallbackCheck: document.getElementById("vfFallbackCheck"),
      engineBadge: document.getElementById("vfEngineBadge"),
      modeBadge: document.getElementById("vfModeBadge"),
      toast: document.getElementById("vfToast"),
      copyBtn: document.getElementById("vfCopyBtn"),
      console: document.getElementById("vfConsole"),
      simBtn: document.getElementById("vfSimBtn"),
      meter: document.getElementById("vfMeter"),
      consoleState: document.getElementById("vfConsoleState"),
      consoleSub: document.getElementById("vfConsoleSub"),
      sampleNote: document.getElementById("vfSampleNote"),
      bypassBanner: document.getElementById("vfBypassBanner"),
      bypassText: document.getElementById("vfBypassText"),
      jumpShortBtn: document.getElementById("vfJumpShortBtn"),
      rawList: document.getElementById("vfRawList"),
      polishedList: document.getElementById("vfPolishedList"),
      adoptSummary: document.getElementById("vfAdoptSummary"),
      hotwordCount: document.getElementById("vfHotwordCount"),
      quickFixWrap: document.getElementById("vfQuickFixWrap"),
      hotwordList: document.getElementById("vfHotwordList"),
      hotwordForm: document.getElementById("vfHotwordForm"),
      wrongInput: document.getElementById("vfWrongInput"),
      rightInput: document.getElementById("vfRightInput"),
      latencySummary: document.getElementById("vfLatencySummary"),
      segVad: document.getElementById("vfSegVad"),
      segAsr: document.getElementById("vfSegAsr"),
      segLlm: document.getElementById("vfSegLlm"),
      latencyLegend: document.getElementById("vfLatencyLegend")
    };

    const state = {
      asr: "local",
      cloudFallback: false,
      mode: "light",
      sample: "ai_prompt",
      choices: {},
      hotwords: [
        { wrong: "雪帕", right: "sherpa-onnx", builtin: true },
        { wrong: "低秩微调", right: "LoRA", builtin: true },
        { wrong: "KV 缓存", right: "KV-Cache", builtin: true }
      ],
      simTimer: null,
      rafId: null,
      toastTimer: null,
      simRunning: false,
      hasSimulated: false
    };

    const bars = [];
    for (let i = 0; i < BAR_COUNT; i++) {
      const bar = document.createElement("span");
      bar.className = "vf-bar";
      els.meter.appendChild(bar);
      bars.push(bar);
    }

    function setIdleBars() {
      for (let i = 0; i < BAR_COUNT; i++) {
        const norm = Math.abs(i - (BAR_COUNT - 1) / 2) / ((BAR_COUNT - 1) / 2);
        const env = 0.25 + 0.75 * Math.cos(norm * Math.PI * 0.5);
        const ripple = 0.8 + 0.2 * Math.sin(i * 0.7);
        const h = Math.round(6 + 14 * env * ripple);
        bars[i].style.setProperty("--bar-h", h + "px");
      }
    }

    function showToast(msg) {
      clearTimeout(state.toastTimer);
      els.toast.textContent = msg;
      els.toast.hidden = false;
      state.toastTimer = setTimeout(() => {
        els.toast.hidden = true;
      }, 2400);
    }

    function choiceKey(sampleId, mode, idx) {
      return sampleId + ":" + mode + ":" + idx;
    }

    function getChoice(sampleId, mode, idx) {
      return state.choices[choiceKey(sampleId, mode, idx)] || "polished";
    }

    function applyHotwordsToText(text) {
      let current = text;
      const applied = [];
      state.hotwords.forEach((hw) => {
        if (hw.wrong && hw.right && current.includes(hw.wrong)) {
          current = current.split(hw.wrong).join(hw.right);
          applied.push(hw.right);
        }
      });
      return { text: current, applied };
    }

    function renderTextWithHighlights(container, text, terms) {
      container.textContent = "";
      if (!terms.length) {
        container.textContent = text;
        return;
      }
      const unique = Array.from(new Set(terms)).sort((a, b) => b.length - a.length);
      let cursor = 0;
      while (cursor < text.length) {
        let hitTerm = "";
        let hitIndex = -1;
        for (let i = 0; i < unique.length; i++) {
          const idx = text.indexOf(unique[i], cursor);
          if (idx !== -1 && (hitIndex === -1 || idx < hitIndex)) {
            hitIndex = idx;
            hitTerm = unique[i];
          }
        }
        if (hitIndex === -1) {
          container.appendChild(document.createTextNode(text.slice(cursor)));
          break;
        }
        if (hitIndex > cursor) {
          container.appendChild(document.createTextNode(text.slice(cursor, hitIndex)));
        }
        const span = document.createElement("span");
        span.className = "vf-term-hit";
        span.textContent = hitTerm;
        container.appendChild(span);
        cursor = hitIndex + hitTerm.length;
      }
    }

    function getActiveHighlightTerms() {
      const baseTerms = ["sherpa-onnx", "KV-Cache", "LoRA"];
      state.hotwords.forEach((hw) => {
        if (hw.right) baseTerms.push(hw.right);
      });
      return baseTerms;
    }

    function isLongInShortMode() {
      return state.mode === "short" && !SAMPLES[state.sample].isShortEligible;
    }

    function getLatencyProfile() {
      const sampleData = SAMPLES[state.sample];
      const isCloud = state.asr === "cloud";
      const isFallback = isCloud && state.cloudFallback;

      const vadMs = isCloud ? ASR_CONFIG.cloud.vadBase : ASR_CONFIG.local.vadBase;
      let asrMs;
      let asrNote;
      if (isFallback) {
        asrMs = 240 + ASR_CONFIG.local.asrMap[state.sample];
        asrNote = "云端超时探测 240 ms + 本地兜底 " + ASR_CONFIG.local.asrMap[state.sample] + " ms";
      } else if (isCloud) {
        asrMs = ASR_CONFIG.cloud.asrMap[state.sample];
        asrNote = "云端高精度 ASR";
      } else {
        asrMs = ASR_CONFIG.local.asrMap[state.sample];
        asrNote = "sherpa-onnx (INT8) 本地推理";
      }

      const llmMs = sampleData.llmBase[state.mode];
      let llmNote;
      if (llmMs === 0) {
        llmNote = sampleData.isShortEligible
          ? "≤4 字直出旁路（绕过 LLM）"
          : "超 4 字阈值 → 转纯规则去口头语（LLM 0 ms，不做语义摘要）";
      } else {
        llmNote = "KV-Cache 固定前缀命中排版";
      }
      const totalMs = vadMs + asrMs + llmMs;

      return { vadMs, asrMs, llmMs, totalMs, asrNote, llmNote, isFallback };
    }

    function syncConsoleStatus() {
      if (state.simRunning) return;
      const p = getLatencyProfile();
      if (state.hasSimulated) {
        els.consoleState.textContent = p.isFallback
          ? "已触发回退 · 本地出字 " + p.totalMs + " ms"
          : "模拟完成 · " + p.totalMs + " ms";
        els.consoleSub.textContent = "参数已同步 · Ctrl + Space 说话 · Tab 锁麦";
      } else {
        els.consoleState.textContent = p.isFallback
          ? "回退演练就绪 · 预计 " + p.totalMs + " ms"
          : "待机就绪 · 预计 " + p.totalMs + " ms";
        els.consoleSub.textContent = "桌面按 Ctrl + Space 说话 · Tab 锁麦";
      }
    }

    function renderComparison() {
      const sampleData = SAMPLES[state.sample];
      els.sampleNote.textContent = sampleData.note;

      if (els.bypassBanner && els.bypassText) {
        if (isLongInShortMode()) {
          els.bypassText.textContent =
            "长样例超过 ≤4 字直出阈值：右侧展示纯规则离线去口头语 + 热词替换（LLM 0 ms，不做语义压缩），避免逻辑失真。";
          els.bypassBanner.hidden = false;
        } else {
          els.bypassBanner.hidden = true;
        }
      }

      els.rawList.textContent = "";
      els.polishedList.textContent = "";

      let rawCount = 0;
      const highlightTerms = getActiveHighlightTerms();

      sampleData.segments.forEach((seg, idx) => {
        const rawCard = document.createElement("p");
        rawCard.className = "vf-raw-sent";
        seg.rawTokens.forEach((tok) => {
          if (tok.type === "del") {
            const del = document.createElement("del");
            del.className = "vf-del";
            del.textContent = tok.text;
            rawCard.appendChild(del);
          } else if (tok.type === "rep") {
            const rep = document.createElement("span");
            rep.className = "vf-rep";
            rep.textContent = tok.text;
            rep.title = tok.hint;
            rawCard.appendChild(rep);
          } else {
            rawCard.appendChild(document.createTextNode(tok.text));
          }
        });
        els.rawList.appendChild(rawCard);

        const choice = getChoice(state.sample, state.mode, idx);
        if (choice === "raw") rawCount++;

        const polBtn = document.createElement("button");
        polBtn.type = "button";
        polBtn.className = "vf-pol-sent";
        polBtn.dataset.choice = choice;

        const top = document.createElement("div");
        top.className = "vf-pol-sent__top";
        const tag = document.createElement("span");
        tag.className = "vf-pol-sent__tag";
        tag.textContent = choice === "raw"
          ? "已切回原稿"
          : (isLongInShortMode() ? "纯规则去口头语（LLM 0 ms）" : "已采纳排版");
        const hint = document.createElement("span");
        hint.textContent = choice === "raw" ? "点击恢复排版" : "点击保留原稿";
        top.appendChild(tag);
        top.appendChild(hint);

        const body = document.createElement("div");
        body.className = "vf-pol-sent__body";
        if (choice === "raw") {
          body.textContent = seg.rawPlain;
        } else {
          const transformed = applyHotwordsToText(seg.polished[state.mode]);
          renderTextWithHighlights(body, transformed.text, highlightTerms);
        }

        polBtn.appendChild(top);
        polBtn.appendChild(body);
        polBtn.addEventListener("click", () => {
          const next = choice === "raw" ? "polished" : "raw";
          state.choices[choiceKey(state.sample, state.mode, idx)] = next;
          renderComparison();
        });
        els.polishedList.appendChild(polBtn);
      });

      const total = sampleData.segments.length;
      if (rawCount === 0) {
        els.adoptSummary.textContent = isLongInShortMode()
          ? "全部 " + total + " 句纯规则离线处理"
          : "全部 " + total + " 句采纳排版";
      } else if (rawCount === total) {
        els.adoptSummary.textContent = "全部 " + total + " 句保留原稿";
      } else {
        els.adoptSummary.textContent = (total - rawCount) + " 句排版 / " + rawCount + " 句保留原稿";
      }
    }

    function renderHotwords() {
      const sampleData = SAMPLES[state.sample];
      els.hotwordCount.textContent = state.hotwords.length + " 条生效";

      els.quickFixWrap.textContent = "";
      const qf = sampleData.quickFix;
      if (qf) {
        const exists = state.hotwords.some((h) => h.wrong === qf.wrong && h.right === qf.right);
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "vf-btn vf-btn--sm " + (exists ? "" : "vf-btn--soft");
        btn.disabled = exists;
        btn.textContent = exists
          ? "已入库：" + qf.wrong + " → " + qf.right
          : "+ 一键纠错入库：「" + qf.wrong + "」→「" + qf.right + "」";
        btn.addEventListener("click", () => {
          if (!exists) {
            state.hotwords.push({ wrong: qf.wrong, right: qf.right, builtin: false });
            renderHotwords();
            renderComparison();
            showToast("已加入热词表并即时替换：" + qf.wrong + " → " + qf.right);
          }
        });
        els.quickFixWrap.appendChild(btn);
      }

      els.hotwordList.textContent = "";
      state.hotwords.forEach((hw, idx) => {
        const chip = document.createElement("span");
        chip.className = "vf-hw-chip";
        const label = document.createElement("span");
        label.textContent = hw.wrong + " → ";
        const code = document.createElement("code");
        code.textContent = hw.right;
        chip.appendChild(label);
        chip.appendChild(code);

        if (!hw.builtin) {
          const del = document.createElement("button");
          del.type = "button";
          del.className = "vf-hw-chip__del";
          del.setAttribute("aria-label", "移除热词 " + hw.right);
          del.textContent = "×";
          del.addEventListener("click", () => {
            state.hotwords.splice(idx, 1);
            renderHotwords();
            renderComparison();
          });
          chip.appendChild(del);
        }
        els.hotwordList.appendChild(chip);
      });
    }

    function renderLatency() {
      const p = getLatencyProfile();
      els.latencySummary.textContent = "总耗时 " + p.totalMs + " ms = VAD " + p.vadMs + " ms + ASR " + p.asrMs + " ms + LLM " + p.llmMs + " ms";

      const vadPct = Math.max(4, Math.round((p.vadMs / p.totalMs) * 100));
      const llmPct = p.llmMs === 0 ? 0 : Math.max(6, Math.round((p.llmMs / p.totalMs) * 100));
      const asrPct = Math.max(10, 100 - vadPct - llmPct);

      els.segVad.style.width = vadPct + "%";
      els.segAsr.style.width = asrPct + "%";
      els.segAsr.classList.toggle("vf-seg--asr-fallback", p.isFallback);
      els.segLlm.style.width = llmPct + "%";

      els.latencyLegend.textContent = "";
      const items = [
        { color: "var(--vf-vad)", text: "VAD 静音裁剪：" + p.vadMs + " ms" },
        { color: p.isFallback ? "var(--vf-amber)" : "var(--vf-emerald)", text: "ASR 识别：" + p.asrMs + " ms（" + p.asrNote + "）" },
        { color: "var(--vf-cobalt)", text: "LLM 排版：" + p.llmMs + " ms（" + p.llmNote + "）" }
      ];
      items.forEach((it) => {
        const span = document.createElement("span");
        span.className = "vf-legend__item";
        const dot = document.createElement("span");
        dot.className = "vf-legend__dot";
        dot.style.background = it.color;
        span.appendChild(dot);
        span.appendChild(document.createTextNode(it.text));
        els.latencyLegend.appendChild(span);
      });
    }

    function renderBadges() {
      const isCloud = state.asr === "cloud";
      els.fallbackWrap.hidden = !isCloud;
      if (isCloud && state.cloudFallback) {
        els.engineBadge.className = "vf-pill vf-pill--amber";
        els.engineBadge.textContent = ASR_CONFIG.cloud.fallbackBadge;
      } else if (isCloud) {
        els.engineBadge.className = "vf-pill vf-pill--emerald";
        els.engineBadge.textContent = ASR_CONFIG.cloud.badge;
      } else {
        els.engineBadge.className = "vf-pill vf-pill--emerald";
        els.engineBadge.textContent = ASR_CONFIG.local.badge;
      }
      els.modeBadge.textContent = isLongInShortMode()
        ? "超 4 字 · 纯规则离线（LLM 0 ms）"
        : MODE_LABELS[state.mode];
    }

    function stopSimulation(completed) {
      state.simRunning = false;
      clearTimeout(state.simTimer);
      if (state.rafId) {
        cancelAnimationFrame(state.rafId);
        state.rafId = null;
      }
      els.console.dataset.recording = "false";
      els.simBtn.textContent = "模拟试说";
      els.simBtn.className = "vf-btn vf-btn--emerald";
      setIdleBars();

      if (completed) {
        state.hasSimulated = true;
        syncConsoleStatus();
        showToast("已完成试说模拟（" + SAMPLES[state.sample].title + "）");
      } else {
        state.hasSimulated = false;
        syncConsoleStatus();
      }
    }

    function startSimulation() {
      if (state.simRunning) {
        stopSimulation(false);
        return;
      }

      const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reducedMotion) {
        renderAll();
        stopSimulation(true);
        return;
      }

      state.simRunning = true;
      els.console.dataset.recording = "true";
      els.simBtn.textContent = "■ 停止模拟";
      els.simBtn.className = "vf-btn vf-btn--stop";
      els.consoleState.textContent = "模拟聆听中…";
      els.consoleSub.textContent = "32 柱声波采集（纯前端动画，无需开麦）";

      const startTime = performance.now();
      const totalDuration = 1750;

      function frame(now) {
        if (!state.simRunning) return;
        const elapsed = now - startTime;
        const t = elapsed / 1000;

        if (elapsed > 1100 && elapsed <= 1450) {
          els.consoleState.textContent = state.asr === "cloud" && state.cloudFallback
            ? "云端超时 → 回退本地识别…"
            : "Silero VAD + ASR 识别中…";
        } else if (elapsed > 1450) {
          const lp = getLatencyProfile();
          if (lp.llmMs === 0) {
            els.consoleState.textContent = SAMPLES[state.sample].isShortEligible
              ? "命中 ≤4 字直出旁路…"
              : "超 4 字阈值 → 纯规则离线清洗…";
          } else {
            els.consoleState.textContent = "KV-Cache 排版输出中…";
          }
        }

        for (let i = 0; i < BAR_COUNT; i++) {
          const norm = Math.abs(i - (BAR_COUNT - 1) / 2) / ((BAR_COUNT - 1) / 2);
          const env = 0.28 + 0.72 * Math.cos(norm * Math.PI * 0.5);
          const wave1 = Math.sin(t * 9.5 + i * 0.42);
          const wave2 = Math.cos(t * 5.2 - i * 0.25);
          const amp = 0.45 + 0.35 * wave1 + 0.2 * wave2;
          const px = Math.max(5, Math.min(36, Math.round(6 + 29 * env * Math.abs(amp))));
          bars[i].style.setProperty("--bar-h", px + "px");
        }

        if (elapsed < totalDuration) {
          state.rafId = requestAnimationFrame(frame);
        } else {
          renderAll();
          stopSimulation(true);
        }
      }

      state.rafId = requestAnimationFrame(frame);
    }

    function selectSample(sampleKey) {
      state.sample = sampleKey;
      els.sampleBtns.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.vfSample === sampleKey)));
      renderAll();
    }

    function renderAll() {
      renderBadges();
      renderHotwords();
      renderComparison();
      renderLatency();
      syncConsoleStatus();
    }

    els.asrBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        state.asr = btn.dataset.vfAsr;
        els.asrBtns.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
        renderAll();
      });
    });

    els.modeBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        state.mode = btn.dataset.vfMode;
        els.modeBtns.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
        renderAll();
      });
    });

    els.sampleBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        selectSample(btn.dataset.vfSample);
      });
    });

    if (els.jumpShortBtn) {
      els.jumpShortBtn.addEventListener("click", () => {
        selectSample("short_cmd");
        showToast("已切至 4 字超短指令，命中 ≤4 字旁路（LLM 0 ms）");
      });
    }

    els.fallbackCheck.addEventListener("change", () => {
      state.cloudFallback = els.fallbackCheck.checked;
      renderAll();
    });

    els.simBtn.addEventListener("click", startSimulation);

    els.hotwordForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const wrong = els.wrongInput.value.trim();
      const right = els.rightInput.value.trim();
      if (!wrong || !right) {
        showToast("请同时填写易错词与标准写法");
        return;
      }
      const dup = state.hotwords.some((h) => h.wrong === wrong && h.right === right);
      if (dup) {
        showToast("该纠错规则已在热词表中");
        return;
      }
      state.hotwords.push({ wrong, right, builtin: false });
      els.wrongInput.value = "";
      els.rightInput.value = "";
      renderHotwords();
      renderComparison();
      showToast("已纠错入库：" + wrong + " → " + right);
    });

    els.copyBtn.addEventListener("click", () => {
      const sampleData = SAMPLES[state.sample];
      const lines = sampleData.segments.map((seg, idx) => {
        if (getChoice(state.sample, state.mode, idx) === "raw") {
          return seg.rawPlain;
        }
        return applyHotwordsToText(seg.polished[state.mode]).text;
      });
      const text = lines.join("\n");
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(
          () => showToast("已复制当前采用稿（" + lines.length + " 句）"),
          () => showToast("当前采用稿已就绪（浏览器未授剪贴板权限）")
        );
      } else {
        showToast("当前采用稿已生成");
      }
    });

    setIdleBars();
    renderAll();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initVoiceFlowStudio);
  } else {
    initVoiceFlowStudio();
  }
})();
