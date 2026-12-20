window.__ModuleLoader__.load({
  id: '@local/dsh-clannad-theme',
  factory(require) {
    const React = require('react');
    const h = React.createElement;
    const namespace = 'dsh-clannad-routes';
    const source = '@local/dsh-clannad-theme';
    const storageKey = 'dsh.clannad-theme.preferences';
    const changeEvent = 'dsh-clannad-theme:change';
    const asset = (path) => require.asset('plugins/@local/dsh-clannad-theme/assets/' + path);

    function hexRgb(hex) {
      const v = hex.replace('#', '');
      return [parseInt(v.slice(0, 2), 16), parseInt(v.slice(2, 4), 16), parseInt(v.slice(4, 6), 16)];
    }
    function mix(a, b, weight) {
      const A = hexRgb(a);
      const B = hexRgb(b);
      const r = Math.round(A[0] * weight + B[0] * (1 - weight));
      const g = Math.round(A[1] * weight + B[1] * (1 - weight));
      const bl = Math.round(A[2] * weight + B[2] * (1 - weight));
      return '#' + [r, g, bl].map((n) => n.toString(16).padStart(2, '0')).join('');
    }
    function alpha(hex, a) {
      const [r, g, b] = hexRgb(hex);
      return 'rgba(' + r + ', ' + g + ', ' + b + ', ' + a + ')';
    }

    function expandTokens(s, mode) {
      const t = {};
      const put = (name, value) => { t[name] = value; };
      const border = (w) => mix(s.ink, s.base, w);
      const soft = (w) => mix(s.accent, s.surface, w);
      put('--dsw-alias-bg-base', s.base);
      put('--dsw-alias-bg-document-preview', s.base);
      put('--dsw-alias-bg-layer-1', s.surface);
      put('--dsw-alias-bg-layer-2', s.raised);
      put('--dsw-alias-bg-layer-3', s.elevated);
      put('--dsw-alias-bg-overlay', s.overlay);
      put('--dsw-alias-bg-module-platform', s.surface);
      put('--dsw-alias-bg-multi-select', soft(0.10));
      put('--dsw-alias-bg-skeleton', alpha(s.ink, 0.08));
      put('--dsw-specific-sidebar-fill', s.sidebar);
      put('--dsw-specific-sidebar-nav-item-active', soft(0.12));
      put('--dsw-specific-sidebar-nav-item-active-accent', soft(0.20));
      put('--dsw-specific-selector', soft(0.12));
      put('--dsw-specific-tip', mix(s.ink, s.surface, 0.10));
      put('--dsw-specific-input-major', s.raised);
      put('--dsw-specific-login-input', s.surface);
      put('--dsw-specific-bubble', soft(mode === 'light' ? 0.08 : 0.12));
      put('--dsw-specific-bubble-highlight', soft(mode === 'light' ? 0.16 : 0.20));
      put('--dsw-specific-guide-hero', s.elevated);
      put('--dsw-specific-sidebar-right-flash', s.accent);
      put('--dsw-menu-surface-fill', s.overlay);
      put('--dsw-alias-menu-group-header-fill', s.overlay);
      put('--dsw-specific-menu', s.overlay);
      put('--dsw-alias-menu-icon', s.inkSecondary);
      put('--dsw-alias-border-l1', border(0.12));
      put('--dsw-alias-border-l2', border(0.22));
      put('--dsw-alias-border-l3', border(0.32));
      put('--dsw-alias-border-l4', border(0.44));
      put('--dsw-alias-border-l2-darkmode-thin', border(0.16));
      put('--dsw-alias-border-inverted', alpha(s.ink, 0.06));
      put('--dsw-alias-border-inverted2', alpha(s.ink, 0.08));
      put('--dsw-alias-border-selected', s.accent);
      put('--dsw-alias-appearance-selected-border', s.accent);
      put('--dsw-alias-button-ghost-active-border', s.accent);
      put('--dsw-alias-label-primary', s.ink);
      put('--dsw-alias-label-primary-dimmed', s.ink);
      put('--dsw-alias-label-primary-bluish', s.ink);
      put('--dsw-alias-label-secondary', s.inkSecondary);
      put('--dsw-alias-label-tertiary', mix(s.inkTertiary, s.ink, 0.08));
      put('--dsw-alias-label-caption', mix(s.inkTertiary, s.ink, 0.08));
      put('--dsw-alias-label-on-color', '#ffffff');
      put('--dsw-alias-label-primary-foreground', '#ffffff');
      put('--dsw-alias-label-document-preview', s.inkSecondary);
      put('--dsw-alias-brand-primary', s.accent);
      put('--dsw-alias-brand-text', s.accent);
      put('--dsw-alias-link', s.accent);
      put('--dsw-alias-button-primary-fill', s.buttonFill);
      put('--dsw-alias-button-primary-hover', s.buttonFillHover);
      put('--dsw-alias-button-primary-dimmed', mix(s.buttonFill, s.surface, 0.45));
      put('--dsw-alias-button-elevated-fill', s.raised);
      put('--dsw-alias-button-floating-fill', s.overlay);
      put('--dsw-alias-button-floating-hover', s.elevated);
      put('--dsw-alias-button-ghost-active-fill', soft(0.14));
      put('--dsw-alias-button-ghost-active-hover', soft(0.18));
      put('--dsw-alias-interactive-bg-hover', soft(0.06));
      put('--dsw-alias-interactive-bg-active', soft(0.10));
      put('--dsw-alias-interactive-bg-hover-solid', soft(0.08));
      put('--dsw-alias-interactive-bg-hover-accent', soft(0.14));
      put('--dsw-alias-appearance-selected-fill', soft(0.12));
      put('--dsw-alias-card-fill', s.surface);
      put('--dsw-alias-card-fill-hover', soft(0.05));
      put('--dsw-alias-card-tile-fill', mix(s.accent, s.raised, 0.06));
      put('--dsw-alias-markdown-code-block', s.codeBg);
      put('--dsw-alias-markdown-code-block-banner', s.codeBanner);
      put('--dsw-alias-markdown-code-segment-selected', s.surface);
      put('--dsw-alias-markdown-code-segment-unselected', s.codeBanner);
      put('--dsw-alias-markdown-inline-code', s.inlineCode);
      put('--dsw-alias-markdown-placeholder', soft(0.08));
      put('--dsw-alias-markdown-tag', soft(0.08));
      put('--dsw-alias-markdown-citation', soft(0.10));
      put('--dsw-alias-scrollbar-bg-l1', mix(s.ink, s.surface, 0.18));
      put('--dsw-alias-scrollbar-bg-l2', mix(s.ink, s.raised, 0.20));
      put('--dsw-alias-scrollbar-hover-l1', mix(s.ink, s.surface, 0.30));
      put('--dsw-alias-scrollbar-hover-l2', mix(s.ink, s.raised, 0.34));
      put('--dsw-alias-state-business-primary', s.accent);
      put('--dsw-alias-state-business-tertiary', soft(0.16));
      put('--dsw-alias-trajectory-accent', s.accent);
      put('--dsw-alias-turn-trigger-bg', s.codeBg);
      put('--dsw-alias-turn-trigger-bg-hover', soft(0.08));
      return t;
    }

    const routes = [
      {
        id: 'nagisa', no: '01', particle: 'petal', motif: 'circle', themeKey: 'route_nagisa', tagKey: 'tag_nagisa', labelKey: 'nagisa',
        decor: { light: '#d96a92', dark: '#f09bb8' },
        plate: asset('plates/nagisa-32fa1a8e55a5.webp'),
        thumb: asset('thumbs/nagisa-a41741f472c1.webp'),
        backdrop: asset('backdrops/nagisa-3d37fff4b36f.webp'), roman: 'Nagisa Furukawa',
        emblem: 'dango', glyph: '渚',
        light: {
          base: '#f7ece8', surface: '#fcf4f0', raised: '#fffaf7', elevated: '#fffcf9', overlay: '#fff8f4', sidebar: '#f3e6e4',
          ink: '#402733', inkSecondary: '#74515f', inkTertiary: '#79646b', accent: '#a8446b', accentHover: '#92385e',
          buttonFill: '#a8446b', buttonFillHover: '#92385e', codeBg: '#f7eee9', codeBanner: '#f0e3dd', inlineCode: '#f3e4e1',
        },
        dark: {
          base: '#1b1418', surface: '#241b21', raised: '#2d2229', elevated: '#342830', overlay: '#30232a', sidebar: '#20171d',
          ink: '#f6e9ef', inkSecondary: '#d0b4c2', inkTertiary: '#a98b9a', accent: '#f09bb8', accentHover: '#f7b3c8',
          buttonFill: '#a84a73', buttonFillHover: '#b1547c', codeBg: '#211920', codeBanner: '#261c22', inlineCode: '#2e2229',
        },
      },
      {
        id: 'kyou', no: '02', particle: 'rain', motif: 'diagonal', themeKey: 'route_kyou', tagKey: 'tag_kyou', labelKey: 'kyou',
        decor: { light: '#9a6ab8', dark: '#c79be6' },
        plate: asset('plates/kyou-fe67f5c2df49.webp'),
        thumb: asset('thumbs/kyou-42d117703f3a.webp'),
        backdrop: asset('backdrops/kyou-7ad1e031617e.webp'), roman: 'Kyou Fujibayashi',
        emblem: 'violet', glyph: '杏',
        light: {
          base: '#f1ecf7', surface: '#f8f4fc', raised: '#fdfaff', elevated: '#fffcff', overlay: '#f6f0fb', sidebar: '#ece4f4',
          ink: '#322747', inkSecondary: '#5d5078', inkTertiary: '#6d647e', accent: '#7947a4', accentHover: '#683990',
          buttonFill: '#7947a4', buttonFillHover: '#683990', codeBg: '#f4eef9', codeBanner: '#ebe2f3', inlineCode: '#eee5f7',
        },
        dark: {
          base: '#17141f', surface: '#201b2b', raised: '#292236', elevated: '#302740', overlay: '#2c2539', sidebar: '#1b1625',
          ink: '#f1eaf8', inkSecondary: '#c7b4d9', inkTertiary: '#a18db8', accent: '#c79be6', accentHover: '#d7b0f2',
          buttonFill: '#8759ae', buttonFillHover: '#8d5eb4', codeBg: '#1d1826', codeBanner: '#221c2c', inlineCode: '#2a2236',
        },
      },
      {
        id: 'ryou', no: '03', particle: 'orb', motif: 'star', themeKey: 'route_ryou', tagKey: 'tag_ryou', labelKey: 'ryou',
        decor: { light: '#6a8ac8', dark: '#91b6ef' },
        plate: asset('plates/ryou-226d08b3f9d4.webp'),
        thumb: asset('thumbs/ryou-901ec2079f1f.webp'),
        backdrop: asset('backdrops/ryou-1fa7a655e462.webp'), roman: 'Ryou Fujibayashi',
        emblem: 'star', glyph: '椋',
        light: {
          base: '#edf3f9', surface: '#f5faff', raised: '#fcfdff', elevated: '#fdfeff', overlay: '#f2f8ff', sidebar: '#e8f0f8',
          ink: '#1f304f', inkSecondary: '#4f6888', inkTertiary: '#5f6c84', accent: '#3568ae', accentHover: '#2b578f',
          buttonFill: '#3568ae', buttonFillHover: '#2b578f', codeBg: '#eff5fb', codeBanner: '#e6eef6', inlineCode: '#e9f0f8',
        },
        dark: {
          base: '#131923', surface: '#1b2330', raised: '#232d3d', elevated: '#2a3648', overlay: '#253146', sidebar: '#161d2a',
          ink: '#e9f0fb', inkSecondary: '#b5c6e3', inkTertiary: '#8c9fbd', accent: '#91b6ef', accentHover: '#a9c8f6',
          buttonFill: '#3f6ea8', buttonFillHover: '#4573ac', codeBg: '#18202b', codeBanner: '#1c2632', inlineCode: '#232e3e',
        },
      },
      {
        id: 'tomoyo', no: '04', particle: 'snow', motif: 'hex', themeKey: 'route_tomoyo', tagKey: 'tag_tomoyo', labelKey: 'tomoyo',
        decor: { light: '#668fb5', dark: '#8fb8dc' },
        plate: asset('plates/tomoyo-9c8dc6809823.webp'),
        thumb: asset('thumbs/tomoyo-7f0ea5a07487.webp'),
        backdrop: asset('backdrops/tomoyo-55441c855829.webp'), roman: 'Tomoyo Sakagami',
        emblem: 'snow', glyph: '代',
        light: {
          base: '#edf1f5', surface: '#f6f9fc', raised: '#fcfdfe', elevated: '#fdfeff', overlay: '#f3f7fb', sidebar: '#e8edf2',
          ink: '#22313e', inkSecondary: '#526576', inkTertiary: '#5f6b75', accent: '#356792', accentHover: '#2a567c',
          buttonFill: '#356792', buttonFillHover: '#2a567c', codeBg: '#f0f4f8', codeBanner: '#e7edf3', inlineCode: '#eaf0f5',
        },
        dark: {
          base: '#14191e', surface: '#1c2329', raised: '#242d35', elevated: '#2b3640', overlay: '#29343d', sidebar: '#171c22',
          ink: '#ebf0f5', inkSecondary: '#b8c5d1', inkTertiary: '#8f9ead', accent: '#8fb8dc', accentHover: '#a7cbea',
          buttonFill: '#3f739f', buttonFillHover: '#4577a3', codeBg: '#192026', codeBanner: '#1e252b', inlineCode: '#252e36',
        },
      },
      {
        id: 'fuko', no: '05', particle: 'light', motif: 'star5', themeKey: 'route_fuko', tagKey: 'tag_fuko', labelKey: 'fuko',
        decor: { light: '#4a9a6a', dark: '#85c79d' },
        plate: asset('plates/fuko-993fb4623148.webp'),
        thumb: asset('thumbs/fuko-6a442142f2d4.webp'),
        backdrop: asset('backdrops/fuko-1bc00377a74f.webp'), roman: 'Fuko Ibuki',
        emblem: 'starfish', glyph: '風',
        light: {
          base: '#edf4ee', surface: '#f5fbf6', raised: '#fbfefb', elevated: '#fcfffd', overlay: '#f2f9f4', sidebar: '#e7f1ea',
          ink: '#1f362a', inkSecondary: '#476b56', inkTertiary: '#5d6f65', accent: '#2c7a50', accentHover: '#236442',
          buttonFill: '#2c7a50', buttonFillHover: '#236442', codeBg: '#eff6f0', codeBanner: '#e6f0e8', inlineCode: '#e9f3eb',
        },
        dark: {
          base: '#121a16', surface: '#19241e', raised: '#202f27', elevated: '#283a30', overlay: '#25352c', sidebar: '#151d18',
          ink: '#e8f4eb', inkSecondary: '#afc9b8', inkTertiary: '#88a292', accent: '#85c79d', accentHover: '#9dd8b2',
          buttonFill: '#337a54', buttonFillHover: '#3b815b', codeBg: '#16201a', codeBanner: '#1a261f', inlineCode: '#213027',
        },
      },
      {
        id: 'sakura', no: '06', particle: 'petal', motif: 'petal', themeKey: 'route_sakura', tagKey: 'tag_sakura', labelKey: 'sakura',
        decor: { light: '#d96a92', dark: '#f09ab4' },
        plate: asset('plates/sakura-f0e4c5a58af4.webp'),
        thumb: asset('thumbs/sakura-5d8a92dfbef8.webp'),
        backdrop: asset('backdrops/sakura-e300a08009b6.webp'), roman: 'Sakura Slope',
        emblem: 'sakura', glyph: '桜',
        light: {
          base: '#f7ecee', surface: '#fcf5f6', raised: '#fffafb', elevated: '#fffcfd', overlay: '#fbf2f4', sidebar: '#f4e5e8',
          ink: '#442633', inkSecondary: '#7a4f60', inkTertiary: '#7b636d', accent: '#ad4168', accentHover: '#96365a',
          buttonFill: '#ad4168', buttonFillHover: '#96365a', codeBg: '#f8eff1', codeBanner: '#f0e3e6', inlineCode: '#f3e6e9',
        },
        dark: {
          base: '#1c1318', surface: '#261a20', raised: '#30212a', elevated: '#382732', overlay: '#36232e', sidebar: '#20161b',
          ink: '#f7e9ef', inkSecondary: '#d4b3c1', inkTertiary: '#ab8a99', accent: '#f09ab4', accentHover: '#f7b1c5',
          buttonFill: '#ac496f', buttonFillHover: '#b5567b', codeBg: '#21171c', codeBanner: '#271b21', inlineCode: '#30212a',
        },
      },
    ];

    for (const route of routes) {
      const light = expandTokens(route.light, 'light');
      const dark = expandTokens(route.dark, 'dark');
      route.tokens = { light, dark };
      route.overrides = Object.fromEntries(Object.keys(light).map((token) => [token, { light: light[token], dark: dark[token] }]));
    }

    const labels = {
      zh: {
        group: 'Clannad · 角色主题',
        hint: '选一条路线。正文保持干净纸面；角色书边与画框常驻在两侧留白中。',
        current: '当前路线', catalog: '路线目录', native: '还原 DSH 原生主题',
        nativeName: 'DSH 原生主题', nativeTag: '干净、中性的默认外观', nativeHint: '选择任意路线即可换上角色纸面。',
        art: '壁纸与插画', motion: '粒子动效', rotation: '随机轮播',
        enabled: '已开启', disabled: '已关闭', minutes30: '30 分钟', hour1: '1 小时', nextSwitch: '下次切换', routeLabel: '路线', switchRoute: '切换到下一条路线：',
        nagisa: '古河渚', kyou: '藤林杏', ryou: '藤林椋', tomoyo: '坂上智代', fuko: '伊吹风子', sakura: '樱花坡道',
        route_nagisa: '暖阳与团子', route_kyou: '紫藤与斜雨', route_ryou: '晴空与星语',
        route_tomoyo: '雪与冰晶', route_fuko: '海星与光玉', route_sakura: '樱坡与风',
        tag_nagisa: '慢一点也很温暖', tag_kyou: '雨后紫藤正亮', tag_ryou: '把心愿交给晴空',
        tag_tomoyo: '雪落无声步履坚定', tag_fuko: '小小星辰也会发光', tag_sakura: '风过坡道春意停留',
      },
      en: {
        group: 'Clannad · character routes',
        hint: 'Pick a route. Reading surfaces stay clean; the character spine and art plate live in the side margins.',
        current: 'Current route', catalog: 'Routes', native: 'Restore DSH theme',
        nativeName: 'DSH native', nativeTag: 'Clean, neutral default', nativeHint: 'Choose any route to bring back the paper palette.',
        art: 'Wallpaper & illustration', motion: 'Soft particles', rotation: 'Random rotation',
        enabled: 'On', disabled: 'Off', minutes30: '30 min', hour1: '1 hour', nextSwitch: 'Next switch', routeLabel: 'Route', switchRoute: 'Switch to next route: ',
        nagisa: 'Nagisa', kyou: 'Kyou', ryou: 'Ryou', tomoyo: 'Tomoyo', fuko: 'Fuko', sakura: 'Sakura slope',
        route_nagisa: 'Warm sun & dango', route_kyou: 'Violet & rain', route_ryou: 'Clear-sky notes',
        route_tomoyo: 'Snow & ice crystal', route_fuko: 'Starfish & glimmer', route_sakura: 'Sakura slope',
        tag_nagisa: 'Slow days, warm light.', tag_kyou: 'After rain, violet blooms.', tag_ryou: 'A quiet wish under clear sky.',
        tag_tomoyo: 'Snow falls softly; steps stay sure.', tag_fuko: 'Even a small star can shine.', tag_sakura: 'Spring lingers where the wind turns.',
      },
    };

    const gardens = {
      nagisa: { leaf: '#8fb689', leaf2: '#b8d4a8', bloom: '#ef9fb8', bloom2: '#fff1e9', center: '#f2d070', lights: ['#f2b1c4', '#fff1e5', '#b5d6a6'], scraps: ['团子', '暖阳', '一家人'] },
      kyou: { leaf: '#8d97bb', leaf2: '#afbaDD', bloom: '#a47dc6', bloom2: '#dac5ee', center: '#f0d18a', lights: ['#b18fd3', '#efc58c'], scraps: ['紫藤', '雨后', '春雷'] },
      ryou: { leaf: '#89b0c7', leaf2: '#b5d2e5', bloom: '#83b5e8', bloom2: '#d9eafa', center: '#f3d47c', lights: ['#9bc5ee', '#f5dd91'], scraps: ['星语', '占卜', '晴空'] },
      tomoyo: { leaf: '#93adbf', leaf2: '#b9cfdf', bloom: '#e8f2fb', bloom2: '#c2daf0', center: '#eed48a', lights: ['#f6faff', '#aed0ed'], scraps: ['听雪', '冬晨', '直行'] },
      fuko: { leaf: '#86b596', leaf2: '#b1d2b4', bloom: '#f2dfaa', bloom2: '#c4e1c0', center: '#f0b97e', lights: ['#f1e0b5', '#b4dbc5', '#f4c58e'], scraps: ['海星', '愿望', '光玉'] },
      sakura: { leaf: '#9bbe97', leaf2: '#c0d8b4', bloom: '#f0a2ba', bloom2: '#f9dbe4', center: '#f2d075', lights: ['#f1b0c3', '#f7de9d'], scraps: ['樱花', '坡道', '春风'] },
    };
    const artWords = {
      nagisa: { vertical: { glyph: '暖', caption: 'WARM SUN' }, card: { text: '团子', caption: 'DANGO' }, stamp: { text: '暖阳', caption: 'SUNLIGHT' } },
      kyou: { vertical: { glyph: '紫', caption: 'VIOLET RAIN' }, card: { text: '紫藤', caption: 'WISTERIA' }, stamp: { text: '雨后', caption: 'AFTER RAIN' } },
      ryou: { vertical: { glyph: '星', caption: 'STAR NOTES' }, card: { text: '星语', caption: 'WISHES' }, stamp: { text: '晴空', caption: 'CLEAR SKY' } },
      tomoyo: { vertical: { glyph: '雪', caption: 'WINTER STILL' }, card: { text: '听雪', caption: 'SNOWFALL' }, stamp: { text: '冬晨', caption: 'WINTER' } },
      fuko: { vertical: { glyph: '愿', caption: 'A WISH' }, card: { text: '海星', caption: 'STARFISH' }, stamp: { text: '光玉', caption: 'LIGHT' } },
      sakura: { vertical: { glyph: '樱', caption: 'SAKURA' }, card: { text: '坡道', caption: 'THE SLOPE' }, stamp: { text: '春风', caption: 'SPRING' } },
    };

    const fontDisplay = asset('fonts/shiori-title-600.woff2');
    const fontScrap = asset('fonts/shiori-brush-scraps.woff2');
    const paperGrain = asset('textures/paper-grain.png');
    const themeCss = `
      @font-face { font-family:"DCT Shiori Display"; src:url("${fontDisplay}") format("woff2"); font-style:normal; font-weight:600; font-display:swap; }
      @font-face { font-family:"DCT Shiori Brush"; src:url("${fontScrap}") format("woff2"); font-style:normal; font-weight:400; font-display:swap; }
      .dct-root { --dct-font-display: "DCT Shiori Display", "Noto Serif SC", "Source Han Serif SC", "Songti SC", "STSong", "SimSun", serif; display:flex; flex-direction:column; gap:10px; }
      .dct-hint { margin:0; color:var(--dsw-alias-label-secondary); line-height:1.5; font-size:.9em; }
      .dct-shelf { display:grid; grid-template-columns:minmax(200px, 232px) minmax(0, 1fr); gap:10px; align-items:stretch; }
      .dct-current { position:relative; overflow:hidden; min-height:188px; padding:12px 100px 12px 14px; border:1px solid color-mix(in srgb, var(--dsw-alias-brand-primary) 28%, var(--dsw-alias-border-l2)); border-radius:4px 12px 12px 4px; background:linear-gradient(180deg, var(--dsw-alias-bg-layer-2) 0%, color-mix(in srgb, var(--dsw-alias-bg-layer-1) 94%, var(--dsw-alias-brand-primary)) 100%); color:var(--dsw-alias-label-primary); box-shadow:inset 0 1px 0 rgba(255,255,255,.45); }
      .dct-current::before { content:""; position:absolute; left:0; top:0; bottom:0; width:3px; background:var(--dsw-alias-brand-primary); }
      .dct-current.is-native { padding-right:14px; background:var(--dsw-alias-bg-layer-1); }
      .dct-current-art { position:absolute; right:10px; top:12px; width:82px; height:110px; object-fit:contain; opacity:.96; }
      .dct-current-body { display:flex; flex-direction:column; gap:5px; }
      .dct-kicker { color:var(--dsw-alias-brand-primary); font-size:.68em; font-weight:700; letter-spacing:.12em; text-transform:uppercase; }
      .dct-current-name { margin:0; font-family:var(--dct-font-display); font-size:1.6em; font-weight:600; line-height:1.25; color:var(--dsw-alias-label-primary); }
      .dct-current-title { font-family:var(--dct-font-display); font-size:.92em; color:var(--dsw-alias-label-secondary); line-height:1.4; }
      .dct-current-motif { width:96px; color:var(--dct-route); opacity:.9; margin:2px 0; }
      .dct-current-emblem { display:block; width:38px; height:38px; color:var(--dct-route); margin:1px 0; }
      .dct-index-head { display:flex; align-items:center; gap:8px; margin:0 0 1px; }
      .dct-index-wordmark { font-family:var(--dct-font-display); font-size:11px; font-weight:600; letter-spacing:.15em; color:var(--dsw-alias-brand-primary); }
      .dct-index-sub { font-family:var(--dct-font-display); font-size:10px; letter-spacing:.08em; color:var(--dsw-alias-label-tertiary); }
      .dct-index-head::after { content:""; flex:1; height:1px; background:linear-gradient(90deg, var(--dsw-alias-border-l2), transparent); }
      .dct-index-stamps { display:flex; align-items:center; gap:5px; margin:-2px 0 1px; }
      .dct-index-stamp { display:block; width:19px; height:19px; flex:none; color:var(--dsw-alias-label-tertiary); opacity:.46; }
      .dct-index-stamp.is-on { color:var(--dsw-alias-brand-primary); opacity:1; }
      .dct-header-seal { position:relative; display:inline-flex; align-items:center; justify-content:center; flex:none; width:30px; height:30px; margin-right:5px; padding:0; border:1px solid color-mix(in srgb, var(--dct-route) 42%, var(--dsw-alias-border-l2)); border-radius:50%; background:radial-gradient(circle at 35% 30%, color-mix(in srgb, var(--dsw-alias-bg-layer-2) 96%, var(--dct-route)), var(--dsw-alias-bg-layer-1)); color:var(--dct-route); cursor:pointer; box-shadow:inset 0 0 0 2px color-mix(in srgb, var(--dct-route) 9%, transparent); }
      .dct-header-seal::after { content:""; position:absolute; right:-4px; top:-4px; width:10px; height:10px; border-radius:50% 0 50% 50%; background:color-mix(in srgb, var(--dct-route) 48%, transparent); transform:rotate(25deg); pointer-events:none; }
      .dct-header-seal:hover { border-color:var(--dct-route); background:var(--dsw-alias-card-fill-hover); }
      .dct-header-seal:focus-visible { outline:2px solid var(--dsw-alias-state-business-primary); outline-offset:2px; }
      .dct-header-seal svg { display:block; width:19px; height:19px; }
      .dct-hero-mark { display:inline-flex; align-items:center; justify-content:center; flex:none; border:1px solid color-mix(in srgb, var(--dct-route) 40%, var(--dsw-alias-border-l2)); border-radius:28%; background:radial-gradient(circle at 35% 28%, var(--dsw-alias-bg-layer-2), color-mix(in srgb, var(--dsw-alias-bg-layer-1) 90%, var(--dct-route))); color:var(--dct-route); box-shadow:0 5px 12px -10px rgba(30,20,35,.5); }
      .dct-hero-mark svg { display:block; width:72%; height:72%; }
      .dct-composer-tag { display:flex; align-items:center; justify-content:center; gap:6px; max-width:100%; margin:0 auto; padding:1px 8px 0; color:var(--dsw-alias-label-tertiary); font-family:var(--dct-font-display); font-size:9px; letter-spacing:.08em; line-height:1.4; white-space:nowrap; opacity:.82; pointer-events:none; }
      .dct-composer-tag-icon { display:block; flex:none; width:17px; height:17px; color:var(--dsw-alias-brand-primary); }
      .dct-composer-tag-rule { display:block; width:14px; height:7px; flex:none; border-radius:100% 0 100% 0; background:color-mix(in srgb, var(--dsw-alias-brand-primary) 44%, transparent); transform:rotate(-18deg); }
      .dct-composer-tag-rule.is-reverse { transform:rotate(198deg); }
      .dct-shell-decor { position:fixed; inset:0; z-index:0; overflow:hidden; pointer-events:none; }
      .dct-shell-decor * { pointer-events:none; }
      .dct-grain-layer { position:absolute; inset:0; z-index:0; pointer-events:none; background-image:url("${paperGrain}"); background-repeat:repeat; background-size:168px 168px; opacity:.9; }
      .dct-shell-edge { position:absolute; top:0; bottom:0; width:5px; opacity:.72; background:linear-gradient(180deg, color-mix(in srgb, var(--dct-route) 34%, var(--dsw-alias-bg-layer-2)) 0%, color-mix(in srgb, var(--dct-route) 15%, var(--dsw-alias-bg-layer-2)) 48%, color-mix(in srgb, var(--dct-route) 28%, var(--dsw-alias-bg-layer-2)) 100%), repeating-linear-gradient(180deg, transparent 0 33px, color-mix(in srgb, var(--dsw-alias-bg-base) 62%, transparent) 33px 34px); background-size:auto, 100% 100%; }
      .dct-shell-edge.is-left { left:0; border-right:1px solid color-mix(in srgb, var(--dct-route) 25%, transparent); }
      .dct-shell-edge.is-right { right:0; border-left:1px solid color-mix(in srgb, var(--dct-route) 25%, transparent); }
      .dct-shell-stamp { position:absolute; right:16px; bottom:12px; display:flex; align-items:center; gap:6px; padding:4px 9px 4px 7px; border:1px solid color-mix(in srgb, var(--dct-route) 36%, var(--dsw-alias-border-l2)); border-left:3px solid var(--dct-route); border-radius:2px 9px 9px 2px; background:color-mix(in srgb, var(--dsw-alias-bg-layer-2) 93%, transparent); box-shadow:0 5px 12px -10px rgba(30,20,35,.45); transform:rotate(-1.2deg); }
      .dct-shell-stamp .dct-emblem { width:24px; height:24px; margin:0; color:var(--dct-route); }
      .dct-shell-stamp-text { display:flex; flex-direction:column; gap:1px; }
      .dct-shell-stamp-word { font-family:var(--dct-font-display); font-size:8.5px; font-weight:600; letter-spacing:.16em; line-height:1; color:var(--dsw-alias-label-primary); }
      .dct-shell-stamp-route { font-family:var(--dct-font-display); font-size:6.8px; letter-spacing:.16em; line-height:1.1; color:var(--dsw-alias-label-tertiary); }
      .dct-shell-orb { position:absolute; border-radius:50%; background:radial-gradient(circle, color-mix(in srgb, var(--dct-route) 38%, transparent) 0%, transparent 70%); animation:dct-float 19s ease-in-out infinite alternate; }
      @media (max-width: 900px) { .dct-shell-stamp { display:none; } }
      @media (prefers-reduced-motion: reduce) { .dct-shell-orb { animation:none; } }
      .dct-current-motif svg { display:block; width:100%; height:auto; }
      .dct-current-tag { margin:0; font-size:.78em; line-height:1.45; color:var(--dsw-alias-label-tertiary); }
      .dct-routes { display:grid; grid-template-columns:repeat(2, minmax(0, 1fr)); gap:8px; align-content:start; }
      .dct-route { position:relative; display:flex; align-items:center; gap:7px; min-height:58px; padding:5px 8px 5px 10px; overflow:hidden; border:1px solid var(--dsw-alias-border-l1); border-radius:4px; background:linear-gradient(180deg, var(--dsw-alias-bg-layer-2) 0%, var(--dsw-alias-bg-layer-1) 100%); color:var(--dsw-alias-label-primary); font:inherit; text-align:left; cursor:pointer; transition:background-color .16s ease, border-color .16s ease, transform .16s ease; }
      .dct-route:hover { border-color:var(--dsw-alias-border-l3); background:var(--dsw-alias-card-fill-hover); transform:translateY(-1px); }
      .dct-route:active { transform:translateY(0); }
      .dct-route:focus-visible, .dct-toggle:focus-visible, .dct-pill:focus-visible, .dct-native:focus-visible { outline:2px solid var(--dsw-alias-state-business-primary); outline-offset:2px; }
      .dct-route.is-selected { border-color:var(--dsw-alias-brand-primary); background:color-mix(in srgb, var(--dsw-alias-brand-primary) 8%, var(--dsw-alias-bg-layer-2)); }
      .dct-route.is-selected::before { content:""; position:absolute; left:0; top:0; bottom:0; width:3px; background:var(--dsw-alias-brand-primary); }
      .dct-route-img { flex:none; width:28px; height:38px; object-fit:contain; }
      .dct-route-text { min-width:0; display:flex; flex-direction:column; gap:2px; }
      .dct-route-name { font-family:var(--dct-font-display); font-weight:600; font-size:.88em; line-height:1.2; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
      .dct-route-theme { color:var(--dsw-alias-label-secondary); font-size:.7em; line-height:1.25; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
      .dct-route-bar { display:block; width:22px; height:2px; border-radius:99px; margin-top:2px; background:var(--dct-route); }
      .dct-controls { display:flex; flex-direction:column; gap:8px; }
      .dct-row { display:grid; grid-template-columns:repeat(2, minmax(0, 1fr)); gap:8px; }
      .dct-toggle, .dct-rotate-box { display:flex; align-items:center; justify-content:space-between; gap:10px; width:100%; min-height:38px; padding:7px 10px; border:1px solid var(--dsw-alias-border-l1); border-radius:10px; background:var(--dsw-alias-bg-layer-1); color:var(--dsw-alias-label-primary); font:inherit; }
      .dct-toggle { cursor:pointer; text-align:left; }
      .dct-toggle:hover { background:var(--dsw-alias-card-fill-hover); }
      .dct-state { flex:none; color:var(--dsw-alias-label-secondary); font-size:.84em; }
      .dct-toggle.is-on .dct-state, .dct-rotate-box.is-on .dct-state { color:var(--dsw-alias-brand-primary); }
      .dct-rotate-box { flex-wrap:wrap; }
      .dct-rotate-toggle { display:flex; align-items:center; justify-content:space-between; gap:10px; flex:1 1 auto; min-height:24px; padding:0; border:0; border-radius:6px; background:transparent; color:var(--dsw-alias-label-primary); font:inherit; cursor:pointer; text-align:left; }
      .dct-pills { display:flex; align-items:center; gap:6px; flex-wrap:wrap; }
      .dct-pill { padding:5px 10px; border:1px solid var(--dsw-alias-border-l1); border-radius:4px; background:var(--dsw-alias-bg-layer-2); color:var(--dsw-alias-label-secondary); font-size:.8em; line-height:1.2; cursor:pointer; }
      .dct-pill:hover { border-color:var(--dsw-alias-border-l3); }
      .dct-pill.is-active { border-color:var(--dsw-alias-brand-primary); background:color-mix(in srgb, var(--dsw-alias-brand-primary) 13%, var(--dsw-alias-bg-layer-2)); color:var(--dsw-alias-brand-primary); }
      .dct-next { width:100%; color:var(--dsw-alias-label-secondary); font-size:.76em; line-height:1.3; }
      .dct-native { align-self:flex-start; margin-top:2px; padding:5px 2px; border:0; border-radius:6px; background:transparent; color:var(--dsw-alias-label-secondary); font:inherit; font-size:.86em; cursor:pointer; text-decoration:underline; text-underline-offset:3px; }
      .dct-native:hover { color:var(--dsw-alias-brand-primary); }
      .dct-route-chip { display:inline-flex; align-items:center; gap:6px; padding:3px 9px 3px 8px; border:1px solid var(--dsw-alias-border-l2); border-left:2px solid var(--dsw-alias-brand-primary); border-radius:2px 7px 7px 2px; background:var(--dsw-alias-bg-layer-1); color:var(--dsw-alias-label-secondary); font-family:var(--dct-font-display); font-size:.78em; line-height:1.4; white-space:nowrap; }
      .dct-route-chip .dct-chip-emblem { display:block; width:17px; height:17px; color:var(--dct-route); flex:none; }
      .dct-folio { position:absolute; inset:0; z-index:0; overflow:hidden; pointer-events:none; }
      .dct-page-rules { position:absolute; top:0; bottom:0; z-index:0; left:calc(50% - var(--dsh-chat-end-inset, 0px) / 2 - var(--dsh-chat-content-width, 760px) / 2); width:var(--dsh-chat-content-width, 760px); pointer-events:none; background-image:repeating-linear-gradient(180deg, transparent 0 31px, color-mix(in srgb, var(--dsw-alias-label-primary) 10%, transparent) 31px 32px); background-position:0 9px; border-left:1px solid color-mix(in srgb, var(--dsw-alias-brand-primary) 13%, transparent); border-right:1px solid color-mix(in srgb, var(--dsw-alias-brand-primary) 10%, transparent); -webkit-mask-image:linear-gradient(180deg, transparent 0%, #000 4%, #000 93%, transparent 100%); mask-image:linear-gradient(180deg, transparent 0%, #000 4%, #000 93%, transparent 100%); }
      .dct-page-logo { position:absolute; top:28px; right:calc(50% + var(--dsh-chat-end-inset, 0px) / 2 - var(--dsh-chat-content-width, 760px) / 2 + 26px); z-index:0; width:clamp(120px, 15vw, 188px); pointer-events:none; color:var(--dsw-alias-label-primary); opacity:.052; }
      .dct-clannad-logo { display:block; width:100%; height:auto; }
      .dct-folio[data-hero="1"] .dct-page-logo { top:44px; width:clamp(150px, 18vw, 226px); opacity:.078; }
      .dct-folio .dct-rail { position:absolute; top:0; bottom:0; overflow:hidden; visibility:visible; }
      .dct-folio[data-compact="1"] .dct-rail { visibility:hidden; opacity:0; }
      .dct-folio .dct-rail-left { left:44px; right:calc(50% + var(--dsh-chat-end-inset, 0px) / 2 + var(--dsh-chat-content-width, 760px) / 2 + 26px); top:0; bottom:0; transform:none; display:flex; align-items:center; justify-content:center; overflow:visible; }
      .dct-folio .dct-rail-right { right:12px; left:calc(50% - var(--dsh-chat-end-inset, 0px) / 2 + var(--dsh-chat-content-width, 760px) / 2 + 26px); display:flex; align-items:center; justify-content:center; }
      .dct-rail-right::before { content:""; position:absolute; inset:0; z-index:1; background:linear-gradient(90deg, color-mix(in srgb, var(--dsw-alias-bg-base) 78%, transparent) 0%, transparent 24%), linear-gradient(180deg, color-mix(in srgb, var(--dsw-alias-bg-base) 46%, transparent) 0%, color-mix(in srgb, var(--dsw-alias-bg-base) 10%, transparent) 24%, color-mix(in srgb, var(--dsw-alias-bg-base) 10%, transparent) 76%, color-mix(in srgb, var(--dsw-alias-bg-base) 52%, transparent) 100%); }
      .dct-rail-bg { position:absolute; inset:0; z-index:0; width:100%; height:100%; object-fit:cover; object-position:center; opacity:var(--dct-bg-opacity, .46); -webkit-mask-image:radial-gradient(ellipse 92% 82% at 55% 50%, #000 32%, transparent 86%); mask-image:radial-gradient(ellipse 92% 82% at 55% 50%, #000 32%, transparent 86%); -webkit-mask-repeat:no-repeat; mask-repeat:no-repeat; }
      .dct-rail-left .dct-rail-bg { opacity:calc(var(--dct-bg-opacity, .46) * .46); }
      .dct-rail-no { position:absolute; right:10px; bottom:20px; z-index:0; font-family:var(--dct-font-display); font-size:clamp(42px, 4.4vw, 68px); font-weight:600; line-height:1; letter-spacing:-.04em; color:var(--dsw-alias-brand-primary); opacity:.085; }
      .dct-rail-glyph { position:absolute; left:50%; top:5%; z-index:0; transform:translateX(-50%) rotate(-1.5deg); writing-mode:vertical-rl; text-orientation:upright; white-space:nowrap; font-family:"DCT Shiori Brush","DCT Shiori Display","Noto Serif SC",serif; font-size:clamp(20px, 1.8vw, 25px); font-weight:400; line-height:1.15; letter-spacing:.06em; color:var(--dsw-alias-brand-primary); opacity:.2; -webkit-mask-image:linear-gradient(180deg, transparent 0%, #000 9%, #000 72%, transparent 100%); mask-image:linear-gradient(180deg, transparent 0%, #000 9%, #000 72%, transparent 100%); pointer-events:none; text-shadow:0 0 18px color-mix(in srgb, var(--dsw-alias-bg-base) 72%, transparent); }
      .dct-garden { position:absolute; left:0; width:100%; z-index:1; pointer-events:none; }
      .dct-garden-top { top:0; height:min(24vh, 178px); }
      .dct-garden-bottom { bottom:0; height:min(21vh, 150px); }
      .dct-rail-right .dct-garden-bottom { width:82%; }
      .dct-garden-svg { display:block; width:100%; height:100%; overflow:visible; }
      .dct-sway { transform-box:fill-box; transform-origin:50% 100%; animation:dct-sway 7.5s ease-in-out infinite alternate; }
      .dct-light { transform-box:fill-box; transform-origin:center; animation:dct-twinkle 4.1s ease-in-out infinite alternate; }
      .dct-paper-scrap { position:absolute; z-index:2; display:flex; align-items:center; justify-content:center; padding:4px 7px 3px; max-width:76px; color:var(--dsw-alias-label-primary); font-family:"DCT Shiori Brush","DCT Shiori Display","Noto Serif SC",serif; font-size:16px; line-height:1.05; letter-spacing:.02em; white-space:nowrap; background:linear-gradient(135deg, var(--dsw-alias-bg-layer-2) 0%, color-mix(in srgb, var(--dsw-alias-bg-layer-2) 82%, var(--dct-route)) 100%); border:1px solid color-mix(in srgb, var(--dct-route) 26%, var(--dsw-alias-border-l2)); box-shadow:0 3px 6px -5px rgba(30,20,35,.42); clip-path:polygon(0 7%, 94% 0, 100% 16%, 97% 82%, 100% 100%, 5% 96%, 0 82%, 2% 20%); transform:rotate(var(--dct-rot, -4deg)); transform-origin:50% -4px; animation:dct-scrap-sway 6.8s ease-in-out infinite alternate; }
      .dct-paper-scrap::before { content:""; position:absolute; top:-4px; left:50%; width:22px; height:7px; transform:translateX(-50%) rotate(2deg); background:color-mix(in srgb, var(--dct-route) 32%, var(--dsw-alias-bg-layer-2)); opacity:.8; }
      .dct-scrap-left-top { display:block; left:2px; top:13%; padding:11px 5px 7px; writing-mode:vertical-rl; text-orientation:upright; font-size:15px; line-height:1.1; letter-spacing:.05em; --dct-rot:-4deg; clip-path:polygon(0 3%, 92% 0, 100% 7%, 97% 94%, 4% 100%, 0 91%, 3% 48%); }
      .dct-scrap-left-top::before { width:15px; height:8px; top:-4px; transform:translateX(-50%) rotate(-4deg); }
      .dct-scrap-right-top { right:2px; top:18%; padding:5px 9px 4px; font-size:17px; --dct-rot:5deg; background:linear-gradient(120deg, color-mix(in srgb, var(--dsw-alias-bg-layer-2) 82%, var(--dct-route)), var(--dsw-alias-bg-layer-2)); clip-path:polygon(3% 6%, 97% 0, 100% 51%, 95% 96%, 4% 100%, 0 63%); }
      .dct-scrap-right-top::before { width:17px; height:6px; transform:translateX(-50%) rotate(3deg); }
      .dct-scrap-right-bottom { right:6px; bottom:16%; padding:4px 7px 3px; font-size:13px; --dct-rot:-3deg; background:color-mix(in srgb, var(--dsw-alias-bg-layer-2) 90%, var(--dct-route)); }
      .dct-scrap-right-bottom::before { width:15px; height:6px; }
      .dct-art-vertical, .dct-art-card, .dct-art-stamp { position:absolute; z-index:2; box-sizing:border-box; color:var(--dsw-alias-label-primary); border:1px solid color-mix(in srgb, var(--dct-route) 28%, var(--dsw-alias-border-l2)); box-shadow:0 3px 7px -5px rgba(30,20,35,.42); filter:drop-shadow(0 2px 2px rgba(40,25,35,.16)) drop-shadow(0 6px 7px rgba(40,25,35,.06)); animation:dct-scrap-sway 7.6s ease-in-out infinite alternate; }
      .dct-art-vertical { left:1px; top:12%; width:44px; height:96px; padding:0; transform:rotate(-4deg); transform-origin:50% -4px; clip-path:polygon(2% 3%,92% 0,100% 8%,97% 92%,90% 100%,5% 97%,0 86%,3% 46%); background:linear-gradient(155deg, color-mix(in srgb,var(--dsw-alias-bg-layer-2) 94%,var(--dct-route)) 0%, var(--dsw-alias-bg-layer-2) 55%, color-mix(in srgb,var(--dsw-alias-bg-layer-1) 88%,var(--dct-route)) 100%); }
      .dct-art-vertical::before { content:""; position:absolute; top:-4px; left:50%; z-index:3; width:18px; height:8px; transform:translateX(-50%) rotate(-3deg); background:color-mix(in srgb,var(--dct-route) 30%,var(--dsw-alias-bg-layer-2)); opacity:.85; }
      .dct-art-vertical-glyph { position:absolute; left:4px; top:12px; font-family:"DCT Shiori Brush","DCT Shiori Display",serif; font-size:31px; font-weight:400; line-height:.92; color:var(--dsw-alias-label-primary); text-shadow:2px 1px 0 color-mix(in srgb,var(--dct-route) 27%,transparent); }
      .dct-art-vertical-caption { position:absolute; right:2px; top:11px; writing-mode:vertical-rl; text-orientation:mixed; max-height:82px; overflow:hidden; font-family:var(--dct-font-display); font-size:5.8px; font-weight:600; letter-spacing:.16em; line-height:1.15; text-transform:uppercase; color:var(--dsw-alias-label-secondary); white-space:nowrap; }
      .dct-art-vertical-seal { position:absolute; left:4px; bottom:5px; display:flex; align-items:center; justify-content:center; width:15px; height:15px; border:1px solid color-mix(in srgb,var(--dct-route) 60%,var(--dsw-alias-border-l2)); border-radius:50%; color:var(--dct-route); font-family:"DCT Shiori Brush",serif; font-size:10px; line-height:1; opacity:.85; }
      .dct-art-card { right:-1px; top:17%; width:82px; height:53px; padding:5px 6px 4px 8px; overflow:hidden; transform:rotate(4deg); transform-origin:50% -4px; clip-path:polygon(1% 6%,96% 0,100% 14%,97% 93%,91% 100%,3% 96%,0 81%,2% 44%); background:linear-gradient(140deg, var(--dsw-alias-bg-layer-2) 0%, color-mix(in srgb,var(--dsw-alias-bg-layer-2) 86%,var(--dct-route)) 100%); }
      .dct-art-card::before { content:""; position:absolute; top:-3px; left:16px; width:24px; height:7px; transform:rotate(-3deg); background:color-mix(in srgb,var(--dct-route) 30%,var(--dsw-alias-bg-layer-2)); opacity:.82; }
      .dct-art-card::after { content:""; position:absolute; right:-1px; bottom:-1px; z-index:2; width:13px; height:13px; background:linear-gradient(135deg, transparent 48%, color-mix(in srgb,var(--dsw-alias-bg-layer-1) 78%,var(--dct-route)) 50%); opacity:.9; }
      .dct-art-card-number { position:absolute; right:3px; bottom:-4px; z-index:0; font-family:var(--dct-font-display); font-size:27px; font-weight:600; line-height:1; letter-spacing:-.04em; color:var(--dct-route); opacity:.15; }
      .dct-art-card-text { position:relative; z-index:1; display:block; font-family:"DCT Shiori Brush","DCT Shiori Display",serif; font-size:25px; line-height:1; letter-spacing:-.02em; color:var(--dsw-alias-label-primary); background:linear-gradient(160deg, var(--dsw-alias-label-primary) 18%, color-mix(in srgb,var(--dsw-alias-label-primary) 62%,var(--dct-route)) 100%); -webkit-background-clip:text; background-clip:text; -webkit-text-fill-color:transparent; filter:drop-shadow(1px 1px 0 color-mix(in srgb,var(--dct-route) 30%,transparent)); }
      .dct-art-card-caption { position:relative; z-index:1; display:block; margin-top:1px; font-family:var(--dct-font-display); font-size:6.3px; font-weight:600; letter-spacing:.17em; line-height:1.2; text-transform:uppercase; color:var(--dsw-alias-label-secondary); white-space:nowrap; }
      .dct-art-card-rule { position:relative; z-index:1; display:block; width:24px; height:1px; margin-top:3px; background:linear-gradient(90deg,var(--dct-route),transparent); opacity:.55; }
      .dct-art-stamp { right:5px; bottom:15%; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:1px; width:46px; height:46px; border-radius:50%; transform:rotate(-6deg); transform-origin:50% -4px; background:radial-gradient(circle at 35% 30%, var(--dsw-alias-bg-layer-2), color-mix(in srgb,var(--dsw-alias-bg-layer-1) 88%,var(--dct-route))); }
      .dct-art-stamp::before { content:""; position:absolute; inset:3px; border:1px dashed color-mix(in srgb,var(--dct-route) 48%,var(--dsw-alias-border-l2)); border-radius:50%; opacity:.65; }
      .dct-art-stamp::after { content:""; position:absolute; inset:4px; border-radius:50%; pointer-events:none; background:radial-gradient(circle at 72% 26%, color-mix(in srgb,var(--dct-route) 30%,transparent) 0 1px, transparent 1.5px), radial-gradient(circle at 22% 70%, color-mix(in srgb,var(--dct-route) 22%,transparent) 0 1px, transparent 1.6px), radial-gradient(circle at 60% 86%, color-mix(in srgb,var(--dct-route) 18%,transparent) 0 1px, transparent 1.5px); opacity:.75; }
      .dct-art-stamp-word { position:relative; z-index:1; font-family:"DCT Shiori Brush","DCT Shiori Display",serif; font-size:15.5px; line-height:1; letter-spacing:.01em; color:var(--dsw-alias-label-primary); text-shadow:1px 1px 0 color-mix(in srgb,var(--dct-route) 28%,transparent); }
      .dct-art-stamp-caption { position:relative; z-index:1; font-family:var(--dct-font-display); font-size:5.5px; font-weight:600; letter-spacing:.1em; line-height:1; text-transform:uppercase; color:var(--dsw-alias-label-secondary); white-space:nowrap; }
      .dct-logo-sticker { position:absolute; left:2px; bottom:23%; z-index:2; box-sizing:border-box; width:78px; padding:5px 6px 4px; display:flex; align-items:center; justify-content:center; color:#2b2629; border:1px solid color-mix(in srgb,var(--dct-route) 28%, #d9c6cc); background:linear-gradient(135deg, #fffdf8 0%, color-mix(in srgb,#fbf3ee 86%,var(--dct-route)) 100%); clip-path:polygon(1% 7%,96% 0,100% 13%,97% 92%,89% 100%,3% 96%,0 84%,2% 47%); filter:drop-shadow(0 2px 2px rgba(40,25,35,.16)) drop-shadow(0 6px 7px rgba(40,25,35,.07)); transform:rotate(-2.5deg); animation:dct-scrap-sway 7.8s ease-in-out infinite alternate; }
      .dct-logo-sticker::before { content:""; position:absolute; top:-4px; left:50%; z-index:3; width:24px; height:8px; transform:translateX(-50%) rotate(-2deg); background:color-mix(in srgb,var(--dct-route) 30%,#fffaf3); opacity:.86; }
      .dct-logo-sticker .dct-clannad-logo { display:block; width:100%; height:auto; }
      @keyframes dct-sway { from { rotate:-2.2deg; } to { rotate:2.2deg; } }
      @keyframes dct-twinkle { from { opacity:.5; scale:.94; } to { opacity:1; scale:1.06; } }
      @keyframes dct-scrap-sway { from { rotate:-1.5deg; } to { rotate:1.5deg; } }
      .dct-folio[data-paused="1"] .dct-sway, .dct-folio[data-paused="1"] .dct-light, .dct-folio[data-paused="1"] .dct-art-vertical, .dct-folio[data-paused="1"] .dct-art-card, .dct-folio[data-paused="1"] .dct-art-stamp, .dct-folio[data-paused="1"] .dct-logo-sticker { animation-play-state:paused; }
      @media (prefers-reduced-motion: reduce) { .dct-sway, .dct-light, .dct-art-vertical, .dct-art-card, .dct-art-stamp, .dct-logo-sticker { animation:none; } }
      .dct-rail-emblem-watermark { position:absolute; right:-22px; bottom:12%; z-index:0; width:146px; height:146px; transform:rotate(-8deg); color:var(--dsw-alias-brand-primary); opacity:.115; pointer-events:none; }
      .dct-rail-particles { position:absolute; inset:0; z-index:1; overflow:hidden; }
      .dct-ribbon { position:relative; z-index:1; isolation:isolate; display:flex; flex-direction:column; align-items:center; gap:5px; width:80px; max-width:100%; box-sizing:border-box; padding:15px 6px 29px 7px; color:var(--dsw-alias-label-primary); }
      .dct-ribbon::before { content:""; position:absolute; inset:0; z-index:-1; background:linear-gradient(180deg, color-mix(in srgb, var(--dsw-alias-bg-layer-2) 95%, var(--dsw-alias-brand-primary)) 0%, color-mix(in srgb, var(--dsw-alias-bg-layer-1) 96%, var(--dsw-alias-brand-primary)) 100%), repeating-linear-gradient(180deg, transparent 0 6px, color-mix(in srgb, var(--dsw-alias-brand-primary) 22%, transparent) 6px 7px); background-size:auto, 1px 100%; background-position:0 0, 9px 0; background-repeat:no-repeat; border:1px solid color-mix(in srgb, var(--dsw-alias-brand-primary) 34%, var(--dsw-alias-border-l2)); border-left:3px solid var(--dsw-alias-brand-primary); border-radius:2px 6px 6px 2px; clip-path:polygon(0 0, 100% 0, 100% calc(100% - 12px), 50% 100%, 0 calc(100% - 12px)); box-shadow:inset 0 1px 0 rgba(255,255,255,.55); filter:drop-shadow(0 1px 0 color-mix(in srgb, var(--dsw-alias-brand-primary) 30%, transparent)); }
      .dct-ribbon::after { content:""; position:absolute; top:-5px; left:50%; z-index:2; width:38px; height:11px; transform:translateX(-50%) rotate(-2deg); background:color-mix(in srgb, var(--dsw-alias-brand-primary) 28%, var(--dsw-alias-bg-layer-2)); background-image:repeating-linear-gradient(135deg, rgba(255,255,255,.24) 0 3px, transparent 3px 6px); opacity:.88; box-shadow:inset 0 0 0 1px rgba(255,255,255,.32); }
      .dct-tassel { position:absolute; left:50%; top:100%; z-index:2; transform:translateX(-50%); display:flex; flex-direction:column; align-items:center; pointer-events:none; }
      .dct-tassel-cord { display:block; width:1px; height:22px; background:linear-gradient(180deg, var(--dsw-alias-brand-primary), color-mix(in srgb, var(--dsw-alias-brand-primary) 55%, transparent)); opacity:.65; }
      .dct-tassel-tag { display:flex; align-items:center; justify-content:center; width:24px; height:26px; margin-top:-1px; border:1px solid color-mix(in srgb, var(--dsw-alias-brand-primary) 48%, var(--dsw-alias-border-l2)); border-radius:2px 2px 5px 5px; background:color-mix(in srgb, var(--dsw-alias-bg-layer-2) 94%, var(--dsw-alias-brand-primary)); color:var(--dsw-alias-brand-primary); font-family:var(--dct-font-display); font-size:12px; line-height:1; box-shadow:0 2px 4px -3px rgba(30,20,35,.4); }
      .dct-wordmark { font-family:var(--dct-font-display); font-size:7.5px; font-weight:600; letter-spacing:.06em; line-height:1; color:var(--dsw-alias-brand-primary); opacity:.95; white-space:nowrap; }
      .dct-spine-kicker { color:var(--dsw-alias-brand-primary); font-size:8px; font-weight:700; letter-spacing:.1em; text-transform:uppercase; white-space:nowrap; }
      .dct-ribbon-cols { display:flex; flex-direction:column; align-items:center; gap:4px; width:100%; }
      .dct-ribbon-side { display:flex; flex-direction:column; align-items:center; gap:3px; width:100%; }
      .dct-spine-name { margin:0; font-family:var(--dct-font-display); font-size:clamp(15px, 1.2vw, 18px); font-weight:600; line-height:1.15; white-space:nowrap; color:var(--dsw-alias-label-primary); }
      .dct-spine-title { font-family:var(--dct-font-display); font-size:10.5px; font-weight:600; letter-spacing:.03em; line-height:1.35; white-space:normal; text-align:center; color:var(--dsw-alias-label-secondary); }
      .dct-emblem { display:block; width:36px; height:36px; flex:none; margin:1px 0; color:var(--dsw-alias-brand-primary); }
      .dct-spine-tag { margin:0; max-width:100%; color:var(--dsw-alias-label-secondary); font-size:9.5px; line-height:1.45; text-align:center; }
      .dct-folio[data-vertical="1"] .dct-ribbon-cols { flex:none; flex-direction:row-reverse; align-items:flex-start; justify-content:center; gap:4px; }
      .dct-folio[data-vertical="1"] .dct-spine-name { flex:none; writing-mode:vertical-rl; text-orientation:upright; white-space:nowrap; font-size:clamp(18px, 1.4vw, 21px); letter-spacing:.14em; line-height:1.1; max-height:none; }
      .dct-folio[data-vertical="1"] .dct-ribbon-side { flex:none; flex-direction:row; align-items:flex-start; gap:5px; width:auto; }
      .dct-folio[data-vertical="1"] .dct-spine-title, .dct-folio[data-vertical="1"] .dct-spine-tag { flex:none; writing-mode:vertical-rl; text-orientation:upright; white-space:nowrap; line-height:1.2; letter-spacing:.05em; max-height:none; }
      .dct-folio[data-vertical="1"] .dct-spine-title { font-size:12.5px; }
      .dct-folio[data-vertical="1"] .dct-spine-tag { font-size:10.5px; }
      .dct-seal { position:absolute; right:5px; bottom:15px; z-index:2; width:22px; height:22px; display:flex; align-items:center; justify-content:center; border:1px solid var(--dsw-alias-brand-primary); border-radius:50%; color:var(--dsw-alias-brand-primary); font-family:var(--dct-font-display); font-size:11px; line-height:1; opacity:.9; }
      .dct-folio[data-hero="1"] .dct-spine-name { font-size:clamp(18px, 1.4vw, 21px); }
      .dct-folio[data-hero="1"] .dct-rail-no { opacity:.065; }
      .dct-folio[data-hero="1"] .dct-rail-bg { opacity:calc(var(--dct-bg-opacity, .46) * .7); }
      .dct-folio[data-hero="1"] .dct-rail-emblem-watermark { right:-18px; bottom:14%; width:132px; height:132px; opacity:.1; }
      .dct-tanzaku { position:relative; z-index:1; display:flex; flex-direction:column; align-items:center; width:100%; max-width:220px; }
      .dct-tanzaku::before { content:""; position:absolute; top:-3px; left:50%; width:46px; height:13px; z-index:2; transform:translateX(-50%) rotate(-1.5deg); background:color-mix(in srgb, var(--dct-decor) 30%, var(--dsw-alias-bg-layer-2)); background-image:repeating-linear-gradient(135deg, rgba(255,255,255,.24) 0 3px, transparent 3px 6px); opacity:.9; box-shadow:inset 0 0 0 1px rgba(255,255,255,.35); }
      .dct-tanzaku-art { display:block; width:100%; height:auto; max-height:min(70vh, 560px); object-fit:contain; filter:drop-shadow(0 9px 13px color-mix(in srgb, var(--dsw-alias-brand-primary) 20%, transparent)); }
      .dct-tanzaku-rule { position:absolute; inset:8px 7px 11px; z-index:1; border:1px solid color-mix(in srgb, var(--dsw-alias-bg-layer-2) 68%, transparent); border-radius:1px; opacity:.72; pointer-events:none; }
      .dct-tanzaku-seal { position:absolute; right:8px; bottom:18px; z-index:2; width:26px; height:26px; display:flex; align-items:center; justify-content:center; border:1px solid color-mix(in srgb, var(--dsw-alias-brand-primary) 70%, #ffffff); border-radius:50%; background:color-mix(in srgb, var(--dsw-alias-bg-layer-2) 82%, transparent); color:var(--dsw-alias-brand-primary); font-family:var(--dct-font-display); font-size:12px; line-height:1; }
      .dct-tanzaku-slip { position:relative; z-index:2; display:flex; flex-direction:column; align-items:center; gap:2px; box-sizing:border-box; width:100%; max-width:100%; margin-top:7px; padding:4px 8px 3px; border-top:1px solid color-mix(in srgb, var(--dsw-alias-brand-primary) 30%, transparent); border-bottom:1px solid color-mix(in srgb, var(--dsw-alias-brand-primary) 30%, transparent); background:color-mix(in srgb, var(--dsw-alias-bg-layer-2) 76%, transparent); color:var(--dsw-alias-label-secondary); font-family:var(--dct-font-display); transform:rotate(-1.2deg); }
      .dct-slip-name { font-size:8px; font-weight:600; letter-spacing:.1em; line-height:1.3; text-transform:uppercase; white-space:nowrap; }
      .dct-slip-route { font-size:6.8px; letter-spacing:.14em; line-height:1.3; text-transform:uppercase; opacity:.74; white-space:nowrap; }
      .dct-sidebar-bookmark { position:relative; display:inline-flex; align-items:center; justify-content:center; gap:6px; width:32px; height:32px; padding:0; border:1px solid color-mix(in srgb, var(--dsw-alias-brand-primary) 45%, var(--dsw-alias-border-l2)); border-radius:50%; background:var(--dsw-alias-bg-layer-1); color:var(--dct-route); font:inherit; cursor:pointer; overflow:visible; }
      .dct-sidebar-bookmark::before { content:""; position:absolute; right:-5px; top:-5px; width:11px; height:6px; border-radius:100% 0 100% 0; background:var(--dct-route); opacity:.58; transform:rotate(-30deg); pointer-events:none; }
      .dct-sidebar-bookmark::after { content:""; position:absolute; left:-4px; bottom:-4px; width:8px; height:5px; border-radius:100% 0 100% 0; background:var(--dct-route); opacity:.42; transform:rotate(35deg); pointer-events:none; }
      .dct-sidebar-bookmark.is-wide { width:auto; padding:0 9px 0 6px; border-radius:2px 12px 12px 2px; border-left:3px solid var(--dct-route); }
      .dct-sidebar-bookmark:hover { border-color:var(--dsw-alias-brand-primary); background:var(--dsw-alias-card-fill-hover); }
      .dct-sidebar-bookmark:focus-visible, .dct-compact-bookmark:focus-visible { outline:2px solid var(--dsw-alias-state-business-primary); outline-offset:2px; }
      .dct-sidebar-bookmark svg { display:block; width:22px; height:22px; flex:none; color:currentColor; }
      .dct-sidebar-bookmark-label { color:var(--dsw-alias-label-primary); font-family:var(--dct-font-display); font-size:12px; font-weight:600; white-space:nowrap; }
      .dct-compact-bookmark { display:flex; align-items:center; gap:6px; margin:2px auto 0; padding:4px 11px 4px 8px; border:1px solid var(--dsw-alias-border-l2); border-left:3px solid var(--dct-route); border-radius:2px 8px 8px 2px; background:var(--dsw-alias-bg-layer-1); color:var(--dsw-alias-label-secondary); font-family:var(--dct-font-display); font-size:11px; font-weight:600; line-height:1.4; white-space:nowrap; cursor:pointer; }
      .dct-compact-bookmark svg { display:block; width:18px; height:18px; flex:none; color:var(--dct-route); }
      .dct-compact-bookmark:hover { border-color:var(--dsw-alias-brand-primary); color:var(--dsw-alias-label-primary); }
      .dct-particle { position:absolute; display:block; pointer-events:none; opacity:0; animation-iteration-count:infinite; animation-timing-function:linear; will-change:transform, opacity; }
      .dct-particle.petal { border-radius:80% 0 80% 0; background:var(--dct-decor); animation-name:dct-fall; }
      .dct-particle.snow { border-radius:50%; background:var(--dct-decor); animation-name:dct-fall; }
      .dct-particle.rain { border-radius:99px; background:linear-gradient(180deg, transparent, var(--dct-decor)); animation-name:dct-rain; }
      .dct-particle.orb, .dct-particle.light { border-radius:50%; background:radial-gradient(circle, var(--dct-decor) 0%, transparent 72%); animation-name:dct-float; animation-timing-function:ease-in-out; }
      .dct-folio[data-paused="1"] .dct-particle { animation-play-state:paused; }
      @keyframes dct-fall { 0% { transform:translate3d(0,-10vh,0) rotate(0deg); opacity:0; } 10% { opacity:.38; } 85% { opacity:.32; } 100% { transform:translate3d(var(--dct-drift,0px),110vh,0) rotate(240deg); opacity:0; } }
      @keyframes dct-rain { 0% { transform:translate3d(0,-10vh,0); opacity:0; } 12% { opacity:.28; } 88% { opacity:.28; } 100% { transform:translate3d(-10vw,110vh,0); opacity:0; } }
      @keyframes dct-folio-in { from { opacity:0; transform:translateY(4px); } to { opacity:1; transform:none; } }
      .dct-ribbon, .dct-tanzaku, .dct-rail-no { animation:dct-folio-in .32s ease both; }
      @media (prefers-reduced-motion: reduce) { .dct-ribbon, .dct-tanzaku, .dct-rail-no { animation:none; } }
      @keyframes dct-float { 0%, 100% { transform:translate3d(0,16px,0) scale(.8); opacity:0; } 50% { transform:translate3d(0,-26px,0) scale(1); opacity:.26; } }
      @media (max-width:860px) {
        .dct-shelf { grid-template-columns:1fr; }
        .dct-current { min-height:132px; padding-right:104px; }
        .dct-current-art { width:72px; height:96px; top:14px; }
        .dct-routes { grid-template-columns:repeat(3, minmax(0, 1fr)); }
      }
      @media (max-width:640px) {
        .dct-routes { grid-template-columns:repeat(2, minmax(0, 1fr)); }
        .dct-row { grid-template-columns:1fr; }
      }
      @media (prefers-reduced-motion:reduce) {
        .dct-particle { display:none !important; animation:none !important; }
        .dct-route, .dct-toggle, .dct-pill { transition:none; }
      }
    `;

    function Motif(props) {
      const common = { viewBox: '0 0 80 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', 'aria-hidden': true, focusable: false };
      const k = props.kind;
      if (k === 'circle') {
        return h('svg', { ...common, ...props }, h('circle', { cx: 8, cy: 12, r: 5 }), h('circle', { cx: 23, cy: 12, r: 2, fill: 'currentColor', stroke: 'none' }), h('path', { d: 'M36 12h34' }));
      }
      if (k === 'diagonal') {
        return h('svg', { ...common, ...props }, h('path', { d: 'M6 19L18 5M16 19L28 5M36 16L46 6M52 16L62 6M67 15L75 7' }));
      }
      if (k === 'star') {
        return h('svg', { ...common, ...props }, h('circle', { cx: 10, cy: 12, r: 6 }), h('circle', { cx: 25, cy: 8, r: 2.2 }), h('path', { d: 'M38 12h32M62 8v8' }));
      }
      if (k === 'hex') {
        return h('svg', { ...common, ...props }, h('path', { d: 'M10 6l5 3v6l-5 3-5-3V9zM42 5l7 4v6l-7 4-7-4V9zM27 12h8M52 12h22' }));
      }
      if (k === 'star5') {
        return h('svg', { ...common, ...props }, h('path', { d: 'M10 5l2 5 5 .5-4 3 1 5-4-2.6L6 18.5l1-5-4-3 5-.5z' }), h('circle', { cx: 27, cy: 12, r: 2 }), h('path', { d: 'M38 12h32' }));
      }
      return h('svg', { ...common, ...props }, h('path', { d: 'M7 17c4-9 10-9 14 0M16 17c4-9 10-9 14 0M40 12h28' }));
    }

    function Emblem(props) {
      const k = props.kind;
      const reactId = typeof React.useId === 'function' ? React.useId() : '';
      const uid = 'dct-' + (String(reactId).replace(/[^a-zA-Z0-9_-]/g, '') || k || 'x');
      const common = { viewBox: '0 0 64 64', fill: 'none', stroke: 'currentColor', strokeWidth: 1.4, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true, focusable: false, className: props.className };
      if (k === 'dango') {
        return h('svg', common,
          h('defs', null,
            h('radialGradient', { id: uid + 'p', cx: '32%', cy: '25%', r: '82%' },
              h('stop', { offset: '0%', stopColor: '#fff5f6' }), h('stop', { offset: '48%', stopColor: '#f6b6c7' }), h('stop', { offset: '100%', stopColor: '#d97893' })),
            h('radialGradient', { id: uid + 'c', cx: '32%', cy: '25%', r: '82%' },
              h('stop', { offset: '0%', stopColor: '#fffaf2' }), h('stop', { offset: '50%', stopColor: '#f7efe0' }), h('stop', { offset: '100%', stopColor: '#dbc8b0' })),
            h('radialGradient', { id: uid + 'g', cx: '32%', cy: '25%', r: '82%' },
              h('stop', { offset: '0%', stopColor: '#f3f8eb' }), h('stop', { offset: '50%', stopColor: '#b9d7a4' }), h('stop', { offset: '100%', stopColor: '#83ad80' }))),
          h('path', { d: 'M32 5v54', stroke: '#c79a70', strokeWidth: 1.25 }),
          h('path', { d: 'M29 59l3 6 3-6z', fill: '#b98a63', stroke: 'none' }),
          h('ellipse', { cx: 33.4, cy: 31, rx: 10, ry: 25, fill: '#5a3340', opacity: .08, stroke: 'none' }),
          h('circle', { cx: 32, cy: 18, r: 8.5, fill: `url(#${uid}p)`, stroke: '#c56e88', strokeWidth: .7, strokeOpacity: .55 }),
          h('circle', { cx: 32, cy: 31, r: 8.8, fill: `url(#${uid}c)`, stroke: '#c6ad8b', strokeWidth: .7, strokeOpacity: .55 }),
          h('circle', { cx: 32, cy: 44, r: 8.3, fill: `url(#${uid}g)`, stroke: '#6f936d', strokeWidth: .7, strokeOpacity: .55 }),
          h('ellipse', { cx: 28.6, cy: 14.4, rx: 2.5, ry: 1.3, fill: '#ffffff', opacity: .62, transform: 'rotate(-28 28.6 14.4)' }),
          h('ellipse', { cx: 28.5, cy: 27.3, rx: 2.6, ry: 1.35, fill: '#ffffff', opacity: .62, transform: 'rotate(-28 28.5 27.3)' }),
          h('ellipse', { cx: 28.7, cy: 40.4, rx: 2.4, ry: 1.3, fill: '#ffffff', opacity: .58, transform: 'rotate(-28 28.7 40.4)' }),
          h('circle', { cx: 29, cy: 18, r: .9, fill: '#6f5862', stroke: 'none', opacity: .75 }), h('circle', { cx: 35, cy: 18, r: .9, fill: '#6f5862', stroke: 'none', opacity: .75 }),
          h('path', { d: 'M30 21Q32 22.7 34 21', fill: 'none', stroke: '#6f5862', strokeWidth: .65, strokeLinecap: 'round', opacity: .62 }),
          h('circle', { cx: 29, cy: 31, r: .9, fill: '#6f5862', stroke: 'none', opacity: .75 }), h('circle', { cx: 35, cy: 31, r: .9, fill: '#6f5862', stroke: 'none', opacity: .75 }),
          h('path', { d: 'M30 34Q32 35.7 34 34', fill: 'none', stroke: '#6f5862', strokeWidth: .65, strokeLinecap: 'round', opacity: .62 }),
          h('circle', { cx: 29, cy: 44, r: .9, fill: '#6f5862', stroke: 'none', opacity: .75 }), h('circle', { cx: 35, cy: 44, r: .9, fill: '#6f5862', stroke: 'none', opacity: .75 }),
          h('path', { d: 'M30 47Q32 48.7 34 47', fill: 'none', stroke: '#6f5862', strokeWidth: .65, strokeLinecap: 'round', opacity: .62 }),
          h('path', { d: 'M41 11C47 7 54 8 58 13C52 15 46 15 41 11Z', fill: '#8fb689', opacity: .8, stroke: 'none' }),
          h('path', { d: 'M40 13C44 17 44 21 41 24', fill: 'none', stroke: '#8fb689', strokeWidth: 1, opacity: .55 }));
      }
      if (k === 'violet') {
        const violet = (cx, cy, r, key) => h('g', { key, transform: `translate(${cx} ${cy})` },
          ...[0, 72, 144, 216, 288].map((a) => h('path', {
            key: a, transform: `rotate(${a})`,
            d: `M0 ${-r * .15}C${-r * .56} ${-r * .4} ${-r * .52} ${-r * .92} 0 ${-r * 1.12}C${r * .52} ${-r * .92} ${r * .56} ${-r * .4} 0 ${-r * .15}Z`,
            fill: 'currentColor', opacity: .32, stroke: 'none',
          })),
          ...[36, 108, 180, 252, 324].map((a) => h('path', {
            key: 'i' + a, transform: `rotate(${a})`,
            d: `M0 ${-r * .14}C${-r * .3} ${-r * .3} ${-r * .28} ${-r * .66} 0 ${-r * .8}C${r * .28} ${-r * .66} ${r * .3} ${-r * .3} 0 ${-r * .14}Z`,
            fill: '#ffffff', opacity: .25, stroke: 'none',
          })),
          h('circle', { r: r * .25, fill: '#f4d77e', stroke: 'none' }),
          h('circle', { cx: -r * .08, cy: -r * .08, r: r * .09, fill: '#ffffff', stroke: 'none', opacity: .8 }));
        return h('svg', common,
          h('path', { d: 'M25 7C24 19 30 28 37 36', fill: 'none', stroke: '#8b9c8e', strokeWidth: 1.2, opacity: .55 }),
          h('path', { d: 'M31 19C25 15 20 18 19 23C25 24 29 23 31 19Z', fill: '#90ad93', opacity: .55, stroke: 'none' }),
          h('path', { d: 'M23 31C18 29 13 33 13 38C18 38 22 36 23 31Z', fill: '#a6bf9d', opacity: .5, stroke: 'none' }),
          h('path', { d: 'M47 2C46 8 48 12 47 17', fill: 'none', stroke: '#9f86b5', strokeWidth: 1, opacity: .55 }),
          ...Array.from({ length: 7 }, (_, i) => h('g', { key: 'w' + i },
            h('ellipse', { cx: 46 + (i % 2 ? 3 : -2), cy: 9 + i * 4.7, rx: 6.2 - i * .45, ry: 3.7, fill: i % 2 ? 'currentColor' : '#c7b1e2', opacity: i % 2 ? .35 : .7, transform: `rotate(${i % 2 ? 18 : -12} ${46 + (i % 2 ? 3 : -2)} ${9 + i * 4.7})` }),
            h('ellipse', { cx: 45 + (i % 2 ? 1 : -1), cy: 8 + i * 4.7, rx: 1.5, ry: .7, fill: '#ffffff', opacity: .4, stroke: 'none' }))),
          h('path', { d: 'M13 13L10 21M20 9L18 15M55 42L52 50', stroke: '#8d9cbb', strokeWidth: .8, opacity: .45, strokeLinecap: 'round' }),
          violet(26, 43, 12, 'v1'), violet(43, 34, 8, 'v2'));
      }
      if (k === 'star') {
        return h('svg', common,
          h('circle', { cx: 32, cy: 32, r: 17, strokeDasharray: '1.5 4.2', opacity: .48 }),
          h('path', { d: 'M32 9C33.6 21 37.3 25.6 53 32C37.3 38.4 33.6 43 32 55C30.4 43 26.7 38.4 11 32C26.7 25.6 30.4 21 32 9Z', fill: '#f4d574', opacity: .86, stroke: '#b4954c', strokeWidth: .6, strokeOpacity: .45 }),
          h('path', { d: 'M32 9C33.6 21 37.3 25.6 53 32C38.6 32 33.4 31.6 32 32Z', fill: '#fffbe4', opacity: .55, stroke: 'none' }),
          h('path', { d: 'M32 9C30.4 21 26.7 25.6 11 32C25.4 32 30.6 31.6 32 32Z', fill: '#7f673a', opacity: .12, stroke: 'none' }),
          h('path', { d: 'M48 10l1.7 4.3L54 16l-4.3 1.7L48 22l-1.7-4.3L42 16l4.3-1.7z', fill: '#fff5ce', opacity: .85, stroke: 'none' }),
          h('circle', { cx: 32, cy: 32, r: 3.3, fill: '#fffdf2', opacity: .9 }),
          h('circle', { cx: 48, cy: 15, r: 1.6, fill: 'currentColor', stroke: 'none' }),
          h('circle', { cx: 14, cy: 48, r: 1.3, fill: 'currentColor', stroke: 'none' }));
      }
      if (k === 'snow') {
        const arms = [];
        for (let i = 0; i < 6; i++) {
          arms.push(h('g', { key: i, transform: `rotate(${i * 60} 32 32)` },
            h('path', { d: 'M32 32V9', strokeWidth: 1.5, opacity: .9 }),
            h('path', { d: 'M32 16l-4.2-4.2M32 16l4.2-4.2M32 23l-5-5M32 23l5-5M32 30l-3-3M32 30l3-3', strokeWidth: 1, opacity: .78 }),
            h('path', { d: 'M32 6l2.2 4-2.2 5-2.2-5z', fill: 'currentColor', stroke: 'none', opacity: .72 }),
            h('circle', { cx: 32, cy: 11, r: .9, fill: 'currentColor', stroke: 'none', opacity: .65 })));
        }
        return h('svg', common,
          h('circle', { cx: 32, cy: 32, r: 20, strokeDasharray: '1.4 4.2', opacity: .4 }),
          h('g', { stroke: 'currentColor', strokeWidth: 3.2, opacity: .1, fill: 'none' }, h('path', { d: 'M32 8v48M11 20l42 24M53 20L11 44' })),
          ...arms,
          h('path', { d: 'M32 25.5l5.6 3.2v6.6L32 38.5l-5.6-3.2v-6.6z', fill: '#ffffff', fillOpacity: .3, stroke: 'currentColor', strokeWidth: 1.1 }),
          h('circle', { cx: 32, cy: 32, r: 3, fill: '#ffffff', opacity: .8 }),
          h('circle', { cx: 50, cy: 12, r: 1.6, fill: 'currentColor', stroke: 'none', opacity: .65 }),
          h('circle', { cx: 11, cy: 50, r: 1.4, fill: 'currentColor', stroke: 'none', opacity: .55 }));
      }
      if (k === 'starfish') {
        const arms = [];
        for (let i = 0; i < 5; i++) {
          const dots = [];
          for (let j = 0; j < 4; j++) dots.push(h('circle', { key: j, cx: 32, cy: 28 - j * 3.3, r: .65 + j * .04, fill: '#fff4d8', stroke: 'none', opacity: .78 }));
          arms.push(h('g', { key: i, transform: `rotate(${i * 72} 32 32)` },
            h('path', { d: 'M32 31C27.5 28 25.5 22 27 16.5C28.5 12 30.7 10.4 32 9.5C33.3 10.4 35.5 12 37 16.5C38.5 22 36.5 28 32 31Z', fill: '#efbf84', opacity: .92, stroke: '#9b7650', strokeWidth: .6, strokeOpacity: .4 }),
            h('path', { d: 'M32 29V13', stroke: '#fff4d8', strokeWidth: .7, opacity: .45 }),
            ...dots));
        }
        return h('svg', common,
          h('circle', { cx: 32, cy: 32, r: 21, fill: '#efbf84', opacity: .08, stroke: 'none' }),
          ...arms,
          h('circle', { cx: 32, cy: 32, r: 5.2, fill: '#f8dba0', opacity: .5, stroke: 'none' }),
          h('circle', { cx: 30.6, cy: 30.4, r: 1.6, fill: '#ffffff', opacity: .5, stroke: 'none' }),
          h('circle', { cx: 48, cy: 14, r: 5.5, fill: '#f8e2a0', stroke: 'none', opacity: .75 }),
          h('circle', { cx: 14, cy: 48, r: 2, fill: '#f8e2a0', stroke: 'none', opacity: .65 }));
      }
      const petals = [];
      for (let i = 0; i < 5; i++) {
        petals.push(h('g', { key: i, transform: `rotate(${i * 72} 32 32)` },
          h('path', { d: 'M32 33C27.5 29.5 25 23 26.5 17.5C27.8 13.2 30 10.5 31.2 13.5L32 16L32.8 13.5C34 10.5 36.2 13.2 37.5 17.5C39 23 36.5 29.5 32 33Z', fill: i % 2 ? '#f4adc0' : '#f1a1b9', opacity: .88, stroke: '#b56b80', strokeWidth: .45, strokeOpacity: .35 }),
          h('path', { d: 'M32 28.5C30.5 25.5 30 22 31 19', fill: 'none', stroke: '#ffffff', strokeWidth: .65, opacity: .4 }),
          h('path', { d: 'M32 27.5L32 17', fill: 'none', stroke: '#c17288', strokeWidth: .35, opacity: .25 })));
      }
      return h('svg', common,
        h('path', { d: 'M14 50C10 42 12 35 15 31M48 50C52 43 51 36 47 32', fill: 'none', stroke: '#9dbb92', strokeWidth: 1.2, opacity: .55 }),
        h('path', { d: 'M17 42C12 42 8 46 8 50C14 50 18 47 17 42Z', fill: '#a9c49d', opacity: .55, stroke: 'none' }),
        h('path', { d: 'M45 40C51 38 56 42 56 47C50 48 46 45 45 40Z', fill: '#b6cfa8', opacity: .5, stroke: 'none' }),
        h('circle', { cx: 32, cy: 32, r: 18, fill: '#f1a1b9', opacity: .08, stroke: 'none' }),
        ...petals,
        h('circle', { cx: 32, cy: 32, r: 4.2, fill: '#f4d574', opacity: .95, stroke: 'none' }),
        h('circle', { cx: 32, cy: 32, r: 1.7, fill: '#fff5c9', opacity: .8, stroke: 'none' }),
        ...Array.from({ length: 8 }, (_, i) => {
          const a = i * Math.PI / 4;
          return h('circle', { key: 's' + i, cx: +(32 + Math.cos(a) * 6.5).toFixed(1), cy: +(32 + Math.sin(a) * 6.5).toFixed(1), r: .75, fill: '#fff4d0', opacity: .8, stroke: 'none' });
        }),
        h('path', { d: 'M12 16c3-4 7-3 6 1M50 48c4-2 7 1 4 4', opacity: .45 }));
    }

    function ClannadWordmark() {
      const blossom = (cx, cy, r, key) => h('g', { key, transform: `translate(${cx} ${cy})` },
        ...[0, 72, 144, 216, 288].map((a) => h('ellipse', { key: a, cx: 0, cy: -r * .62, rx: r * .44, ry: r * .6, fill: a === 0 ? '#f4b5c8' : '#f0a5bd', opacity: .85, transform: `rotate(${a})` })),
        h('circle', { r: r * .22, fill: '#f5d27a', opacity: .9 }));
      const kana = [
        ['ku', 110, 'M4 2C4 8 2 13 -1 17M4 6H16C15 13 10 18 3 21'],
        ['ra', 135, 'M2 3H17M4 9H18C17 16 12 20 4 22'],
        ['na', 160, 'M1 8H20M11 1V21M11 10C9 15 5 19 1 21'],
        ['do', 185, 'M8 2V21M13 2L16 6M17 10L14 13'],
      ];
      return h('svg', { viewBox: '0 0 300 124', className: 'dct-clannad-logo', 'aria-hidden': true, focusable: false, fill: 'none' },
        h('path', { d: 'M3 23C10 12 21 9 33 5', stroke: '#b78a99', strokeWidth: 1.1, opacity: .6, strokeLinecap: 'round' }),
        h('path', { d: 'M11 15C5 14 1 17 2 23C8 23 11 20 11 15Z', fill: '#aabf9d', opacity: .72 }),
        blossom(13, 8, 4.2, 'b1'), blossom(26, 4.6, 3.4, 'b2'), blossom(34, 12, 2.8, 'b3'),
        h('g', { stroke: 'currentColor', strokeWidth: 2.7, strokeLinecap: 'round', strokeLinejoin: 'round' },
          h('path', { transform: 'translate(24 37)', d: 'M29 7C24 2 15 0 8 5C2 10 0 18 0 24C0 32 5 39 14 42C21 44 28 42 30 37' }),
          h('path', { transform: 'translate(60 37)', d: 'M2 0V42H25' }),
          h('path', { transform: 'translate(92 37)', d: 'M0 42L17 0L34 42M7 27H27' }),
          h('path', { transform: 'translate(133 37)', d: 'M0 42V0L33 42V0' }),
          h('path', { transform: 'translate(174 37)', d: 'M0 42V0L33 42V0' }),
          h('path', { transform: 'translate(215 37)', d: 'M0 42L17 0L34 42M7 27H27' }),
          h('path', { transform: 'translate(257 37)', d: 'M0 0V42H13C24 42 32 34 32 21C32 8 24 0 12 0Z' })),
        h('g', { stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round' },
          h('path', { d: 'M80 104H98M216 104H234' }),
          ...kana.map(([key, x, d]) => h('path', { key, transform: `translate(${x} 92)`, d }))));
    }

    function gardenStarD(cx, cy, radius, inner = .44) {
      const pts = [];
      for (let i = 0; i < 10; i++) {
        const angle = -Math.PI / 2 + i * Math.PI / 5;
        const rr = i % 2 ? radius * inner : radius;
        pts.push((cx + Math.cos(angle) * rr).toFixed(1) + ',' + (cy + Math.sin(angle) * rr).toFixed(1));
      }
      return 'M' + pts.join('L') + 'Z';
    }
    function gardenFlower(cx, cy, radius, petal, centerColor, delay = '0s', duration = '8.5s') {
      const R = radius * .86;
      const petals = [];
      for (let i = 0; i < 5; i++) {
        petals.push(h('g', { key: i, transform: `rotate(${i * 72} ${cx} ${cy})` },
          h('path', {
            d: `M${cx} ${cy - R * .12}C${cx - R * .62} ${cy - R * .34} ${cx - R * .68} ${cy - R * 1.12} ${cx} ${cy - R * 1.34}C${cx + R * .68} ${cy - R * 1.12} ${cx + R * .62} ${cy - R * .34} ${cx} ${cy - R * .12}Z`,
            fill: petal, opacity: .89, stroke: '#5a3340', strokeWidth: .35, strokeOpacity: .14,
          }),
          h('path', { d: `M${cx} ${cy - R * .3}Q${cx - R * .13} ${cy - R * .7} ${cx} ${cy - R * 1.06}`, fill: 'none', stroke: '#ffffff', strokeWidth: .38, opacity: .34 }),
          h('path', { d: `M${cx - R * .13} ${cy - R * .48}Q${cx + R * .08} ${cy - R * .76} ${cx + R * .25} ${cy - R * 1.02}`, fill: 'none', stroke: '#5a3340', strokeWidth: .3, opacity: .18 })));
      }
      const stamens = [];
      for (let i = 0; i < 5; i++) {
        const a = -Math.PI / 2 + i * 2 * Math.PI / 5 + Math.PI / 5;
        const sx = +(cx + Math.cos(a) * R * .48).toFixed(1);
        const sy = +(cy + Math.sin(a) * R * .48).toFixed(1);
        stamens.push(h('line', { key: 's' + i, x1: cx, y1: cy, x2: sx, y2: sy, stroke: centerColor, strokeWidth: .5, opacity: .72 }));
        stamens.push(h('circle', { key: 'd' + i, cx: sx, cy: sy, r: +(R * .085).toFixed(2), fill: '#fff8e8', stroke: centerColor, strokeWidth: .3, opacity: .92 }));
      }
      return h('g', { className: 'dct-sway', style: { animationDelay: delay, animationDuration: duration } },
        h('circle', { cx, cy, r: +(R * 1.95).toFixed(1), fill: petal, opacity: .085 }),
        ...petals,
        h('circle', { cx, cy, r: +(R * .33).toFixed(1), fill: centerColor, opacity: .95 }),
        h('circle', { cx: +(cx - R * .09).toFixed(1), cy: +(cy - R * .11).toFixed(1), r: +(R * .13).toFixed(1), fill: '#ffffff', opacity: .32 }),
        ...stamens);
    }
    function gardenLeaf(cx, cy, rx, ry, rot, fill, delay = '0s', duration = '9.5s') {
      const d = `M${cx - rx} ${cy}C${cx - rx * .35} ${cy - ry * 1.25} ${cx + rx * .55} ${cy - ry * 1.15} ${cx + rx} ${cy}C${cx + rx * .5} ${cy + ry * 1.15} ${cx - rx * .25} ${cy + ry * 1.25} ${cx - rx} ${cy}Z`;
      return h('g', { transform: `rotate(${rot} ${cx} ${cy})` },
        h('g', { className: 'dct-sway', style: { animationDelay: delay, animationDuration: duration } },
          h('path', { d, fill, opacity: .88, stroke: '#2f3a2c', strokeWidth: .35, strokeOpacity: .2 }),
          h('path', { d: `M${cx - rx * .72} ${cy}Q${cx - rx * .05} ${cy - ry * .2} ${cx + rx * .72} ${cy}`, fill: 'none', stroke: '#31402d', strokeWidth: .45, opacity: .28 }),
          h('path', { d: `M${cx - rx * .35} ${cy}L${cx - rx * .05} ${cy - ry * .55}M${cx + rx * .1} ${cy - ry * .04}L${cx + rx * .36} ${cy - ry * .5}M${cx - rx * .05} ${cy + ry * .06}L${cx + rx * .18} ${cy + ry * .5}`, fill: 'none', stroke: '#31402d', strokeWidth: .35, opacity: .2 }),
          h('ellipse', { cx: cx - rx * .25, cy: cy - ry * .35, rx: rx * .32, ry: ry * .2, fill: '#ffffff', opacity: .18 })));
    }
    function gardenLight(cx, cy, radius, color, delay = '0s', duration = '4.2s') {
      const r = radius;
      return h('g', null,
        h('circle', { cx, cy, r: r * 2.25, fill: color, opacity: .13, className: 'dct-light', style: { animationDelay: delay, animationDuration: duration } }),
        h('path', { d: `M${cx - r * .46} ${cy - r * 1.2}H${cx + r * .46}`, stroke: '#8a6f60', strokeWidth: .65, opacity: .55, strokeLinecap: 'round' }),
        h('path', { d: `M${cx} ${cy - r * 1.15}C${cx + r * .92} ${cy - r * 1.02} ${cx + r * .92} ${cy + r * 1.02} ${cx} ${cy + r * 1.15}C${cx - r * .92} ${cy + r * 1.02} ${cx - r * .92} ${cy - r * 1.02} ${cx} ${cy - r * 1.15}Z`, fill: color, opacity: .9, className: 'dct-light', style: { animationDelay: delay, animationDuration: duration } }),
        h('path', { d: `M${cx - r * .38} ${cy - r * .88}Q${cx - r * .72} ${cy} ${cx - r * .38} ${cy + r * .88}M${cx + r * .38} ${cy - r * .88}Q${cx + r * .72} ${cy} ${cx + r * .38} ${cy + r * .88}`, fill: 'none', stroke: '#7c4e5e', strokeWidth: .42, opacity: .27 }),
        h('path', { d: `M${cx - r * .12} ${cy - r * 1.08}Q${cx - r * .28} ${cy} ${cx - r * .12} ${cy + r * 1.08}M${cx + r * .12} ${cy - r * 1.08}Q${cx + r * .28} ${cy} ${cx + r * .12} ${cy + r * 1.08}`, fill: 'none', stroke: '#7c4e5e', strokeWidth: .34, opacity: .19 }),
        h('ellipse', { cx: cx - r * .34, cy: cy - r * .45, rx: r * .22, ry: r * .38, fill: '#ffffff', opacity: .46, transform: `rotate(-18 ${cx - r * .34} ${cy - r * .45})` }),
        h('path', { d: `M${cx - r * .3} ${cy + r * 1.16}H${cx + r * .3}`, stroke: '#8a6f60', strokeWidth: .65, opacity: .55, strokeLinecap: 'round' }),
        h('path', { d: `M${cx} ${cy + r * 1.2}V${cy + r * 1.62}`, stroke: '#b48b75', strokeWidth: .45, opacity: .5 }),
        h('circle', { cx, cy: cy + r * 1.72, r: r * .13, fill: '#b48b75', opacity: .5 }));
    }
    function gardenDangoBall(cx, cy, radius, fill, rim, delay) {
      return h('g', { className: 'dct-sway', style: { animationDelay: delay, animationDuration: '8.8s' } },
        h('ellipse', { cx: cx + .8, cy: cy + 1.2, rx: radius, ry: radius * .98, fill: '#5a3340', opacity: .13 }),
        h('ellipse', { cx, cy, rx: radius, ry: radius * .96, fill }),
        h('ellipse', { cx, cy, rx: radius, ry: radius * .96, fill: 'none', stroke: rim, strokeWidth: .7, opacity: .55 }),
        h('ellipse', { cx: cx - radius * .38, cy: cy - radius * .42, rx: radius * .25, ry: radius * .14, fill: '#ffffff', opacity: .62, transform: `rotate(-28 ${cx - radius * .38} ${cy - radius * .42})` }),
        h('circle', { cx: cx - 2.8, cy: cy - .6, r: .65, fill: '#6f5862', opacity: .76 }),
        h('circle', { cx: cx + 2.8, cy: cy - .6, r: .65, fill: '#6f5862', opacity: .76 }),
        h('path', { d: `M${cx - 1.7} ${cy + 2}Q${cx} ${cy + 3.3} ${cx + 1.7} ${cy + 2}`, fill: 'none', stroke: '#6f5862', strokeWidth: .65, strokeLinecap: 'round', opacity: .62 }));
    }
    function gardenStarLight(cx, cy, R, fill, delay = '0s', duration = '5.2s') {
      const pts = [];
      for (let i = 0; i < 10; i++) {
        const a = -Math.PI / 2 + i * Math.PI / 5;
        const rr = i % 2 ? R * .46 : R;
        pts.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]);
      }
      const facets = [];
      for (let i = 0; i < 5; i++) {
        const outer = pts[i * 2]; const inner = pts[i * 2 + 1]; const next = pts[(i * 2 + 2) % 10];
        facets.push(h('path', { key: 'f' + i, d: `M${cx} ${cy}L${outer[0].toFixed(1)} ${outer[1].toFixed(1)}L${inner[0].toFixed(1)} ${inner[1].toFixed(1)}Z`, fill: '#ffffff', opacity: .18 }));
        facets.push(h('path', { key: 'g' + i, d: `M${cx} ${cy}L${inner[0].toFixed(1)} ${inner[1].toFixed(1)}L${next[0].toFixed(1)} ${next[1].toFixed(1)}Z`, fill: '#6f5134', opacity: .085 }));
      }
      return h('g', { className: 'dct-sway', style: { animationDelay: delay, animationDuration: '8.8s' } },
        h('circle', { cx, cy, r: +R * 2.05, fill, opacity: .14, className: 'dct-light', style: { animationDelay: delay, animationDuration: duration } }),
        h('path', { d: gardenStarD(cx, cy, R, .46), fill, opacity: .93, stroke: '#8f7649', strokeWidth: .4, strokeOpacity: .35, className: 'dct-light', style: { animationDelay: delay, animationDuration: duration } }),
        ...facets,
        h('path', { d: gardenStarD(cx, cy, R * .48, .2), fill: '#fff8dc', opacity: .72 }),
        h('ellipse', { cx: cx - R * .18, cy: cy - R * .28, rx: R * .22, ry: R * .1, fill: '#ffffff', opacity: .55, transform: `rotate(-28 ${cx - R * .18} ${cy - R * .28})` }),
        h('circle', { cx, cy, r: R * .12, fill: '#fffdf4', opacity: .9 }),
        h('path', { d: gardenStarD(cx + R * 1.08, cy - R * .95, R * .28, .28), fill: '#fff8dc', opacity: .9, className: 'dct-light', style: { animationDelay: '-1s', animationDuration: '4.4s' } }),
        h('circle', { cx: cx - R * 1.22, cy: cy + R * .68, r: .55, fill: '#fff8dc', opacity: .8, className: 'dct-light', style: { animationDelay: '-2s' } }));
    }
    function gardenStarfish(cx, cy, R, fill, delay = '0s') {
      const arms = [];
      for (let i = 0; i < 5; i++) {
        const dots = [];
        for (let j = 0; j < 4; j++) {
          const yy = cy - R * (.36 + j * .16);
          dots.push(h('circle', { key: j, cx, cy: yy, r: R * .035 + .18, fill: '#fff4db', opacity: .78 }));
        }
        arms.push(h('g', { key: i, transform: `rotate(${i * 72} ${cx} ${cy})` },
          h('path', { d: `M${cx} ${cy - R * .12}C${cx - R * .3} ${cy - R * .42} ${cx - R * .32} ${cy - R * .84} ${cx} ${cy - R * 1.06}C${cx + R * .32} ${cy - R * .84} ${cx + R * .3} ${cy - R * .42} ${cx} ${cy - R * .12}Z`, fill, opacity: .93, stroke: '#8a6a49', strokeWidth: .35, strokeOpacity: .32 }),
          h('path', { d: `M${cx} ${cy - R * .25}L${cx} ${cy - R * .88}`, stroke: '#fff4db', strokeWidth: .5, opacity: .4 }),
          ...dots));
      }
      return h('g', { className: 'dct-sway', style: { animationDelay: delay, animationDuration: '8.8s' } },
        h('circle', { cx, cy, r: R * 1.5, fill, opacity: .12 }),
        ...arms,
        h('circle', { cx, cy, r: R * .3, fill: '#f8dba0', opacity: .48 }),
        h('circle', { cx: cx - R * .1, cy: cy - R * .12, r: R * .15, fill: '#ffffff', opacity: .42 }),
        h('circle', { cx: cx + R * .92, cy: cy - R * .9, r: .6, fill: '#fff4db', opacity: .8, className: 'dct-light' }));
    }
    function gardenSnowCrystal(cx, cy, R, color, delay = '0s', duration = '5.4s') {
      const arms = [];
      for (let i = 0; i < 6; i++) {
        arms.push(h('g', { key: i, transform: `rotate(${i * 60} ${cx} ${cy})` },
          h('path', { d: `M${cx} ${cy + R * .18}V${cy - R}`, stroke: color, strokeWidth: +(R * .12).toFixed(2), strokeLinecap: 'round', fill: 'none' }),
          h('path', { d: `M${cx} ${cy - R * .42}l${-R * .32} ${-R * .32}M${cx} ${cy - R * .42}l${R * .32} ${-R * .32}M${cx} ${cy - R * .7}l${-R * .22} ${-R * .22}M${cx} ${cy - R * .7}l${R * .22} ${-R * .22}`, stroke: color, strokeWidth: +(R * .06).toFixed(2), opacity: .78, strokeLinecap: 'round', fill: 'none' }),
          h('path', { d: `M${cx} ${cy - R * 1.06}l${R * .12} ${R * .24}l${-R * .12} ${R * .24}l${-R * .12} ${-R * .24}z`, fill: color, opacity: .65, stroke: 'none' })));
      }
      return h('g', { className: 'dct-light', style: { animationDelay: delay, animationDuration: duration } },
        h('circle', { cx, cy, r: R * 1.35, fill: color, opacity: .12, stroke: 'none' }),
        ...arms,
        h('circle', { cx, cy, r: R * .2, fill: '#ffffff', opacity: .7, stroke: 'none' }),
        h('circle', { cx: cx + R * 1.3, cy: cy - R * 1.1, r: R * .1, fill: color, opacity: .7, stroke: 'none' }));
    }
    function ArtWordVertical(props) {
      return h('div', { className: 'dct-art-vertical', 'aria-hidden': true },
        h('span', { className: 'dct-art-vertical-glyph' }, props.glyph),
        h('span', { className: 'dct-art-vertical-caption' }, props.caption),
        h('span', { className: 'dct-art-vertical-seal' }, props.seal));
    }
    function ArtWordCard(props) {
      return h('div', { className: 'dct-art-card', 'aria-hidden': true },
        h('span', { className: 'dct-art-card-number' }, props.no),
        h('span', { className: 'dct-art-card-text' }, props.text),
        h('span', { className: 'dct-art-card-caption' }, props.caption),
        h('span', { className: 'dct-art-card-rule' }));
    }
    function ArtWordStamp(props) {
      return h('div', { className: 'dct-art-stamp', 'aria-hidden': true },
        h('span', { className: 'dct-art-stamp-word' }, props.text),
        h('span', { className: 'dct-art-stamp-caption' }, props.caption));
    }

    function GardenTop(props) {
      const id = props.id;
      const g = gardens[id] || gardens.nagisa;
      const uid = 'dct-dango-' + (props.place || 'left');
      const ch = [];
      if (id === 'nagisa') {
        ch.push(h('g', { key: 'vine' },
          h('path', { d: 'M18 0C26 28 38 48 30 88', fill: 'none', stroke: g.leaf, strokeWidth: 1.5, opacity: .7 }),
          gardenLeaf(27, 24, 10, 4.4, -28, g.leaf, '-1s'), gardenLeaf(37, 44, 9, 4, 24, g.leaf2, '-2s'),
          gardenLeaf(28, 65, 9, 4, -35, g.leaf, '-3s'), gardenLeaf(36, 80, 8, 3.6, 30, g.leaf2, '-4s'),
          gardenFlower(22, 44, 8, g.bloom2, g.center, '-2s'), gardenFlower(38, 70, 11, g.bloom, g.center, '-3s'),
          gardenFlower(20, 86, 7, g.bloom2, g.center, '-4s')));
        ch.push(h('g', { key: 'dango-lantern' },
          h('defs', null,
            h('radialGradient', { id: uid + '-p', cx: '32%', cy: '25%', r: '82%' },
              h('stop', { offset: '0%', stopColor: '#fff5f6' }), h('stop', { offset: '48%', stopColor: '#f5b5c6' }), h('stop', { offset: '100%', stopColor: '#d97993' })),
            h('radialGradient', { id: uid + '-c', cx: '32%', cy: '25%', r: '82%' },
              h('stop', { offset: '0%', stopColor: '#fffaf2' }), h('stop', { offset: '50%', stopColor: '#f7efe0' }), h('stop', { offset: '100%', stopColor: '#dbc8b0' })),
            h('radialGradient', { id: uid + '-g', cx: '32%', cy: '25%', r: '82%' },
              h('stop', { offset: '0%', stopColor: '#f3f8eb' }), h('stop', { offset: '50%', stopColor: '#b9d7a4' }), h('stop', { offset: '100%', stopColor: '#83ad80' }))),
          h('path', { d: 'M86 0C86 14 86 20 86 27', stroke: '#b98f80', strokeWidth: 1.1, fill: 'none', opacity: .8 }),
          h('circle', { cx: 86, cy: 28.5, r: 2.2, fill: 'none', stroke: '#b98f80', strokeWidth: 1 }),
          h('ellipse', { cx: 88, cy: 67, rx: 14, ry: 37, fill: '#5a3340', opacity: .085 }),
          h('path', { d: 'M86 28L86 108', stroke: '#c79a70', strokeWidth: 1.4 }),
          h('path', { d: 'M83.5 107L86 115L88.5 107Z', fill: '#b98a63', opacity: .8 }),
          gardenDangoBall(86, 43, 10.8, `url(#${uid}-p)`, '#c56e88', '-1s'),
          gardenDangoBall(86, 62, 11.2, `url(#${uid}-c)`, '#c6ad8b', '-2s'),
          gardenDangoBall(86, 81, 10.6, `url(#${uid}-g)`, '#6f936d', '-3s'),
          h('path', { d: 'M95 35C103 30 111 32 115 39C107 40 101 40 95 35Z', fill: g.leaf, opacity: .82 }),
          h('path', { d: 'M94 37C98 44 97 50 93 54', stroke: g.leaf, strokeWidth: 1, fill: 'none', opacity: .65 })));
        ch.push(h('g', { key: 'side-lights' },
          h('path', { d: 'M111 0L111 52', stroke: g.leaf2, strokeWidth: .9, opacity: .5 }),
          gardenLight(111, 58, 4, g.lights[0], '-.5s'), gardenLight(111, 76, 4.4, g.lights[2], '-2s'), gardenLight(111, 94, 3.6, g.lights[1], '-3s')));
      } else if (id === 'kyou') {
        const cluster = (x, y, key) => h('g', { key },
          h('path', { d: `M${x} 0C${x - 6} 24 ${x + 5} 42 ${x} ${y}`, stroke: g.leaf, strokeWidth: 1.4, fill: 'none', opacity: .65 }),
          gardenLeaf(x - 9, 22, 9, 3.8, -35, g.leaf, '-1s'), gardenLeaf(x + 9, 38, 9, 3.8, 40, g.leaf2, '-2s'),
          ...Array.from({ length: 16 }, (_, k) => {
            const row = Math.floor(k / 2); const side = k % 2 ? 1 : -1; const w = 7.2 - row * .44; const yy = 36 + row * 8.8 + (side > 0 ? 1.5 : 0);
            return h('g', { key: k, className: 'dct-sway', style: { animationDelay: `-${(k * .23).toFixed(1)}s`, animationDuration: '9.8s' } },
              h('ellipse', { cx: x + side * 3, cy: yy, rx: w * .7, ry: 4.2, fill: side > 0 ? g.bloom2 : g.bloom, opacity: .84, transform: `rotate(${side * 18} ${x + side * 3} ${yy})` }),
              h('ellipse', { cx: x + side * 2.4, cy: yy - 1.4, rx: w * .33, ry: 1.55, fill: '#ffffff', opacity: .28, stroke: 'none' }),
              h('path', { d: `M${x + side * 2 - 1} ${yy + .4}Q${x + side * 2} ${yy + 2} ${x + side * 2 + 1} ${yy + .5}`, fill: 'none', stroke: '#6f4c8f', strokeWidth: .35, opacity: .25 }));
          }));
        ch.push(cluster(30, 72, 'wisteria-1'), cluster(74, 58, 'wisteria-2'));
        ch.push(h('g', { key: 'rain-lights' },
          h('path', { d: 'M98 0L98 44M110 0L110 66', stroke: g.leaf2, strokeWidth: .9, opacity: .5 }),
          gardenLight(98, 49, 3.8, g.lights[0], '-.6s'), gardenLight(98, 66, 3.4, g.lights[1], '-2s'),
          gardenLight(110, 71, 4.2, g.lights[0], '-1.3s'), gardenLight(110, 91, 3.5, g.lights[1], '-3s')));
      } else if (id === 'ryou') {
        ch.push(h('g', { key: 'star-branch' },
          h('path', { d: 'M105 0C95 20 85 48 61 70', fill: 'none', stroke: g.leaf, strokeWidth: 1.4, opacity: .68 }),
          gardenLeaf(92, 24, 9, 3.7, -42, g.leaf2, '-1s'), gardenLeaf(74, 46, 9, 3.7, -15, g.leaf, '-2s'),
          gardenFlower(85, 32, 7, g.bloom2, g.center, '-1.5s'), gardenFlower(60, 60, 9.5, g.bloom, g.center, '-3s'),
          gardenFlower(36, 76, 8, g.bloom2, g.center, '-2s'), gardenFlower(24, 42, 7, g.bloom, g.center, '-4s'),
          gardenStarLight(49, 34, 10, g.lights[1], '0s', '5.2s'),
          gardenStarLight(20, 58, 6, g.lights[0], '-1.6s', '4.6s'),
          gardenStarLight(100, 60, 7, g.lights[1], '-2.6s', '5s'),
          gardenLight(108, 82, 4, g.lights[0], '-1s'), gardenLight(96, 96, 3.3, g.lights[1], '-2.5s')));
      } else if (id === 'tomoyo') {
        ch.push(h('g', { key: 'snow-branch' },
          h('path', { d: 'M22 0C32 22 34 45 24 78', fill: 'none', stroke: g.leaf, strokeWidth: 1.6, opacity: .65 }),
          h('path', { d: 'M31 28C47 26 58 39 62 52', fill: 'none', stroke: g.leaf, strokeWidth: 1.2, opacity: .55 }),
          gardenLeaf(30, 23, 9, 3.6, -30, g.leaf2, '-1s'), gardenLeaf(45, 38, 9, 3.6, -8, g.leaf2, '-2s'),
          h('ellipse', { cx: 28, cy: 17, rx: 12, ry: 4.5, fill: g.bloom, opacity: .9, transform: 'rotate(-25 28 17)' }),
          h('ellipse', { cx: 39, cy: 34, rx: 11, ry: 4.2, fill: g.bloom, opacity: .9, transform: 'rotate(-18 39 34)' }),
          h('ellipse', { cx: 60, cy: 50, rx: 9, ry: 3.6, fill: g.bloom2, opacity: .9, transform: 'rotate(-12 60 50)' }),
          gardenFlower(25, 64, 7, g.bloom, g.center, '-2s'), gardenFlower(52, 74, 8, g.bloom2, g.center, '-3s'),
          gardenSnowCrystal(84, 37, 11, g.bloom2, '0s', '5.6s'),
          gardenSnowCrystal(104, 61, 8, g.bloom2, '-2s', '5.2s')));
        ch.push(h('g', { key: 'ice-lights' },
          h('path', { d: 'M52 0L52 30M106 0L106 36', stroke: g.leaf2, strokeWidth: .9, opacity: .5 }),
          gardenLight(52, 36, 4.2, g.lights[0], '-.8s'), gardenLight(52, 54, 3.4, g.lights[1], '-2s'),
          gardenLight(106, 42, 3.8, g.lights[1], '-1.5s'), gardenLight(106, 60, 3.4, g.lights[0], '-3s')));
      } else if (id === 'fuko') {
        ch.push(h('g', { key: 'starfish-charms' },
          h('path', { d: 'M24 0L24 32M56 0L56 24M90 0L90 42', stroke: g.leaf, strokeWidth: .9, opacity: .55 }),
          gardenStarfish(24, 43, 11, g.center, '-1s'),
          gardenStarfish(56, 35, 8, g.bloom, '-2.5s'),
          gardenStarfish(90, 54, 9.5, g.center, '-.5s'),
          gardenLight(40, 64, 4.4, g.lights[1], '-1s'), gardenLight(70, 78, 4, g.lights[0], '-2s'), gardenLight(108, 80, 4.6, g.lights[2], '-3s'),
          gardenLeaf(14, 62, 9, 3.8, -30, g.leaf, '-1s'), gardenLeaf(106, 30, 8, 3.4, 28, g.leaf2, '-2s'),
          gardenFlower(28, 84, 8, g.bloom2, g.center, '-2s'), gardenFlower(104, 30, 6, g.bloom, g.center, '-3s')));
      } else {
        ch.push(h('g', { key: 'sakura-branch' },
          h('path', { d: 'M104 0C92 22 82 44 58 62', fill: 'none', stroke: g.leaf, strokeWidth: 1.5, opacity: .66 }),
          h('path', { d: 'M92 20C74 26 60 38 44 38', fill: 'none', stroke: g.leaf, strokeWidth: 1.2, opacity: .55 }),
          gardenLeaf(96, 26, 9, 3.5, -38, g.leaf2, '-1s'), gardenLeaf(66, 44, 9, 3.4, -6, g.leaf, '-2s'),
          gardenLeaf(46, 34, 8, 3.2, 8, g.leaf2, '-3s'),
          gardenFlower(84, 34, 13, g.bloom, g.center, '-1s'), gardenFlower(63, 50, 11, g.bloom2, g.center, '-2s'),
          gardenFlower(100, 55, 9, g.bloom, g.center, '-3s'), gardenFlower(44, 36, 9, g.bloom2, g.center, '-4s'),
          gardenFlower(24, 66, 8, g.bloom, g.center, '-2s'), gardenFlower(108, 86, 8, g.bloom2, g.center, '-4s'),
          h('path', { d: 'M72 64C62 56 52 60 42 68', fill: 'none', stroke: g.leaf, strokeWidth: 1, opacity: .45 })));
        ch.push(h('g', { key: 'sakura-lights' },
          h('path', { d: 'M108 0L108 28M28 0L28 22', stroke: g.leaf2, strokeWidth: .9, opacity: .5 }),
          gardenLight(108, 35, 4.4, g.lights[0], '-1s'), gardenLight(108, 54, 3.6, g.lights[1], '-2.4s'), gardenLight(28, 29, 3.8, g.lights[1], '-1.7s')));
      }
      return h('div', { className: 'dct-garden dct-garden-top' },
        h('svg', { viewBox: '0 0 120 170', preserveAspectRatio: 'xMidYMin meet', 'aria-hidden': true, focusable: false, className: 'dct-garden-svg' },
          h('g', { transform: props.place === 'right' ? 'translate(120 0) scale(-1 1)' : undefined }, ...ch)));
    }

    function GardenBottom(props) {
      const id = props.id;
      const g = gardens[id] || gardens.nagisa;
      const blades = [[8, 54, -8, '-1s'], [19, 40, 5, '-3s'], [30, 52, -4, '-2s'], [44, 35, 8, '-4s'], [59, 46, -6, '-1.5s'], [74, 42, 5, '-3.5s'], [90, 52, 9, '-2.5s'], [106, 46, -7, '-.5s'], [115, 36, 4, '-4.5s']];
      const flowers = [];
      if (id === 'tomoyo') {
        flowers.push([27, 84, 9, g.bloom, '-1s'], [66, 90, 8, g.bloom2, '-2s'], [100, 83, 7, g.bloom, '-3s']);
      } else if (id === 'fuko') {
        flowers.push([25, 88, 9, g.bloom, '-1s'], [90, 86, 8, g.bloom2, '-2.5s']);
        flowers.push([54, 93, 7, g.center, '-2s']);
      } else if (id === 'kyou') {
        flowers.push([28, 86, 8, g.bloom, '-1s'], [70, 90, 9, g.bloom2, '-2s'], [104, 82, 7, g.bloom, '-3s']);
      } else if (id === 'ryou') {
        flowers.push([23, 88, 8, g.bloom, '-1s'], [49, 93, 7, g.bloom2, '-2s'], [88, 86, 9, g.bloom, '-3s']);
      } else if (id === 'sakura') {
        flowers.push([24, 88, 9, g.bloom, '-1s'], [62, 94, 8, g.bloom2, '-2s'], [98, 85, 7, g.bloom, '-3s']);
      } else {
        flowers.push([26, 88, 8, g.bloom, '-1s'], [74, 91, 9, g.bloom2, '-2.5s'], [103, 84, 7, g.bloom, '-3.5s']);
      }
      return h('div', { className: 'dct-garden dct-garden-bottom', style: { bottom: 0, height: 'min(21vh, 150px)' } },
        h('svg', { viewBox: '0 0 120 110', preserveAspectRatio: 'xMidYMax meet', 'aria-hidden': true, focusable: false, className: 'dct-garden-svg' },
          h('g', { transform: props.place === 'right' ? 'translate(120 0) scale(-1 1)' : undefined },
          h('g', { key: 'grass' },
            ...blades.map(([x, height, lean, delay], i) => h('g', {
              key: i, className: 'dct-sway', style: { animationDelay: delay, animationDuration: `${7 + (i % 3) * 1.2}s` },
            },
            h('path', {
              d: `M${x} 112Q${x + lean * .4} ${112 - height * .5} ${x + lean} ${112 - height}`,
              fill: 'none', stroke: i % 2 ? g.leaf2 : g.leaf, strokeWidth: 2.3, strokeLinecap: 'round', opacity: .72,
            }),
            h('path', {
              d: `M${x + (lean >= 0 ? -.7 : .7)} 111Q${x + lean * .32} ${112 - height * .5} ${x + lean * .94} ${112 - height * .95}`,
              fill: 'none', stroke: '#ffffff', strokeWidth: .55, strokeLinecap: 'round', opacity: .26,
            }),
            h('path', {
              d: `M${x + 3} 112Q${x + 3 + lean * .45} ${112 - height * .45} ${x + 3 + lean * .82} ${112 - height * .68}`,
              fill: 'none', stroke: g.leaf2, strokeWidth: 1.15, strokeLinecap: 'round', opacity: .48,
            }))),
            h('path', { d: 'M0 109C24 102 48 107 72 103C90 101 108 105 120 102V110H0Z', fill: g.leaf2, opacity: .28 })),
          h('g', { key: 'flowers' }, ...flowers.map(([x, y, r, petal, delay], i) => h('g', { key: i }, gardenFlower(x, y, r, petal, g.center, delay, '9.2s')))),
          id === 'fuko' ? h('g', { key: 'sea-stars' },
            gardenStarfish(40, 96, 5, g.center),
            gardenStarfish(110, 97, 4.5, g.bloom, '-1.8s'),
            h('circle', { cx: 78, cy: 18, r: 3.2, fill: g.lights[0], opacity: .75, className: 'dct-light', style: { animationDelay: '-1s' } }),
            h('circle', { cx: 16, cy: 28, r: 2.4, fill: g.lights[1], opacity: .7, className: 'dct-light', style: { animationDelay: '-2s' } })) : null,
          h('g', { key: 'ground-dots' },
            h('circle', { cx: 15, cy: 101, r: 1.5, fill: g.bloom, opacity: .65, className: 'dct-light' }),
            h('circle', { cx: 47, cy: 104, r: 1.2, fill: g.bloom2, opacity: .7, className: 'dct-light', style: { animationDelay: '-1s' } }),
            h('circle', { cx: 83, cy: 99, r: 1.4, fill: g.center, opacity: .6, className: 'dct-light', style: { animationDelay: '-2s' } })))));
    }

    const defaultPreferences = { theme: 'nagisa', art: true, motion: true, rotate: false, interval: 30, rotateNextAt: 0 };
    let ctxRef;
    let localeT = (key) => key;
    let activeDisposer = null;
    let activeThemeId = null;
    let rotateTimer = null;
    let rotateBag = [];

    function readPreferences() {
      try {
        const parsed = JSON.parse(window.localStorage.getItem(storageKey) || '{}');
        const theme = parsed.theme === 'native' || routes.some((item) => item.id === parsed.theme) ? parsed.theme : defaultPreferences.theme;
        const interval = parsed.interval === 60 ? 60 : 30;
        const rotateNextAt = typeof parsed.rotateNextAt === 'number' && Number.isFinite(parsed.rotateNextAt) ? parsed.rotateNextAt : 0;
        return { theme, art: parsed.art !== false, motion: parsed.motion !== false, rotate: parsed.rotate === true, interval, rotateNextAt };
      } catch { return { ...defaultPreferences }; }
    }
    function writePreferences(value) {
      try { window.localStorage.setItem(storageKey, JSON.stringify(value)); } catch {}
      window.dispatchEvent(new Event(changeEvent));
    }
    function findRoute(id) { return routes.find((item) => item.id === id) || null; }
    function routeAfter(id) {
      const index = routes.findIndex((item) => item.id === id);
      return routes[index >= 0 ? (index + 1) % routes.length : 0];
    }
    function chooseRoute(id, base) {
      const prefs = base || readPreferences();
      const native = id === 'native';
      const next = {
        ...prefs,
        theme: id,
        rotate: native ? false : prefs.rotate,
        rotateNextAt: native ? 0 : Date.now() + prefs.interval * 60000,
      };
      applySelection(id);
      writePreferences(next);
      return next;
    }
    function applySelection(value) {
      if (activeThemeId === value) return;
      if (value === 'native') {
        if (activeDisposer) activeDisposer();
        activeDisposer = null;
        activeThemeId = value;
        return;
      }
      const route = findRoute(value) || routes[0];
      activeDisposer = ctxRef.theme.overrideTokens(source, route.overrides);
      activeThemeId = route.id;
    }
    function nextThemeId(current) {
      if (!rotateBag.length) {
        rotateBag = routes.map((item) => item.id);
        for (let i = rotateBag.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          const tmp = rotateBag[i]; rotateBag[i] = rotateBag[j]; rotateBag[j] = tmp;
        }
        if (rotateBag[0] === current && rotateBag.length > 1) rotateBag.push(rotateBag.shift());
      }
      let id = rotateBag.shift();
      if (id === current && rotateBag.length) {
        const alt = rotateBag.shift();
        rotateBag.push(id);
        id = alt;
      }
      return id;
    }
    function clearRotationTimer() {
      if (rotateTimer !== null) {
        window.clearTimeout(rotateTimer);
        rotateTimer = null;
      }
    }
    function scheduleRotation() {
      clearRotationTimer();
      if (!ctxRef) return;
      const prefs = readPreferences();
      if (!prefs.rotate) return;
      const now = Date.now();
      if (!prefs.rotateNextAt) {
        writePreferences({ ...prefs, rotateNextAt: now + prefs.interval * 60000 });
        return;
      }
      const delay = Math.max(0, prefs.rotateNextAt - now);
      rotateTimer = window.setTimeout(rotationTick, Math.min(delay, 2147483647));
    }
    function rotationTick() {
      rotateTimer = null;
      if (!ctxRef) return;
      const prefs = readPreferences();
      if (!prefs.rotate) return;
      const now = Date.now();
      if (now < prefs.rotateNextAt) { scheduleRotation(); return; }
      const nextId = nextThemeId(activeThemeId === 'native' ? null : activeThemeId);
      const next = { ...prefs, theme: nextId, rotateNextAt: now + prefs.interval * 60000 };
      applySelection(nextId);
      writePreferences(next);
      scheduleRotation();
    }

    function usePreferences() {
      const [preferences, setPreferences] = React.useState(readPreferences);
      React.useEffect(() => {
        const update = () => setPreferences(readPreferences());
        window.addEventListener(changeEvent, update);
        window.addEventListener('storage', update);
        return () => {
          window.removeEventListener(changeEvent, update);
          window.removeEventListener('storage', update);
        };
      }, []);
      return [preferences, setPreferences];
    }

    let folioCompact = true;
    const folioLayoutListeners = new Set();
    function setFolioCompact(value) {
      if (folioCompact === value) return;
      folioCompact = value;
      for (const listener of [...folioLayoutListeners]) listener();
    }
    function useFolioCompact() {
      const [compact, setCompact] = React.useState(folioCompact);
      React.useEffect(() => {
        const update = () => setCompact(folioCompact);
        folioLayoutListeners.add(update);
        update();
        return () => folioLayoutListeners.delete(update);
      }, []);
      return compact;
    }
    function useLocaleT() {
      const [, setTick] = React.useState(0);
      React.useEffect(() => {
        const locale = ctxRef && ctxRef.locale;
        if (!locale || typeof locale.subscribe !== 'function') return;
        return locale.subscribe(() => setTick((value) => value + 1));
      }, []);
      return localeT;
    }

    function RouteIndex(props) {
      const [preferences, setPreferences] = usePreferences();
      const scheme = props.useTheme((snapshot) => snapshot.active.colorScheme);
      const current = findRoute(preferences.theme);
      const chooseTheme = (id) => { setPreferences(chooseRoute(id, preferences)); };
      const toggle = (key) => {
        const next = { ...preferences, [key]: !preferences[key] };
        setPreferences(next);
        writePreferences(next);
      };
      const chooseInterval = (minutes) => {
        const next = { ...preferences, interval: minutes, rotateNextAt: preferences.rotate ? Date.now() + minutes * 60000 : 0 };
        setPreferences(next);
        writePreferences(next);
      };
      const toggleButton = (key, label) => h('button', {
        type: 'button', role: 'switch', 'aria-checked': preferences[key],
        className: 'dct-toggle' + (preferences[key] ? ' is-on' : ''),
        onClick: () => toggle(key),
      }, h('span', null, label), h('span', { className: 'dct-state' }, props.t(preferences[key] ? 'enabled' : 'disabled')));
      const nextSwitch = preferences.rotate && preferences.rotateNextAt
        ? new Date(preferences.rotateNextAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        : null;
      const routeCards = routes.map((route) => {
        const selected = preferences.theme === route.id;
        return h('button', {
          key: route.id, type: 'button', 'aria-pressed': selected,
          className: 'dct-route' + (selected ? ' is-selected' : ''),
          style: { '--dct-route': route.decor[scheme] },
          onClick: () => chooseTheme(route.id),
        },
        h('img', { className: 'dct-route-img', src: route.thumb, alt: '', 'aria-hidden': true, loading: 'lazy', decoding: 'async' }),
        h('span', { className: 'dct-route-text' },
          h('span', { className: 'dct-route-name' }, props.t(route.labelKey)),
          h('span', { className: 'dct-route-theme' }, props.t(route.themeKey)),
          h('span', { className: 'dct-route-bar', 'aria-hidden': true })));
      });
      return h('div', { className: 'dct-root' },
        h('div', { className: 'dct-index-head' },
          h('span', { className: 'dct-index-wordmark' }, 'CLANNAD'),
          h('span', { className: 'dct-index-sub' }, props.t('catalog'))),
        h('div', { className: 'dct-index-stamps', 'aria-hidden': true },
          routes.map((route) => h(Emblem, { key: route.id, className: 'dct-index-stamp' + (preferences.theme === route.id ? ' is-on' : ''), kind: route.emblem }))),
        h('p', { className: 'dct-hint' }, props.t('hint')),
        h('div', { className: 'dct-shelf' },
          current
            ? h('div', { className: 'dct-current', style: { '--dct-route': current.decor[scheme] } },
                h('img', { className: 'dct-current-art', src: current.thumb, alt: '', 'aria-hidden': true, loading: 'lazy', decoding: 'async' }),
                h('div', { className: 'dct-current-body' },
                  h('span', { className: 'dct-kicker' }, props.t('routeLabel') + ' ' + current.no),
                  h('h4', { className: 'dct-current-name' }, props.t(current.labelKey)),
                  h('div', { className: 'dct-current-title' }, props.t(current.themeKey)),
                  h(Emblem, { className: 'dct-current-emblem', kind: current.emblem }),
                  h('p', { className: 'dct-current-tag' }, props.t(current.tagKey))))
            : h('div', { className: 'dct-current is-native' },
                h('div', { className: 'dct-current-body' },
                  h('span', { className: 'dct-kicker' }, 'DSH'),
                  h('h4', { className: 'dct-current-name' }, props.t('nativeName')),
                  h('div', { className: 'dct-current-title' }, props.t('nativeTag')),
                  h('p', { className: 'dct-current-tag' }, props.t('nativeHint')))),
          h('div', { className: 'dct-routes', role: 'group', 'aria-label': props.t('catalog') }, routeCards)),
        h('div', { className: 'dct-controls' },
          h('div', { className: 'dct-row' },
            toggleButton('art', props.t('art')),
            toggleButton('motion', props.t('motion'))),
          h('div', { className: 'dct-rotate-box' + (preferences.rotate ? ' is-on' : '') },
            h('button', {
              type: 'button', role: 'switch', 'aria-checked': preferences.rotate, className: 'dct-rotate-toggle',
              onClick: () => {
                const next = {
                  ...preferences,
                  rotate: !preferences.rotate,
                  rotateNextAt: !preferences.rotate ? Date.now() + preferences.interval * 60000 : 0,
                };
                setPreferences(next);
                writePreferences(next);
              },
            }, h('span', null, props.t('rotation')), h('span', { className: 'dct-state' }, props.t(preferences.rotate ? 'enabled' : 'disabled'))),
            h('div', { className: 'dct-pills', role: 'group', 'aria-label': props.t('rotation') },
              [{ minutes: 30, label: props.t('minutes30') }, { minutes: 60, label: props.t('hour1') }].map((option) => h('button', {
                key: option.minutes, type: 'button', 'aria-pressed': preferences.interval === option.minutes,
                className: 'dct-pill' + (preferences.interval === option.minutes ? ' is-active' : ''),
                onClick: () => chooseInterval(option.minutes),
              }, option.label))),
            nextSwitch && h('span', { className: 'dct-next' }, props.t('nextSwitch') + ': ' + nextSwitch)),
          h('button', { type: 'button', className: 'dct-native', 'aria-pressed': preferences.theme === 'native', onClick: () => chooseTheme('native') }, props.t('native'))));
    }

    function RouteChip(props) {
      const [preferences] = usePreferences();
      const scheme = props.useTheme((snapshot) => snapshot.active.colorScheme);
      const route = findRoute(preferences.theme);
      if (!route) return null;
      return h('span', { className: 'dct-route-chip', style: { '--dct-route': route.decor[scheme] } },
        h(Emblem, { className: 'dct-chip-emblem', kind: route.emblem }),
        h('span', null, props.t('routeLabel') + ' ' + route.no + ' · ' + props.t(route.themeKey)));
    }

    function railParticles(route, start, count) {
      const isFloat = route.particle === 'orb' || route.particle === 'light';
      return Array.from({ length: count }, (_, offset) => {
        const index = start + offset;
        const size = 4 + (index % 3) * 2;
        return h('span', {
          key: index, className: 'dct-particle ' + route.particle,
          style: {
            left: `${((index * 37 + 13) % 74) + 12}%`,
            top: isFloat ? `${((index * 29 + 18) % 68) + 10}%` : '-10vh',
            width: route.particle === 'rain' ? '2px' : `${size}px`,
            height: route.particle === 'rain' ? `${14 + (index % 4) * 5}px` : `${size + (route.particle === 'petal' ? 4 : 0)}px`,
            animationDuration: `${18 + (index % 5) * 3}s`,
            animationDelay: `${-((index * 7) % 21)}s`,
            '--dct-drift': `${((index % 3) - 1) * 16}px`,
          },
        });
      });
    }

    function FolioLayer(props) {
      const [preferences] = usePreferences();
      const [hidden, setHidden] = React.useState(() => (typeof document !== 'undefined' && document.visibilityState === 'hidden'));
      const layerRef = React.useRef(null);
      const colorScheme = props.useTheme((snapshot) => snapshot.active.colorScheme);
      const compact = useFolioCompact();
      const tr = useLocaleT();
      const route = findRoute(preferences.theme);
      React.useEffect(() => {
        const onVisibility = () => setHidden(document.visibilityState === 'hidden');
        document.addEventListener('visibilitychange', onVisibility);
        return () => document.removeEventListener('visibilitychange', onVisibility);
      }, []);
      React.useEffect(() => {
        const node = layerRef.current;
        if (!route || !node) { setFolioCompact(true); return; }
        const update = () => {
          const left = node.querySelector('.dct-rail-left');
          const right = node.querySelector('.dct-rail-right');
          const widths = [left, right].filter(Boolean).map((rail) => rail.getBoundingClientRect().width);
          setFolioCompact(widths.length === 0 || Math.min(...widths) < 78);
        };
        update();
        const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(update) : null;
        if (observer) {
          observer.observe(node);
          for (const rail of node.querySelectorAll('.dct-rail')) observer.observe(rail);
        }
        window.addEventListener('resize', update);
        return () => {
          if (observer) observer.disconnect();
          window.removeEventListener('resize', update);
        };
      }, [preferences.theme]);
      if (!route) return props.children;
      const hero = props.hero === true;
      const showArt = preferences.art !== false;
      const showMotion = preferences.motion !== false;
      const kicker = tr('routeLabel') + ' ' + route.no;
      const activeLocale = ctxRef && ctxRef.locale && typeof ctxRef.locale.getLocale === 'function' ? ctxRef.locale.getLocale().active : 'zh';
      const vertical = /^(zh|ja|ko)/i.test(activeLocale || 'zh');
      const art = artWords[route.id] || artWords.nagisa;
      return h(React.Fragment, null,
        h('div', {
          ref: layerRef, className: 'dct-folio', 'aria-hidden': true, 'data-route': route.id,
          'data-hero': hero ? '1' : '0', 'data-compact': compact ? '1' : '0', 'data-paused': hidden ? '1' : '0',
          'data-vertical': vertical ? '1' : '0',
          style: {
            '--dct-font-display': '"DCT Shiori Display", "Noto Serif SC", "Source Han Serif SC", "Songti SC", "STSong", "SimSun", serif',
            '--dct-route': route.decor[colorScheme] || route.decor.light,
            '--dct-decor': route.decor[colorScheme] || route.decor.light,
            '--dct-bg-opacity': colorScheme === 'dark' ? '.24' : '.46',
          },
        },
        h('div', { className: 'dct-page-rules', 'aria-hidden': true }),
        h('div', { className: 'dct-page-logo', 'aria-hidden': true }, h(ClannadWordmark, null)),
        h('div', { className: 'dct-rail dct-rail-left' },
          showArt && h('img', { className: 'dct-rail-bg', src: route.backdrop, alt: '', loading: 'eager', decoding: 'async' }),
          h('span', { className: 'dct-rail-glyph', 'aria-hidden': true }, tr(route.tagKey)),
          showArt && h(GardenTop, { key: 'garden-top-left', id: route.id, place: 'left' }),
          showArt && h(GardenBottom, { key: 'garden-bottom-left', id: route.id, place: 'left' }),
          h('div', { key: route.id, className: 'dct-ribbon' },
            h('span', { className: 'dct-wordmark' }, 'CLANNAD'),
            h('span', { className: 'dct-spine-kicker' }, kicker),
            h('div', { className: 'dct-ribbon-cols' },
              h('h3', { className: 'dct-spine-name' }, tr(route.labelKey)),
              h('div', { className: 'dct-ribbon-side' },
                h('div', { className: 'dct-spine-title' }, tr(route.themeKey)),
                h('p', { className: 'dct-spine-tag' }, tr(route.tagKey)))),
            h(Emblem, { className: 'dct-emblem', kind: route.emblem }),
            h('span', { className: 'dct-seal', 'aria-hidden': true }, route.glyph),
            h('span', { className: 'dct-tassel', 'aria-hidden': true },
              h('span', { className: 'dct-tassel-cord' }),
              h('span', { className: 'dct-tassel-tag' }, route.glyph))),
          showArt && h(ArtWordVertical, { key: 'art-vertical', glyph: art.vertical.glyph, caption: art.vertical.caption, seal: route.glyph }),
          h('div', { key: 'logo-sticker', className: 'dct-logo-sticker', 'aria-hidden': true },
            h(ClannadWordmark, null))),
        h('div', { className: 'dct-rail dct-rail-right' },
          showArt && h('img', { className: 'dct-rail-bg', src: route.backdrop, alt: '', loading: 'eager', decoding: 'async' }),
          showMotion && h('div', { className: 'dct-rail-particles' }, railParticles(route, 0, 8)),
          h('span', { key: route.id + '-no', className: 'dct-rail-no', 'aria-hidden': true }, route.no),
          showArt && h(Emblem, { className: 'dct-rail-emblem-watermark', kind: route.emblem }),
          showArt && h(GardenTop, { key: 'garden-top-right', id: route.id, place: 'right' }),
          showArt && h(GardenBottom, { key: 'garden-bottom-right', id: route.id, place: 'right' }),
          showArt && h(ArtWordCard, { key: 'art-card', no: route.no, text: art.card.text, caption: art.card.caption }),
          showArt && h(ArtWordStamp, { key: 'art-stamp', text: art.stamp.text, caption: art.stamp.caption }),
          showArt
            ? h('div', { key: route.id + '-tanzaku', className: 'dct-tanzaku' },
                h('img', { className: 'dct-tanzaku-art', src: route.plate, alt: '', loading: 'eager', decoding: 'async' }),
                h('span', { className: 'dct-tanzaku-rule', 'aria-hidden': true }),
                h('span', { className: 'dct-tanzaku-seal', 'aria-hidden': true }, route.glyph),
                h('div', { className: 'dct-tanzaku-slip' },
                  h('span', { className: 'dct-slip-name' }, route.roman.toUpperCase()),
                  h('span', { className: 'dct-slip-route' }, 'CLANNAD · ROUTE ' + route.no)))
            : h(Emblem, { className: 'dct-emblem', kind: route.emblem }))),
        props.children);
    }

    function SidebarRouteBookmark(props) {
      const [preferences] = usePreferences();
      const colorScheme = props.useTheme((snapshot) => snapshot.active.colorScheme);
      const tr = useLocaleT();
      const route = findRoute(preferences.theme);
      if (!route) return null;
      const next = routeAfter(route.id);
      const label = tr('switchRoute') + tr(next.labelKey);
      return h('button', {
        type: 'button', className: 'dct-sidebar-bookmark' + (props.wide ? ' is-wide' : ''),
        title: label, 'aria-label': label, style: { '--dct-route': route.decor[colorScheme] || route.decor.light },
        onClick: () => chooseRoute(next.id),
      },
      h(Emblem, { kind: route.emblem }),
      props.wide && h('span', { className: 'dct-sidebar-bookmark-label' }, tr(route.labelKey)));
    }

    function CompactRouteBookmark(props) {
      const [preferences] = usePreferences();
      const compact = useFolioCompact();
      const colorScheme = props.useTheme((snapshot) => snapshot.active.colorScheme);
      const tr = useLocaleT();
      const route = findRoute(preferences.theme);
      if (!compact || !route) return null;
      const next = routeAfter(route.id);
      const label = tr('switchRoute') + tr(next.labelKey);
      return h('button', {
        type: 'button', className: 'dct-compact-bookmark',
        title: label, 'aria-label': label, style: { '--dct-route': route.decor[colorScheme] || route.decor.light },
        onClick: () => chooseRoute(next.id),
      },
      h(Emblem, { kind: route.emblem }),
      h('span', null, tr('routeLabel') + ' ' + route.no + ' · ' + tr(route.themeKey)));
    }

    function ComposerFolioTag(props) {
      const [preferences] = usePreferences();
      const compact = useFolioCompact();
      const colorScheme = props.useTheme((snapshot) => snapshot.active.colorScheme);
      const tr = useLocaleT();
      const route = findRoute(preferences.theme);
      if (compact || !route) return null;
      return h('div', {
        className: 'dct-composer-tag', 'aria-hidden': true,
        style: { '--dct-route': route.decor[colorScheme] || route.decor.light },
      },
      h('span', { className: 'dct-composer-tag-rule' }),
      h(Emblem, { className: 'dct-composer-tag-icon', kind: route.emblem }),
      h('span', null, 'CLANNAD · ' + tr(route.labelKey) + ' · ' + tr(route.themeKey)),
      h('span', { className: 'dct-composer-tag-rule is-reverse' }));
    }

    function HeaderFolioSeal(props) {
      const [preferences] = usePreferences();
      const colorScheme = props.useTheme((snapshot) => snapshot.active.colorScheme);
      const tr = useLocaleT();
      const route = findRoute(preferences.theme);
      if (!route) return null;
      const next = routeAfter(route.id);
      const label = tr('switchRoute') + tr(next.labelKey);
      return h('button', {
        type: 'button', className: 'dct-header-seal', title: label, 'aria-label': label,
        style: { '--dct-route': route.decor[colorScheme] || route.decor.light },
        onClick: () => chooseRoute(next.id),
      }, h(Emblem, { kind: route.emblem }));
    }

    function HeroFolioMark(props) {
      const [preferences] = usePreferences();
      const colorScheme = props.useTheme((snapshot) => snapshot.active.colorScheme);
      const route = findRoute(preferences.theme);
      if (!route) return null;
      const size = typeof props.size === 'number' && Number.isFinite(props.size) ? props.size : 28;
      return h('span', {
        className: 'dct-hero-mark', 'aria-hidden': true,
        style: { width: size + 'px', height: size + 'px', '--dct-route': route.decor[colorScheme] || route.decor.light },
      }, h(Emblem, { kind: route.emblem }));
    }

    function ShellFolioDecor(props) {
      const [preferences] = usePreferences();
      const colorScheme = props.useTheme((snapshot) => snapshot.active.colorScheme);
      const route = findRoute(preferences.theme);
      if (!route) return null;
      const showMotion = preferences.motion !== false;
      const orbs = showMotion ? [
        { left: '8px', top: '24%', size: 14, delay: '-3s', dur: '19s' },
        { left: '9px', top: '68%', size: 9, delay: '-8s', dur: '23s' },
        { right: '9px', top: '32%', size: 12, delay: '-5s', dur: '21s' },
        { right: '8px', top: '78%', size: 8, delay: '-10s', dur: '17s' },
      ] : [];
      return h('div', {
        className: 'dct-shell-decor', 'aria-hidden': true, 'data-route': route.id,
        style: { '--dct-route': route.decor[colorScheme] || route.decor.light },
      },
      h('span', { className: 'dct-grain-layer' }),
      h('span', { className: 'dct-shell-edge is-left' }),
      h('span', { className: 'dct-shell-edge is-right' }),
      orbs.map((orb, index) => h('span', {
        key: index, className: 'dct-shell-orb',
        style: {
          left: orb.left, right: orb.right, top: orb.top, width: orb.size + 'px', height: orb.size + 'px',
          animationDelay: orb.delay, animationDuration: orb.dur,
        },
      })),
      h('div', { className: 'dct-shell-stamp' },
        h(Emblem, { className: 'dct-emblem', kind: route.emblem }),
        h('span', { className: 'dct-shell-stamp-text' },
          h('span', { className: 'dct-shell-stamp-word' }, 'CLANNAD'),
          h('span', { className: 'dct-shell-stamp-route' }, 'ROUTE ' + route.no))));
    }

    return {
      inject: ['theme', 'slots', 'locale'],
      apply(ctx) {
        ctxRef = ctx;
        try {
        ctx.effect(() => {
          const cleanups = [];
          const styleEl = document.createElement('style');
          styleEl.setAttribute('data-dct-theme', '1');
          styleEl.textContent = themeCss;
          document.head.appendChild(styleEl);
          cleanups.push(() => styleEl.remove());
          for (const [locale, dictionary] of Object.entries(labels)) {
            try {
              cleanups.push(ctx.locale.register(namespace, locale, dictionary));
            } catch (error) { /* a stale language pack must not disable the theme */ }
          }
          const t = ctx.locale.bind(namespace);
          localeT = t;
          const initial = readPreferences();
          applySelection(initial.theme);
          const onPreferencesChanged = () => {
            const prefs = readPreferences();
            if (prefs.theme !== activeThemeId) applySelection(prefs.theme);
            scheduleRotation();
          };
          const onVisible = () => {
            if (document.visibilityState !== 'visible') return;
            const prefs = readPreferences();
            if (!prefs.rotate) return;
            if (prefs.rotateNextAt && Date.now() >= prefs.rotateNextAt) rotationTick();
            else scheduleRotation();
          };
          window.addEventListener(changeEvent, onPreferencesChanged);
          window.addEventListener('storage', onPreferencesChanged);
          document.addEventListener('visibilitychange', onVisible);
          scheduleRotation();
          const registerSlot = (name, options, component) => {
            try {
              cleanups.push(ctx.slots.inject(name, () => ctx.slots.register({ name, ...options }, component)));
            } catch (error) {
              console.error('[dsh-clannad-theme] slot registration failed:', name, error);
            }
          };
          registerSlot('settings.general.group', { id: 'clannad-theme-palette', order: 15, label: () => t('group'), locale: namespace }, RouteIndex);
          registerSlot('conversation.hero.frame', { id: 'clannad-theme-cover', order: 10 }, FolioLayer);
          registerSlot('conversation.hero.options', { id: 'clannad-theme-route-chip', order: 5, label: () => t('group'), locale: namespace }, RouteChip);
          registerSlot('sidebar.footer.action', { id: 'clannad-route-bookmark', order: 65 }, SidebarRouteBookmark);
          registerSlot('conversation.composer.dock', { id: 'clannad-compact-bookmark', order: 10 }, CompactRouteBookmark);
          registerSlot('conversation.composer.dock', { id: 'clannad-composer-tag', order: 11 }, ComposerFolioTag);
          registerSlot('conversation.header.leading', {}, HeaderFolioSeal);
          registerSlot('conversation.hero.brand.mark', {}, HeroFolioMark);
          registerSlot('shell.overlay', { id: 'clannad-shell-folio', order: -1 }, ShellFolioDecor);
          return () => {
            for (let i = cleanups.length - 1; i >= 0; i--) cleanups[i]();
            clearRotationTimer();
            rotateBag = [];
            setFolioCompact(true);
            window.removeEventListener(changeEvent, onPreferencesChanged);
            window.removeEventListener('storage', onPreferencesChanged);
            document.removeEventListener('visibilitychange', onVisible);
            if (activeDisposer) activeDisposer();
            activeDisposer = null;
            activeThemeId = null;
            localeT = (key) => key;
            ctxRef = undefined;
          };
        });
        } catch (error) {
          console.error('[dsh-clannad-theme] initialisation failed:', error);
          throw error;
        }
      },
    };
  },
});
