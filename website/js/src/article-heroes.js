// Build-time CSS bindings. Identity forms keep direct-source tests readable;
// build.rs replaces calls with literals and Oxc removes unused helpers.
var cssClasses = value => value, cssSelector = value => value, cssToken = value => value, cssHtml = value => value;
// Build-time shader marker; identity keeps direct-source execution readable.
var glsl = value => value;

// One renderer for the article scenes. See _docs/article-hero-atlas.md for the
// content/algorithm/treatment matrix. None of these are personality scores or
// live business data; they are deterministic editorial abstractions.
(() => {
    const SLUGS = [
        'auteurs', 'autonomous-av-studio', 'big-personality', 'claude-code-lsp',
        'jsx-like-rust-macro', 'mcp-blender-library-3d-print', 'project-foottraffic',
        'talking-not-typing', 'the-casino-hypothesis', 'the-execution-marketplace',
        'vibe-coding-a-shop', 'your-gmail-avatar-is-part-of-your-job-search', 'two-hexhavens',
    ];
    const VERTEX = glsl(`#version 300 es
    in vec2 a_position;
    void main() { gl_Position = vec4(a_position, 0.0, 1.0); }`);
    const FRAGMENT = glsl(`#version 300 es
    precision highp float;
    uniform vec2 u_resolution;
    uniform vec2 u_pointer;
    uniform float u_time;
    uniform int u_scene;
    uniform float u_identity_strength;
    uniform vec3 u_paper, u_ink, u_accent, u_secondary, u_tertiary;
    out vec4 outColor;

    float hash21(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
    float valueNoise(vec2 p) {
        vec2 i = floor(p), f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash21(i), hash21(i + vec2(1, 0)), f.x),
                   mix(hash21(i + vec2(0, 1)), hash21(i + vec2(1, 1)), f.x), f.y);
    }
    float box(vec2 p, vec2 b) {
        vec2 d = abs(p) - b;
        return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0);
    }
    float segment(vec2 p, vec2 a, vec2 b) {
        vec2 v = b - a;
        return length(p - (a + v * clamp(dot(p - a, v) / dot(v, v), 0.0, 1.0)));
    }
    float stroke(float d, float w) { return 1.0 - smoothstep(w, w + 0.003, abs(d)); }
    float fill(float d) { return 1.0 - smoothstep(-0.003, 0.003, d); }
    float ring(vec2 p, float r, float w) { return stroke(length(p) - r, w); }
    vec2 graphNode(int i) {
        if (i == 0) return vec2(-0.46, 0.0);
        if (i == 1) return vec2(-0.16, 0.26);
        if (i == 2) return vec2(-0.12, -0.25);
        if (i == 3) return vec2(0.18, 0.3);
        if (i == 4) return vec2(0.19, -0.16);
        return vec2(0.48, 0.04);
    }
    int graphDepth(int i) {
        if (i == 0) return 0;
        if (i < 3) return 1;
        if (i < 5) return 2;
        return 3;
    }
    float identitySample(int i) {
        if (i < 0 || i > 8) return 0.0;
        if (i == 0) return 0.12;
        if (i == 1) return 0.19;
        if (i == 2) return 0.14;
        if (i == 3) return 0.27;
        if (i == 4) return 0.17;
        if (i == 5) return 0.23;
        if (i == 6) return 0.09;
        if (i == 7) return 0.18;
        return 0.13;
    }
    float identityMark(vec2 p) {
        float distanceToMark = 10.0;
        for (int i = 0; i < 9; i++) {
            vec2 center = vec2((float(i) - 4.0) * 0.065, 0.0);
            distanceToMark = min(distanceToMark, box(p - center, vec2(0.018, identitySample(i))));
        }
        return distanceToMark;
    }
    void main() {
        float aspect = u_resolution.x / u_resolution.y;
        vec2 p = (gl_FragCoord.xy / u_resolution.xy - 0.5) * vec2(aspect, 1.0);
        p += (u_pointer - 0.5) * 0.018;
        float t = u_time, a = 0.0, b = 0.0, c = 0.0;
        vec3 color = mix(u_paper, u_ink, 0.055 + 0.035 * p.y);
        float paperGrid = stroke(fract(p.x * 17.0) - 0.5, 0.006) *
                          stroke(fract(p.y * 17.0) - 0.5, 0.006);
        color = mix(color, u_ink, paperGrid * 0.065);

        if (u_scene == 0) {
            // Barycentric palette interpolation plus coherent value noise:
            // disciplines blend into one orb without collapsing to a flat hue.
            float d = length(p);
            float mask = 1.0 - smoothstep(0.355, 0.366, d);
            float theta = atan(p.y, p.x) + t * 0.085;
            float w = 0.5 + 0.25 * sin(theta * 2.0) + 0.25 * valueNoise(p * 4.0 + t * 0.12);
            vec3 spectrum = mix(u_accent, u_secondary, smoothstep(0.12, 0.83, w));
            spectrum = mix(spectrum, u_tertiary, smoothstep(0.55, 1.0, w) * 0.44);
            color = mix(color, spectrum, mask * 0.94);
            a = ring(p, 0.37, 0.0015) * 0.55;
        } else if (u_scene == 1) {
            // Topological scheduling: two film strips share one clock, and
            // successive cells illuminate only after their predecessor.
            for (int i = 0; i < 8; i++) {
                float x = (float(i % 4) - 1.5) * 0.205;
                float y = (i < 4 ? 0.16 : -0.16);
                vec2 q = p - vec2(x, y);
                float frame = box(q, vec2(0.077, 0.125));
                b += stroke(frame, 0.002);
                float phase = fract(t * 0.11) * 8.0;
                float scheduled = 1.0 - smoothstep(0.0, 0.65, abs(phase - float(i)));
                a += fill(frame + 0.014) * (0.18 + 0.62 * scheduled);
                c += stroke(segment(q, vec2(-0.055, -0.085), vec2(0.055, 0.085)), 0.001) * 0.25;
            }
            c += stroke(p.y, 0.003) * step(abs(p.x), 0.45);
        } else if (u_scene == 2) {
            // Seven-seed Voronoi: boundaries move with the lenses; the
            // portrait remains a continuum rather than a categorical type.
            float near1 = 10.0, near2 = 10.0;
            for (int i = 0; i < 7; i++) {
                float angle = float(i) * 6.2831853 / 7.0 + t * 0.035;
                vec2 seed = vec2(cos(angle) * 0.25, sin(angle) * 0.21);
                float d = length(p - seed);
                if (d < near1) { near2 = near1; near1 = d; }
                else if (d < near2) near2 = d;
                b += ring(p - seed, 0.016, 0.002);
            }
            float field = length(p / vec2(1.35, 1.0));
            a = stroke(near2 - near1, 0.004) * (1.0 - smoothstep(0.30, 0.39, field));
            c = ring(p, 0.34, 0.001) + ring(p, 0.26, 0.001) * 0.35;
        } else if (u_scene == 3) {
            // Breadth-first traversal: references light by graph depth,
            // including indirect edges that a literal text scan would miss.
            float wave = fract(t * 0.115) * 4.0;
            for (int i = 0; i < 6; i++) {
                vec2 n = graphNode(i);
                int next = i == 0 ? 1 : i == 1 ? 3 : i == 2 ? 4 : 5;
                if (i < 5) b += stroke(segment(p, n, graphNode(next)), 0.0015) * 0.65;
                float frontier = 1.0 - smoothstep(0.0, 0.6, abs(wave - float(graphDepth(i))));
                a += ring(p - n, 0.025 + 0.006 * frontier, 0.004) * (0.45 + frontier);
                c += fill(length(p - n) - 0.006) * (0.25 + frontier);
            }
        } else if (u_scene == 4) {
            // Recursive descent / stack depth: each nested pair is a parser
            // frame; the center token grows outward into structured output.
            for (int i = 0; i < 5; i++) {
                float f = float(i), open = fract(t * 0.19 + f * 0.18);
                vec2 size = vec2(0.105 + f * 0.092, 0.105 + f * 0.057);
                float contour = box(p, size);
                a += stroke(contour, 0.002) * (0.25 + open * 0.16);
                b += stroke(segment(p, vec2(-size.x, -size.y), vec2(-size.x, size.y)), 0.004);
                b += stroke(segment(p, vec2(size.x, -size.y), vec2(size.x, size.y)), 0.004);
            }
            c = fill(box(p, vec2(0.03, 0.03))) * 0.8;
        } else if (u_scene == 5) {
            // Signed-distance unions sampled by a virtual FDM slicer: the
            // figure only appears where a printable horizontal layer exists.
            float head = length(p - vec2(-0.015, 0.15)) - 0.087;
            float body = box(p - vec2(-0.015, -0.02), vec2(0.115, 0.13));
            float legs = min(box(p - vec2(-0.072, -0.185), vec2(0.048, 0.07)),
                             box(p - vec2(0.043, -0.185), vec2(0.048, 0.07)));
            float hammer = min(box(p - vec2(0.23, 0.14), vec2(0.09, 0.05)),
                               box(p - vec2(0.23, -0.04), vec2(0.013, 0.18)));
            float shape = min(min(head, body), min(legs, hammer));
            float base = box(p - vec2(0.02, -0.29), vec2(0.28, 0.028));
            shape = min(shape, base);
            float layer = fract((p.y + 0.5) * 41.0);
            a = fill(shape) * (0.32 + 0.5 * smoothstep(0.0, 0.10, layer));
            b = stroke(shape, 0.002);
            c = fill(shape) * (1.0 - smoothstep(0.08, 0.13, layer)) * 0.5;
        } else if (u_scene == 6) {
            // Lattice flood-fill / Manhattan distance: one paid storefront
            // upgrade propagates through adjacent plaza blocks.
            float growth = 1.0 + fract(t * 0.055) * 4.0;
            for (int y = -2; y <= 2; y++) for (int x = -4; x <= 4; x++) {
                vec2 q = p - vec2(float(x) * 0.14, float(y) * 0.145);
                float block = box(q, vec2(0.053, 0.052));
                float distanceFromSeed = float(abs(x) + abs(y));
                float reached = 1.0 - smoothstep(growth - 0.35, growth + 0.25, distanceFromSeed);
                b += stroke(block, 0.0015) * 0.47;
                a += fill(block + 0.013) * reached * 0.58;
            }
            c = ring(p, 0.042, 0.004);
        } else if (u_scene == 7) {
            // Fourier-style harmonic synthesis is sampled into quantized
            // blocks: spoken signal becomes discrete, shippable structure.
            float amplitude = 0.08 * sin(p.x * 35.0 - t * 2.0)
                            + 0.035 * sin(p.x * 79.0 + t * 1.3);
            float taper = 1.0 - smoothstep(-0.18, 0.18, p.x);
            a = stroke(p.y - amplitude * taper, 0.003) * step(p.x, 0.1);
            for (int i = 0; i < 5; i++) {
                float x = 0.13 + float(i % 3) * 0.115;
                float y = (float(i / 3) - 0.5) * 0.18;
                b += stroke(box(p - vec2(x, y), vec2(0.048, 0.055)), 0.002);
                c += fill(box(p - vec2(x, y), vec2(0.038, 0.044))) * 0.30;
            }
        } else if (u_scene == 8) {
            // A deterministic Markov-style transition table sends each reel
            // through a long near-match state, then back to the start.
            b = stroke(box(p, vec2(0.38, 0.32)), 0.003);
            for (int i = 0; i < 3; i++) {
                vec2 q = p - vec2((float(i) - 1.0) * 0.235, 0.0);
                float angle = atan(q.y, q.x);
                float stepIndex = floor(t * 0.34);
                float state = mod(stepIndex + float(i == 2 ? 1 : 0), 5.0) / 5.0;
                float gap = 1.0 - smoothstep(0.13, 0.17, abs(atan(sin(angle - state * 6.283), cos(angle - state * 6.283))));
                a += ring(q, 0.09, 0.008) * gap;
                c += ring(q, 0.11, 0.0015) * 0.5;
            }
        } else if (u_scene == 9) {
            // Min-cost flow: choose the cheapest input edge at each tick;
            // its packet moves through the order book before costs change.
            vec2 hub = vec2(0.0, 0.0);
            float minimum = 10.0;
            for (int i = 0; i < 3; i++) {
                float cost = float(i) * 0.24 + 0.18 * sin(t * 0.4 + float(i) * 2.0);
                minimum = min(minimum, cost);
            }
            for (int i = 0; i < 3; i++) {
                float angle = float(i) * 2.094395 + 1.570796;
                vec2 source = vec2(cos(angle) * 0.38, sin(angle) * 0.29);
                float cost = float(i) * 0.24 + 0.18 * sin(t * 0.4 + float(i) * 2.0);
                float winner = 1.0 - step(0.001, cost - minimum);
                b += stroke(segment(p, source, hub), 0.003) * (0.45 + winner * 0.65);
                vec2 packet = mix(source, hub, fract(t * (0.11 + winner * 0.08) + float(i) * 0.29));
                a += fill(length(p - packet) - 0.012) * (0.5 + winner * 0.5);
                c += ring(p - source, 0.036, 0.002);
            }
            a += stroke(box(p, vec2(0.078, 0.085)), 0.004);
        } else if (u_scene == 10) {
            // FLIP transform: a card's First and Last rectangles interpolate
            // while the rest of the product grid stays spatially stable.
            for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
                vec2 center = vec2(float(x) * 0.145 - 0.18, float(y) * 0.145);
                float card = box(p - center, vec2(0.06, 0.06));
                b += stroke(card, 0.002) * 0.65;
                c += fill(card + 0.012) * 0.14;
            }
            float progress = 0.5 + 0.5 * sin(t * 0.6);
            vec2 center = mix(vec2(-0.18, 0.0), vec2(0.245, 0.0), progress);
            vec2 size = mix(vec2(0.061), vec2(0.17, 0.205), progress);
            a += stroke(box(p - center, size), 0.005);
            a += fill(box(p - center, size - 0.012)) * 0.19;
            b += stroke(segment(p, vec2(-0.10, 0.12), center + vec2(-size.x, size.y)), 0.001) * progress;
        } else if (u_scene == 11) {
            // Normalized cross-correlation / print registration: repeated
            // impressions of one signature cohere when their identity aligns.
            // This is an editorial analogy, not a score of a person's value.
            float angle = 0.43;
            vec2 q = mat2(cos(angle), -sin(angle), sin(angle), cos(angle)) * p;
            float lag = 1.2 * sin(t * 0.32);
            float matchStrength = u_identity_strength;
            vec2 offset = vec2(lag * 0.065, 0.042 * sin(t * 0.32));
            float reference = identityMark(q);
            float firstImpression = identityMark(q - offset);
            float nextImpression = identityMark(q + offset);
            a = fill(firstImpression) * (0.32 + 0.30 * matchStrength);
            b = fill(nextImpression) * (0.30 + 0.26 * matchStrength);
            c = fill(reference) * (0.12 + 0.70 * pow(matchStrength, 9.0));
            // Unmoving register marks keep the drifting impressions legible.
            for (int x = -1; x <= 1; x += 2) for (int y = -1; y <= 1; y += 2) {
                vec2 corner = vec2(float(x) * 0.49, float(y) * 0.34);
                c += stroke(segment(p, corner - vec2(0.026, 0.0), corner + vec2(0.026, 0.0)), 0.0015) * 0.45;
                c += stroke(segment(p, corner - vec2(0.0, 0.026), corner + vec2(0.0, 0.026)), 0.0015) * 0.45;
            }
        } else if (u_scene == 12) {
            // A matched pair is tested under the same starting conditions.
            // The two result grids advance together like a trial ledger.
            float column = p.x < 0.0 ? -1.0 : 1.0;
            vec2 q = p - vec2(column * 0.227, 0.12);
            float card = box(q, vec2(0.139, 0.182));
            b = stroke(card, 0.003) + fill(card) * 0.16;
            c = stroke(box(q - vec2(0.0, 0.027), vec2(0.068, 0.085)), 0.002);
            c += stroke(segment(q, vec2(-0.06, -0.116), vec2(0.06, -0.116)), 0.002);
            a = fill(abs(q.x) + abs(q.y - 0.027) - 0.043) * 0.72;
            vec2 grid = vec2(q.x + 0.168, p.y + 0.265) / vec2(0.042, 0.052);
            vec2 cell = floor(grid);
            float inGrid = step(0.0, cell.x) * step(cell.x, 7.0) * step(0.0, cell.y) * step(cell.y, 2.0);
            float scan = floor(fract(t * 0.09) * 24.0);
            float lit = 1.0 - step(0.5, abs(cell.x + cell.y * 8.0 - scan));
            float mark = fill(box((fract(grid) - 0.5) * vec2(0.042, 0.052), vec2(0.009, 0.003)));
            c += inGrid * mark * 0.44;
            a += inGrid * mark * lit;
        }

        color = mix(color, u_secondary, clamp(b * 0.65, 0.0, 1.0));
        color = mix(color, u_accent, clamp(a * 0.9, 0.0, 1.0));
        color = mix(color, u_ink, clamp(c * 0.65, 0.0, 1.0));

        // One treatment algebra, selected per scene. It behaves consistently
        // across themes because it changes coverage/luminance, not named hues.
        if (u_scene == 2 || u_scene == 5 || u_scene == 6) {
            float dot = length(fract(gl_FragCoord.xy / 5.0) - 0.5);
            color = mix(color, u_accent, (1.0 - smoothstep(0.28, 0.34, dot)) * a * 0.22); // halftone
        }
        if (u_scene == 3 || u_scene == 4 || u_scene == 7) {
            float threshold = hash21(floor(gl_FragCoord.xy / 4.0));
            color = mix(color, u_secondary, step(threshold, clamp(b, 0.0, 1.0)) * 0.12); // ordered signal dither
        }
        if (u_scene == 1 || u_scene == 8) {
            color *= 0.97 + 0.03 * sin(gl_FragCoord.y * 1.2); // TV raster
        }
        if (u_scene == 11) {
            // A diagonal engraved register distinguishes each overprinted bar.
            float hatch = stroke(fract((p.x + p.y) * 92.0) - 0.5, 0.06);
            color = mix(color, u_paper, hatch * clamp(a + b, 0.0, 1.0) * 0.20);
        }
        color += (valueNoise(gl_FragCoord.xy * 0.35 + t * 0.3) - 0.5) * 0.018;
        outColor = vec4(clamp(color, 0.0, 1.0), 1.0);
    }`);

    const instances = new Map();
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const probe = document.createElement('canvas');
    probe.width = probe.height = 1;
    const swatch = probe.getContext('2d', { willReadFrequently: true });
    function color(properties, fallback) {
        if (!swatch) return [0.5, 0.5, 0.5];
        const style = getComputedStyle(document.documentElement);
        const bodyStyle = getComputedStyle(document.body);
        const value = properties.map(name => style.getPropertyValue(name).trim() || bodyStyle.getPropertyValue(name).trim()).find(Boolean);
        swatch.fillStyle = fallback;
        try { if (value) swatch.fillStyle = value; } catch { /* keep fallback */ }
        swatch.fillRect(0, 0, 1, 1);
        return [...swatch.getImageData(0, 0, 1, 1).data].slice(0, 3).map(channel => channel / 255);
    }
    const palette = () => ({
        paper: color(['--ctp-mantle', '--paper'], '#f5f2eb'),
        ink: color(['--ctp-text', '--ink'], '#30263a'),
        accent: color(['--accent', '--plum'], '#795477'),
        secondary: color(['--ctp-blue', '--ink-soft'], '#6480a2'),
        tertiary: color(['--ctp-pink', '--plum'], '#b56b93'),
    });
    // This correlation depends only on time, not a fragment coordinate. Its
    // nine samples are evaluated once per frame instead of for every pixel.
    const identitySamples = [0.12, 0.19, 0.14, 0.27, 0.17, 0.23, 0.09, 0.18, 0.13];
    function identityStrength(time) {
        const lag = 1.2 * Math.sin(time * 0.00032);
        const sample = index => identitySamples[index] || 0;
        let product = 0, referenceEnergy = 0, encounterEnergy = 0;
        for (let i = 0; i < identitySamples.length; i++) {
            const at = i + lag, index = Math.floor(at), fraction = at - index;
            const encounter = sample(index) * (1 - fraction) + sample(index + 1) * fraction;
            const reference = sample(i);
            product += reference * encounter;
            referenceEnergy += reference * reference;
            encounterEnergy += encounter * encounter;
        }
        return product / Math.sqrt(Math.max(referenceEnergy * encounterEnergy, 0.0001));
    }
    function shader(gl, kind, source) {
        const part = gl.createShader(kind);
        gl.shaderSource(part, source);
        gl.compileShader(part);
        // COMPILE_STATUS immediately after compileShader synchronizes the
        // driver. The linked program is checked after the nonblocking poll.
        return part;
    }
    function setup(figure) {
        if (instances.has(figure)) return;
        const canvas = figure.querySelector(cssSelector('.article-hero-canvas'));
        const scene = SLUGS.indexOf(figure.dataset.articleHero);
        if (scene < 0 || !canvas) return;
        const lifetime = new AbortController(), signal = lifetime.signal;
        let gl, program, buffer, uniforms, extension;
        let raf = 0, compileTimer = 0, visible = false, disposed = false, ready = false;
        let compiling = false, compileStarted = 0, contextLost = false;
        let colors = palette(), colorsDirty = true;
        let size = { width: figure.clientWidth, height: figure.clientHeight };
        const pointer = [0.5, 0.5];
        const suspended = () => contextLost || document.hidden || window.__engNav?.busy
            || document.body.classList.contains(cssToken('journey-revealing'));
        const stop = () => { cancelAnimationFrame(raf); raf = 0; };
        function resize() {
            const phone = matchMedia('(pointer: coarse)').matches && innerWidth <= 672;
            const dpr = Math.min(devicePixelRatio || 1, phone ? 1 : 1.5);
            const scale = Math.min(1, (phone ? 640 : 960) / Math.max(size.width * dpr, size.height * dpr, 1));
            const width = Math.max(1, Math.round(size.width * dpr * scale));
            const height = Math.max(1, Math.round(size.height * dpr * scale));
            if (canvas.width !== width || canvas.height !== height) {
                canvas.width = width; canvas.height = height;
                gl.viewport(0, 0, width, height);
                gl.uniform2f(uniforms.resolution, width, height);
            }
        }
        function draw(time) {
            if (!ready || disposed || !figure.isConnected || gl.isContextLost()) return;
            resize();
            if (colorsDirty) {
                for (const key of ['paper', 'ink', 'accent', 'secondary', 'tertiary']) gl.uniform3f(uniforms[key], ...colors[key]);
                colorsDirty = false;
            }
            const instant = reduced.matches ? 0 : time;
            gl.uniform2f(uniforms.pointer, ...pointer);
            gl.uniform1f(uniforms.time, instant * 0.001);
            if (scene === 11) gl.uniform1f(uniforms.identity_strength, identityStrength(instant));
            gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
            if (figure.dataset.renderer !== 'webgl') figure.dataset.renderer = 'webgl';
        }
        function tick(time) {
            raf = 0;
            if (disposed || !visible || suspended()) return;
            draw(time);
            if (!reduced.matches) raf = requestAnimationFrame(tick);
        }
        function finishProgram() {
            compileTimer = 0;
            if (disposed || !figure.isConnected) return;
            if (suspended() || !visible) return;
            if (!gl.getProgramParameter(program, extension.COMPLETION_STATUS_KHR)) {
                if (performance.now() - compileStarted < 8000) compileTimer = setTimeout(finishProgram, 32);
                return;
            }
            if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
                console.warn('Article hero program:', gl.getProgramInfoLog(program));
                return;
            }
            buffer = gl.createBuffer();
            gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
            gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
            gl.useProgram(program);
            const position = gl.getAttribLocation(program, 'a_position');
            gl.enableVertexAttribArray(position);
            gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
            uniforms = Object.fromEntries(['resolution', 'pointer', 'time', 'identity_strength', 'paper', 'ink', 'accent', 'secondary', 'tertiary']
                .map(name => [name, gl.getUniformLocation(program, `u_${name}`)]));
            gl.viewport(0, 0, canvas.width, canvas.height);
            gl.uniform2f(uniforms.resolution, canvas.width, canvas.height);
            ready = true;
            start();
        }
        function prepare() {
            compiling = true;
            gl = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'low-power' });
            if (!gl) return;
            extension = gl.getExtension('KHR_parallel_shader_compile');
            // A browser without nonblocking compilation keeps the authored SVG.
            // Modern Chrome can enhance it without freezing the handoff.
            if (!extension) return;
            const vertex = shader(gl, gl.VERTEX_SHADER, VERTEX);
            // Constant selection lets the compiler remove the other
            // editorial mechanisms instead of compiling one giant branch tree.
            const fragment = shader(gl, gl.FRAGMENT_SHADER,
                FRAGMENT.replace('uniform int u_scene;', `const int u_scene = ${scene};`));
            program = gl.createProgram();
            gl.attachShader(program, vertex); gl.attachShader(program, fragment);
            gl.linkProgram(program);
            gl.deleteShader(vertex); gl.deleteShader(fragment);
            compileStarted = performance.now();
            finishProgram();
        }
        function start() {
            if (disposed || !visible || suspended()) return;
            if (!compiling) { prepare(); return; }
            if (!ready) { if (!compileTimer && program) finishProgram(); return; }
            if (reduced.matches) draw(0);
            else if (!raf) raf = requestAnimationFrame(tick);
        }
        const observer = new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
            if (visible) start(); else { stop(); clearTimeout(compileTimer); compileTimer = 0; }
        });
        observer.observe(figure);
        const resizeObserver = new ResizeObserver(([entry]) => {
            size = { width: entry.contentRect.width, height: entry.contentRect.height };
            if (visible && reduced.matches && !suspended()) start();
        });
        resizeObserver.observe(figure);
        figure.addEventListener('pointermove', event => {
            const rect = figure.getBoundingClientRect();
            pointer[0] = (event.clientX - rect.left) / rect.width;
            pointer[1] = 1 - (event.clientY - rect.top) / rect.height;
        }, { passive: true, signal });
        window.addEventListener('engmanager:themechange', () => {
            colors = palette(); colorsDirty = true;
            if (visible && reduced.matches && !suspended()) start();
        }, { signal });
        window.addEventListener('pageshow', start, { signal });
        window.addEventListener('eng:journeysettled', start, { signal });
        window.addEventListener('eng:journeyexposure', event => {
            if (event.detail?.active) { stop(); clearTimeout(compileTimer); compileTimer = 0; }
            else start();
        }, { signal });
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) { stop(); clearTimeout(compileTimer); compileTimer = 0; }
            else start();
        }, { signal });
        reduced.addEventListener('change', () => { stop(); start(); }, { signal });
        canvas.addEventListener('webglcontextlost', event => {
            event.preventDefault(); contextLost = true; stop(); clearTimeout(compileTimer); compileTimer = 0;
            delete figure.dataset.renderer;
        }, { signal });
        canvas.addEventListener('webglcontextrestored', () => {
            const dispose = instances.get(figure);
            if (dispose) { dispose(); instances.delete(figure); }
            setup(figure);
        }, { signal });
        instances.set(figure, () => {
            disposed = true; stop(); clearTimeout(compileTimer);
            observer.disconnect(); resizeObserver.disconnect(); lifetime.abort();
            if (buffer) gl.deleteBuffer(buffer);
            if (program) gl.deleteProgram(program);
            delete figure.dataset.renderer;
        });
    }
    function unmount() { for (const dispose of instances.values()) dispose(); instances.clear(); }
    function mount(root = document) {
        for (const [figure, dispose] of instances) if (!figure.isConnected) { dispose(); instances.delete(figure); }
        root.querySelectorAll(cssSelector('[data-article-hero]')).forEach(setup);
    }
    mount();
    window.__engNav?.onBeforeSwap?.(unmount);
    window.__engNav?.onSwap?.(mount);
})();
