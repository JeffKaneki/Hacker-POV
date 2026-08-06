(() => {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const stageStart = performance.now();

  const panels = [...document.querySelectorAll("[data-reveal]")];
  const footprintCards = [...document.querySelectorAll(".footprint-card")];
  const timelineItems = [...document.querySelectorAll("#timeline li")];
  const alertStack = document.querySelector("#alert-stack");
  const terminal = document.querySelector("#terminal");
  const finalWarning = document.querySelector("#final-warning");
  const sceneClock = document.querySelector("#scene-clock");
  const hudPercent = document.querySelector("#hud-percent");
  const meterCache = document.querySelector("#meter-cache");
  const meterSessions = document.querySelector("#meter-sessions");
  const meterProfile = document.querySelector("#meter-profile");

  const alerts = [
    "Unauthorized Session Detected",
    "Security Bypass (Simulation)",
    "Local Cache Indexed",
    "Session Mirror Created",
    "Activity Visualization Complete",
  ];

  const terminalLines = [
    { tone: "", label: "VISUAL-LINK", text: "handshake glow established" },
    { tone: "", label: "PROFILE-MAP", text: "placeholder identity shell rendered" },
    { tone: "warn", label: "SESSION-VIEW", text: "simulated browser artifacts staged" },
    { tone: "", label: "CACHE-LENS", text: "fictional local index assembled" },
    { tone: "danger", label: "RISK-METER", text: "critical drama threshold reached" },
    { tone: "", label: "CONTACT-WAVE", text: "demo contact graph illuminated" },
    { tone: "warn", label: "MIRROR-HUD", text: "synthetic session overlay complete" },
    { tone: "", label: "AWARENESS", text: "education message queued" },
  ];

  const footprintStatuses = [
    "03 signals synchronized",
    "08 profiles synchronized",
    "05 sessions synchronized",
    "42 contacts synchronized",
    "06 vaults synchronized",
    "19 files synchronized",
    "27 images synchronized",
    "11 apps synchronized",
  ];

  const setTimer = (callback, delay) => {
    window.setTimeout(callback, delay);
  };

  const randomHex = (length) => {
    const alphabet = "0123456789ABCDEF";
    let value = "";
    for (let i = 0; i < length; i += 1) {
      value += alphabet[Math.floor(Math.random() * alphabet.length)];
    }
    return value;
  };

  const addTerminalLine = (entry) => {
    if (!terminal) {
      return;
    }

    const line = document.createElement("div");
    line.className = `terminal-line ${entry.tone}`.trim();
    line.textContent = `[${randomHex(4)}:${randomHex(6)}] ${entry.label} :: ${entry.text}`;
    terminal.appendChild(line);

    while (terminal.children.length > 12) {
      terminal.removeChild(terminal.firstElementChild);
    }

    terminal.scrollTop = terminal.scrollHeight;
  };

  const addAlert = (message) => {
    if (!alertStack) {
      return;
    }

    const item = document.createElement("div");
    item.className = "alert-item";
    item.textContent = message;
    alertStack.appendChild(item);
  };

  const revealPanels = () => {
    panels.forEach((panel) => {
      const order = Number(panel.dataset.reveal || 1);
      setTimer(() => panel.classList.add("visible"), order * 620);
    });
  };

  const runFootprint = () => {
    footprintCards.forEach((card, index) => {
      const delay = 4100 + Number(card.dataset.delay || 0) * 420;
      setTimer(() => {
        const status = card.querySelector("em");
        card.classList.add("synced");
        if (status) {
          status.textContent = footprintStatuses[index] || "Synchronized";
        }
      }, delay);
    });
  };

  const runTimeline = () => {
    timelineItems.forEach((item, index) => {
      const startDelay = 4900 + index * 920;
      setTimer(() => {
        timelineItems.forEach((previous, previousIndex) => {
          if (previousIndex < index) {
            previous.classList.remove("active");
            previous.classList.add("done");
          }
        });
        item.classList.add("active");
      }, startDelay);

      setTimer(() => {
        item.classList.remove("active");
        item.classList.add("done");
      }, startDelay + 760);
    });
  };

  const runAlerts = () => {
    alerts.forEach((message, index) => {
      setTimer(() => addAlert(message), 5600 + index * 1050);
    });
  };

  const runTerminal = () => {
    terminalLines.forEach((entry, index) => {
      setTimer(() => addTerminalLine(entry), 2600 + index * 940);
    });

    const filler = () => {
      const variants = [
        { tone: "", label: "HEX-TRACE", text: "synthetic packet lights cycling" },
        { tone: "", label: "NODE-PULSE", text: "fictional route shimmer updated" },
        { tone: "warn", label: "VISUAL-ONLY", text: "no data leaves this browser" },
      ];
      addTerminalLine(variants[Math.floor(Math.random() * variants.length)]);
    };

    if (!prefersReducedMotion) {
      window.setInterval(filler, 1850);
    }
  };

  const runHudMeters = () => {
    const update = () => {
      const elapsed = performance.now() - stageStart;
      const value = Math.min(100, Math.floor((elapsed / 12000) * 100));

      if (hudPercent) {
        hudPercent.textContent = String(value).padStart(2, "0");
      }
      if (meterCache) {
        meterCache.style.width = `${Math.min(100, value + 8)}%`;
      }
      if (meterSessions) {
        meterSessions.style.width = `${Math.min(100, Math.max(0, value - 10))}%`;
      }
      if (meterProfile) {
        meterProfile.style.width = `${Math.min(100, Math.max(0, value - 24))}%`;
      }

      if (value >= 100) {
        window.clearInterval(timer);
      }
    };

    const timer = window.setInterval(update, 120);
    update();
  };

  const runClock = () => {
    const tick = () => {
      const elapsed = Math.floor((performance.now() - stageStart) / 1000);
      const seconds = String(elapsed % 60).padStart(2, "0");
      const minutes = String(Math.floor(elapsed / 60) % 60).padStart(2, "0");
      const hours = String(Math.floor(elapsed / 3600)).padStart(2, "0");
      if (sceneClock) {
        sceneClock.textContent = `${hours}:${minutes}:${seconds}`;
      }

    };

    tick();
    window.setInterval(tick, 250);
  };

  const showFinalWarning = () => {
    if (!finalWarning) {
      return;
    }

    const lineOne = finalWarning.querySelector('[data-final-step="line-1"]');
    const lineTwo = finalWarning.querySelector('[data-final-step="line-2"]');
    const icons = finalWarning.querySelector('[data-final-step="icons"]');
    const exposure = finalWarning.querySelector('[data-final-step="exposure"]');
    const actions = finalWarning.querySelector('[data-final-step="actions"]');
    const finalIcons = [...finalWarning.querySelectorAll(".final-icon")];

    const showStep = (element) => {
      if (!element) {
        return;
      }
      element.classList.remove("final-step-exit");
      element.classList.add("final-step-active");
    };

    const hideStep = (element) => {
      if (!element) {
        return;
      }
      element.classList.remove("final-step-active");
      element.classList.add("final-step-exit");
    };

    const overlayAt = 14200;
    const lineOneAt = overlayAt + 2400;
    const lineTwoAt = lineOneAt + 5200;
    const iconsAt = lineTwoAt + 5200;
    const exposureAt = iconsAt + 6500;
    const actionsAt = exposureAt + 6000;

    setTimer(() => {
      finalWarning.classList.add("visible");
    }, overlayAt);

    setTimer(() => showStep(lineOne), lineOneAt);
    setTimer(() => hideStep(lineOne), lineOneAt + 3600);

    setTimer(() => showStep(lineTwo), lineTwoAt);
    setTimer(() => hideStep(lineTwo), lineTwoAt + 3700);

    setTimer(() => showStep(icons), iconsAt);
    finalIcons.forEach((icon, index) => {
      const warningDelay = iconsAt + 1200 + index * 560;
      setTimer(() => icon.classList.add("icon-visible"), iconsAt + 420);
      setTimer(() => icon.classList.add("icon-warning"), warningDelay);
    });
    setTimer(() => hideStep(icons), iconsAt + 5800);

    setTimer(() => showStep(exposure), exposureAt);
    setTimer(() => hideStep(exposure), exposureAt + 4300);

    setTimer(() => showStep(actions), actionsAt);
  };

  const initBackground = () => {
    const canvas = document.querySelector("#background-canvas");
    if (!canvas) {
      return;
    }

    const ctx = canvas.getContext("2d", { alpha: true });
    const particles = [];
    const streams = [];
    const binary = [];

    const worldNodes = [
      { x: 0.18, y: 0.36, r: 1.2 },
      { x: 0.29, y: 0.47, r: 1.7 },
      { x: 0.42, y: 0.38, r: 1.1 },
      { x: 0.55, y: 0.52, r: 1.4 },
      { x: 0.68, y: 0.42, r: 1.8 },
      { x: 0.78, y: 0.58, r: 1.2 },
      { x: 0.62, y: 0.68, r: 1.1 },
    ];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      particles.length = 0;
      streams.length = 0;
      binary.length = 0;

      const particleCount = Math.min(110, Math.max(52, Math.floor(window.innerWidth / 15)));
      for (let i = 0; i < particleCount; i += 1) {
        particles.push({
          x: Math.random() * window.innerWidth,
          y: Math.random() * window.innerHeight,
          vx: (Math.random() - 0.5) * 0.18,
          vy: (Math.random() - 0.5) * 0.18,
          size: Math.random() * 1.7 + 0.4,
          hue: Math.random() > 0.55 ? "52, 232, 255" : "96, 255, 146",
        });
      }

      const streamCount = Math.min(38, Math.max(16, Math.floor(window.innerWidth / 46)));
      for (let i = 0; i < streamCount; i += 1) {
        streams.push({
          x: Math.random() * window.innerWidth,
          y: Math.random() * window.innerHeight,
          length: Math.random() * 90 + 45,
          speed: Math.random() * 0.85 + 0.35,
          alpha: Math.random() * 0.16 + 0.06,
        });
      }

      const binaryCount = Math.min(48, Math.max(18, Math.floor(window.innerWidth / 38)));
      for (let i = 0; i < binaryCount; i += 1) {
        binary.push({
          x: Math.random() * window.innerWidth,
          y: Math.random() * window.innerHeight,
          value: Math.random() > 0.5 ? "1" : "0",
          speed: Math.random() * 0.34 + 0.08,
          alpha: Math.random() * 0.2 + 0.06,
        });
      }
    };

    const drawWorldMap = (time) => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      const mapWidth = Math.min(width * 0.74, 1180);
      const mapHeight = Math.min(height * 0.52, 520);
      const offsetX = (width - mapWidth) / 2;
      const offsetY = Math.max(76, height * 0.16);

      ctx.save();
      ctx.globalAlpha = 0.28;
      ctx.strokeStyle = "rgba(52, 232, 255, 0.28)";
      ctx.lineWidth = 1;

      const landMasses = [
        [0.06, 0.38, 0.17, 0.18],
        [0.2, 0.55, 0.13, 0.14],
        [0.34, 0.34, 0.18, 0.14],
        [0.5, 0.44, 0.24, 0.18],
        [0.72, 0.38, 0.16, 0.13],
        [0.8, 0.62, 0.1, 0.1],
      ];

      landMasses.forEach(([x, y, w, h], index) => {
        ctx.beginPath();
        ctx.ellipse(
          offsetX + x * mapWidth,
          offsetY + y * mapHeight,
          w * mapWidth,
          h * mapHeight,
          Math.sin(index) * 0.25,
          0,
          Math.PI * 2
        );
        ctx.stroke();
      });

      ctx.globalAlpha = 0.72;
      worldNodes.forEach((node, index) => {
        const x = offsetX + node.x * mapWidth;
        const y = offsetY + node.y * mapHeight;
        const pulse = Math.sin(time * 0.003 + index) * 0.5 + 0.5;

        ctx.beginPath();
        ctx.arc(x, y, 5 + pulse * 7 * node.r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${index % 3 === 0 ? "255, 54, 88" : "96, 255, 146"}, ${0.16 + pulse * 0.18})`;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(x, y, 2.5 * node.r, 0, Math.PI * 2);
        ctx.fillStyle = index % 3 === 0 ? "#ff3658" : "#60ff92";
        ctx.shadowBlur = 18;
        ctx.shadowColor = ctx.fillStyle;
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      for (let i = 0; i < worldNodes.length - 1; i += 1) {
        const a = worldNodes[i];
        const b = worldNodes[(i + 2) % worldNodes.length];
        const progress = (Math.sin(time * 0.002 + i) + 1) / 2;
        const ax = offsetX + a.x * mapWidth;
        const ay = offsetY + a.y * mapHeight;
        const bx = offsetX + b.x * mapWidth;
        const by = offsetY + b.y * mapHeight;

        ctx.beginPath();
        ctx.moveTo(ax, ay);
        ctx.lineTo(bx, by);
        ctx.strokeStyle = `rgba(52, 232, 255, ${0.08 + progress * 0.22})`;
        ctx.stroke();
      }

      ctx.restore();
    };

    const draw = (time = 0) => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      drawWorldMap(time);

      streams.forEach((stream) => {
        stream.y += stream.speed;
        if (stream.y - stream.length > window.innerHeight) {
          stream.y = -stream.length;
          stream.x = Math.random() * window.innerWidth;
        }
        const gradient = ctx.createLinearGradient(stream.x, stream.y - stream.length, stream.x, stream.y);
        gradient.addColorStop(0, "rgba(52, 232, 255, 0)");
        gradient.addColorStop(1, `rgba(52, 232, 255, ${stream.alpha})`);
        ctx.strokeStyle = gradient;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(stream.x, stream.y - stream.length);
        ctx.lineTo(stream.x, stream.y);
        ctx.stroke();
      });

      particles.forEach((particle, index) => {
        particle.x += particle.vx;
        particle.y += particle.vy;

        if (particle.x < -10) particle.x = window.innerWidth + 10;
        if (particle.x > window.innerWidth + 10) particle.x = -10;
        if (particle.y < -10) particle.y = window.innerHeight + 10;
        if (particle.y > window.innerHeight + 10) particle.y = -10;

        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${particle.hue}, 0.52)`;
        ctx.fill();

        for (let j = index + 1; j < particles.length; j += 1) {
          const other = particles[j];
          const dx = particle.x - other.x;
          const dy = particle.y - other.y;
          const distance = Math.hypot(dx, dy);
          if (distance < 105) {
            ctx.strokeStyle = `rgba(52, 232, 255, ${(1 - distance / 105) * 0.08})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(particle.x, particle.y);
            ctx.lineTo(other.x, other.y);
            ctx.stroke();
          }
        }
      });

      ctx.font = "12px Consolas, monospace";
      binary.forEach((bit) => {
        bit.y += bit.speed;
        if (bit.y > window.innerHeight + 20) {
          bit.y = -20;
          bit.x = Math.random() * window.innerWidth;
          bit.value = Math.random() > 0.5 ? "1" : "0";
        }
        ctx.fillStyle = `rgba(96, 255, 146, ${bit.alpha})`;
        ctx.fillText(bit.value, bit.x, bit.y);
      });

      if (!prefersReducedMotion) {
        requestAnimationFrame(draw);
      }
    };

    window.addEventListener("resize", resize);
    resize();
    draw();
  };

  revealPanels();
  runFootprint();
  runTimeline();
  runAlerts();
  runTerminal();
  runHudMeters();
  runClock();
  showFinalWarning();
  initBackground();
})();
