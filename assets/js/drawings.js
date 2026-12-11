// Decorative illustrations. Project photographs and drawings can be added in HTML.
(() => {
  const palette = {
    line: "#aba7a0",
    dim: "#7d776e",
    edge: "#e0d6c6",
    accent: "#f2ae60",
    fill: "#24211e",
  };

  function path(ctx, points, { stroke = palette.line, fill, close = false, weight = 1 } = {}) {
    ctx.beginPath();
    points.forEach(([x, y], index) => {
      if (index === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    if (close) ctx.closePath();
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.lineWidth = weight;
      ctx.strokeStyle = stroke;
      ctx.stroke();
    }
  }

  function dot(ctx, [x, y], color = palette.accent, radius = 2) {
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
  }

  function architecture(ctx) {
    const nodes = [[138, 108], [294, 52], [294, 165], [501, 109], [408, 52], [408, 165]];
    const routes = [
      [[184, 108], [222, 108], [222, 52], [252, 52]],
      [[184, 108], [222, 108], [222, 165], [252, 165]],
      [[336, 52], [366, 52]], [[336, 165], [366, 165]],
      [[450, 52], [474, 52], [474, 109], [496, 109]],
      [[450, 165], [474, 165], [474, 109], [496, 109]],
    ];
    routes.forEach((route) => {
      path(ctx, route, { stroke: palette.dim });
      dot(ctx, route[0], palette.accent, 2.4);
    });
    nodes.forEach(([x, y], index) => {
      const width = index === 3 ? 5 : 42;
      path(ctx, [[x-width, y-18], [x+width, y-18], [x+width, y+18], [x-width, y+18]], {
        stroke: index === 0 || index === 3 ? palette.accent : palette.line,
        fill: palette.fill,
        close: true,
      });
      if (index !== 3) {
        path(ctx, [[x-24, y-4], [x+14, y-4]], { stroke: palette.line });
        path(ctx, [[x-24, y+4], [x+24, y+4]], { stroke: palette.dim });
      }
    });
    ctx.setLineDash([4, 5]);
    path(ctx, [[99, 197], [508, 197]], { stroke: "#85796b" });
    ctx.setLineDash([]);
  }

  function board(ctx, rectangular) {
    const project = ([x, y]) => [310 + x + .41 * y, 111 - .25 * x + .74 * y];
    const shape = (points, options) => path(ctx, points.map(project), options);
    const rectangle = (x, y, width, height, options) => shape(
      [[x, y], [x+width, y], [x+width, y+height], [x, y+height]], { ...options, close: true }
    );
    const outline = rectangular
      ? [[-173,-65], [168,-65], [168,59], [154,68], [-173,68]]
      : [[-142,-67], [124,-67], [149,-40], [149,59], [136,68], [-142,68]];
    shape(outline.map(([x, y]) => [x, y+8]), { close: true, fill: "#28221d", stroke: palette.dim });
    shape(outline, { close: true, fill: "#2c2721", stroke: palette.accent, weight: 1.35 });
    for (let i = 0; i < 10; i += 1) {
      const offset = (i - 4.5) * 8;
      const left = [-118, offset];
      const right = [105, offset + (i % 3 - 1) * 11];
      shape([left, [-91 + i, offset], [-73 + i, offset + 13], [-31, offset + 13]], { stroke: i % 3 === 0 ? palette.accent : palette.dim });
      shape([[33, offset - 6], [62 + i * 2, offset - 6], [77 + i * 2, right[1]], right], { stroke: i % 3 === 0 ? palette.accent : palette.dim });
      [left, right].forEach((point) => dot(ctx, project(point), palette.line, 1.8));
    }
    rectangle(-33, -29, 68, 61, { stroke: palette.edge, fill: "#1c1c1c" });
    rectangle(-24, -20, 50, 42, { stroke: palette.dim });
    rectangle(-111, -46, 26, 13, { stroke: palette.line, fill: palette.fill });
    rectangle(78, -48, 24, 17, { stroke: palette.line, fill: palette.fill });
    rectangle(48, 39, 38, 13, { stroke: palette.line, fill: palette.fill });
    const holes = rectangular ? [[-156,-48], [152,-48], [151,51], [-156,51]] : [[-125,-50], [125,-42], [132,47], [-125,49]];
    holes.forEach((point) => {
      dot(ctx, project(point), palette.line, 4.2);
      dot(ctx, project(point), "#101010", 2.8);
    });
    if (rectangular) {
      rectangle(-163, -30, 25, 60, { fill: "#201d1a", stroke: palette.line });
      for (let pin = -20; pin <= 20; pin += 10) dot(ctx, project([-150, pin]), palette.accent, 2);
    }
  }

  function airfoil(ctx) {
    const chord = 335;
    const start = 132;
    const baseline = 128;
    function profile(camber, thickness, color) {
      const top = [];
      const bottom = [];
      for (let index = 0; index <= 60; index += 1) {
        const x = (1 - Math.cos(index * Math.PI / 60)) / 2;
        const curve = 4 * camber * x * (1 - x);
        const height = 5 * thickness * (.2969 * Math.sqrt(x) - .126 * x - .3516 * x ** 2 + .2843 * x ** 3 - .1036 * x ** 4);
        top.push([start + x * chord, baseline - chord * (curve + height)]);
        bottom.push([start + x * chord, baseline - chord * (curve - height)]);
      }
      path(ctx, top.concat(bottom.reverse()), { close: true, stroke: color, weight: 1.25 });
    }
    ctx.setLineDash([5, 6]);
    path(ctx, [[110, baseline], [498, baseline]], { stroke: palette.dim });
    path(ctx, [[start, 69], [start, 170]], { stroke: palette.dim });
    ctx.setLineDash([]);
    profile(.045, .15, palette.accent);
    profile(.017, .103, palette.edge);
    dot(ctx, [start, baseline]);
    dot(ctx, [start + chord, baseline]);
  }

  const drawings = {
    architecture: { width: 620, height: 220, paint: architecture },
    computer: { width: 620, height: 220, paint: (ctx) => board(ctx, false) },
    pcb: { width: 620, height: 220, paint: (ctx) => board(ctx, true) },
    airfoil: { width: 620, height: 220, paint: airfoil },
  };

  for (const canvas of document.querySelectorAll("canvas[data-drawing]")) {
    const drawing = drawings[canvas.dataset.drawing];
    const ctx = canvas.getContext("2d");
    if (!drawing || !ctx) continue;

    const render = () => {
      const { width, height } = canvas.getBoundingClientRect();
      if (!width || !height) return;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      const scale = Math.min(canvas.width / drawing.width, canvas.height / drawing.height);
      ctx.translate((canvas.width - drawing.width * scale) / 2, (canvas.height - drawing.height * scale) / 2);
      ctx.scale(scale, scale);
      drawing.paint(ctx);
    };

    render();
    if ("ResizeObserver" in window) new ResizeObserver(render).observe(canvas);
    else window.addEventListener("resize", render);
  }
})();
