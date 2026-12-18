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
        wallpaper: asset('hero/nagisa-fdead7455b62.webp'),
        portrait: asset('portraits/nagisa-62a376f0d667.webp'),
        thumb: asset('thumbs/nagisa-a41741f472c1.webp'),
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
        wallpaper: asset('hero/kyou-f20056a5d9a3.webp'),
        portrait: asset('portraits/kyou-e2bf19d58660.webp'),
        thumb: asset('thumbs/kyou-42d117703f3a.webp'),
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
        wallpaper: asset('hero/ryou-7930b84b410f.webp'),
        portrait: asset('portraits/ryou-f8a30a3ede42.webp'),
        thumb: asset('thumbs/ryou-901ec2079f1f.webp'),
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
        wallpaper: asset('hero/tomoyo-b93f41024e40.webp'),
        portrait: asset('portraits/tomoyo-d7e1172e146b.webp'),
        thumb: asset('thumbs/tomoyo-7f0ea5a07487.webp'),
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
        wallpaper: asset('hero/fuko-5d675e796294.webp'),
        portrait: asset('portraits/fuko-4246a3f97d10.webp'),
        thumb: asset('thumbs/fuko-6a442142f2d4.webp'),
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
        wallpaper: asset('hero/sakura-35fff6fc2cee.webp'),
        portrait: asset('portraits/sakura-8d002f9a511d.webp'),
        thumb: asset('thumbs/sakura-5d8a92dfbef8.webp'),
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
        tag_nagisa: '慢一点，也很温暖', tag_kyou: '雨后，紫藤正亮', tag_ryou: '把心愿交给晴空',
        tag_tomoyo: '雪落无声，步履坚定', tag_fuko: '小小的星，也会发光', tag_sakura: '风经过坡道，春天停留',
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

    const themeCss = `
      .dct-root { --dct-font-display: "Noto Serif SC", "Source Han Serif SC", "Songti SC", "STSong", "SimSun", serif; display:flex; flex-direction:column; gap:10px; }
      .dct-hint { margin:0; color:var(--dsw-alias-label-secondary); line-height:1.5; font-size:.9em; }
      .dct-shelf { display:grid; grid-template-columns:minmax(200px, 232px) minmax(0, 1fr); gap:10px; align-items:stretch; }
      .dct-current { position:relative; overflow:hidden; min-height:188px; padding:12px 100px 12px 14px; border:1px solid var(--dsw-alias-border-l2); border-radius:14px; background:var(--dsw-alias-bg-layer-2); color:var(--dsw-alias-label-primary); }
      .dct-current::before { content:""; position:absolute; left:0; top:0; bottom:0; width:3px; background:var(--dsw-alias-brand-primary); }
      .dct-current.is-native { padding-right:14px; background:var(--dsw-alias-bg-layer-1); }
      .dct-current-art { position:absolute; right:10px; top:12px; width:82px; height:110px; object-fit:contain; opacity:.96; }
      .dct-current-body { display:flex; flex-direction:column; gap:5px; }
      .dct-kicker { color:var(--dsw-alias-brand-primary); font-size:.68em; font-weight:700; letter-spacing:.12em; text-transform:uppercase; }
      .dct-current-name { margin:0; font-family:var(--dct-font-display); font-size:1.6em; font-weight:600; line-height:1.25; color:var(--dsw-alias-label-primary); }
      .dct-current-title { font-family:var(--dct-font-display); font-size:.92em; color:var(--dsw-alias-label-secondary); line-height:1.4; }
      .dct-current-motif { width:96px; color:var(--dct-route); opacity:.9; margin:2px 0; }
      .dct-current-motif svg { display:block; width:100%; height:auto; }
      .dct-current-tag { margin:0; font-size:.78em; line-height:1.45; color:var(--dsw-alias-label-tertiary); }
      .dct-routes { display:grid; grid-template-columns:repeat(2, minmax(0, 1fr)); gap:8px; align-content:start; }
      .dct-route { position:relative; display:flex; align-items:center; gap:7px; min-height:58px; padding:5px 8px 5px 10px; overflow:hidden; border:1px solid var(--dsw-alias-border-l1); border-radius:11px; background:var(--dsw-alias-bg-layer-1); color:var(--dsw-alias-label-primary); font:inherit; text-align:left; cursor:pointer; transition:background-color .16s ease, border-color .16s ease, transform .16s ease; }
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
      .dct-pill { padding:5px 10px; border:1px solid var(--dsw-alias-border-l1); border-radius:999px; background:var(--dsw-alias-bg-layer-2); color:var(--dsw-alias-label-secondary); font-size:.8em; line-height:1.2; cursor:pointer; }
      .dct-pill:hover { border-color:var(--dsw-alias-border-l3); }
      .dct-pill.is-active { border-color:var(--dsw-alias-brand-primary); background:color-mix(in srgb, var(--dsw-alias-brand-primary) 13%, var(--dsw-alias-bg-layer-2)); color:var(--dsw-alias-brand-primary); }
      .dct-next { width:100%; color:var(--dsw-alias-label-secondary); font-size:.76em; line-height:1.3; }
      .dct-native { align-self:flex-start; margin-top:2px; padding:5px 2px; border:0; border-radius:6px; background:transparent; color:var(--dsw-alias-label-secondary); font:inherit; font-size:.86em; cursor:pointer; text-decoration:underline; text-underline-offset:3px; }
      .dct-native:hover { color:var(--dsw-alias-brand-primary); }
      .dct-route-chip { display:inline-flex; align-items:center; gap:6px; padding:3px 9px; border:1px solid var(--dsw-alias-border-l2); border-radius:999px; background:var(--dsw-alias-bg-layer-1); color:var(--dsw-alias-label-secondary); font-size:.78em; line-height:1.4; white-space:nowrap; }
      .dct-route-chip svg { width:24px; height:10px; color:var(--dct-route); flex:none; }
      .dct-folio { position:absolute; inset:0; z-index:0; overflow:hidden; pointer-events:none; }
      .dct-folio .dct-rail { position:absolute; top:0; bottom:0; display:flex; align-items:center; justify-content:center; overflow:hidden; visibility:visible; }
      .dct-folio .dct-rail-left { left:12px; right:calc(50% + var(--dsh-chat-end-inset, 0px) / 2 + var(--dsh-chat-content-width, 760px) / 2 + 26px); }
      .dct-folio .dct-rail-right { right:12px; left:calc(50% - var(--dsh-chat-end-inset, 0px) / 2 + var(--dsh-chat-content-width, 760px) / 2 + 26px); }
      .dct-folio[data-compact="1"] .dct-rail { visibility:hidden; opacity:0; }
      .dct-rail::before { content:""; position:absolute; inset:0; z-index:0; background:linear-gradient(180deg, color-mix(in srgb, var(--dsw-alias-bg-base) 45%, transparent) 0%, color-mix(in srgb, var(--dsw-alias-bg-base) 12%, transparent) 26%, color-mix(in srgb, var(--dsw-alias-bg-base) 12%, transparent) 74%, color-mix(in srgb, var(--dsw-alias-bg-base) 55%, transparent) 100%); }
      .dct-rail-left::after { content:""; position:absolute; top:9%; bottom:9%; right:0; width:1px; z-index:2; background:linear-gradient(180deg, transparent, color-mix(in srgb, var(--dsw-alias-brand-primary) 35%, transparent) 24%, color-mix(in srgb, var(--dsw-alias-brand-primary) 35%, transparent) 76%, transparent); }
      .dct-rail-right::after { content:""; position:absolute; top:9%; bottom:9%; left:0; width:1px; z-index:2; background:linear-gradient(180deg, transparent, color-mix(in srgb, var(--dsw-alias-brand-primary) 35%, transparent) 24%, color-mix(in srgb, var(--dsw-alias-brand-primary) 35%, transparent) 76%, transparent); }
      .dct-rail-bg { position:absolute; inset:0; z-index:0; width:100%; height:100%; object-fit:cover; object-position:center; opacity:var(--dct-art-opacity, .24); -webkit-mask-image:linear-gradient(180deg, transparent 0%, #000 16%, #000 84%, transparent 100%); mask-image:linear-gradient(180deg, transparent 0%, #000 16%, #000 84%, transparent 100%); }
      .dct-rail-left .dct-rail-bg { opacity:calc(var(--dct-art-opacity, .24) * .62); }
      .dct-rail-particles { position:absolute; inset:0; z-index:0; overflow:hidden; }
      .dct-spine { position:relative; z-index:1; display:flex; flex-direction:column; align-items:flex-start; gap:8px; width:100%; padding:0 4px; box-sizing:border-box; color:var(--dsw-alias-label-primary); }
      .dct-spine-kicker { color:var(--dsw-alias-brand-primary); font-size:10px; font-weight:700; letter-spacing:.16em; text-transform:uppercase; }
      .dct-spine-name { margin:0; font-family:var(--dct-font-display); font-size:clamp(18px, 1.5vw, 24px); font-weight:600; line-height:1.22; white-space:nowrap; color:var(--dsw-alias-label-primary); text-shadow:0 1px 0 color-mix(in srgb, var(--dsw-alias-bg-base) 70%, transparent); }
      .dct-spine-title { font-family:var(--dct-font-display); font-size:clamp(12px, 1vw, 15px); font-weight:500; letter-spacing:.06em; line-height:1.4; color:var(--dsw-alias-label-secondary); }
      .dct-spine-motif { display:block; width:96px; height:auto; color:var(--dct-decor); opacity:.9; margin:2px 0; }
      .dct-spine-tag { margin:0; max-width:100%; color:var(--dsw-alias-label-tertiary); font-size:11px; line-height:1.55; }
      .dct-rail-no { position:absolute; left:0; bottom:18px; z-index:0; font-family:var(--dct-font-display); font-size:clamp(56px, 7vw, 112px); font-weight:600; line-height:.8; letter-spacing:-.04em; color:var(--dsw-alias-brand-primary); opacity:.11; }
      .dct-folio[data-hero="1"] .dct-spine-name { font-size:clamp(22px, 1.9vw, 28px); }
      .dct-folio[data-hero="1"] .dct-rail-no { opacity:.17; }
      .dct-folio[data-hero="1"] .dct-rail-bg { opacity:calc(var(--dct-art-opacity, .24) * 1.45); }
      .dct-plate { position:relative; z-index:1; box-sizing:border-box; width:100%; max-width:220px; padding:9px 9px 11px; border:1px solid color-mix(in srgb, var(--dsw-alias-brand-primary) 30%, var(--dsw-alias-border-l2)); border-radius:14px; background:color-mix(in srgb, var(--dsw-alias-bg-layer-2) 92%, transparent); box-shadow:0 18px 34px -24px color-mix(in srgb, var(--dsw-alias-brand-primary) 42%, transparent), inset 0 1px 0 rgba(255,255,255,.35); }
      .dct-plate::before { content:""; position:absolute; top:-1px; left:18px; width:34px; height:4px; border-radius:0 0 3px 3px; background:var(--dsw-alias-brand-primary); opacity:.8; }
      .dct-plate-head { display:flex; align-items:center; justify-content:space-between; margin:2px 0 5px; color:var(--dsw-alias-brand-primary); font-size:9px; font-weight:700; letter-spacing:.14em; text-transform:uppercase; }
      .dct-plate-art-wrap { display:flex; align-items:flex-end; justify-content:center; overflow:hidden; border-radius:9px; background:linear-gradient(180deg, transparent 0%, color-mix(in srgb, var(--dsw-alias-brand-primary) 8%, transparent) 100%); }
      .dct-plate-art { display:block; width:100%; height:auto; max-height:min(46vh, 390px); object-fit:contain; object-position:center bottom; }
      .dct-plate-motif { display:block; width:100%; height:auto; margin-top:6px; color:var(--dct-decor); opacity:.82; }
      .dct-plate-caption { margin-top:5px; color:var(--dsw-alias-label-secondary); font-family:var(--dct-font-display); font-size:13px; line-height:1.4; text-align:center; }
      .dct-sidebar-bookmark { display:inline-flex; align-items:center; justify-content:center; gap:6px; width:30px; height:30px; padding:0; border:1px solid var(--dsw-alias-border-l2); border-radius:999px; background:var(--dsw-alias-bg-layer-1); color:var(--dct-route); font:inherit; cursor:pointer; }
      .dct-sidebar-bookmark.is-wide { width:auto; padding:0 9px; border-radius:999px; }
      .dct-sidebar-bookmark:hover { border-color:var(--dsw-alias-brand-primary); background:var(--dsw-alias-card-fill-hover); }
      .dct-sidebar-bookmark:focus-visible, .dct-compact-bookmark:focus-visible { outline:2px solid var(--dsw-alias-state-business-primary); outline-offset:2px; }
      .dct-sidebar-bookmark svg { display:block; width:26px; height:11px; flex:none; color:currentColor; }
      .dct-sidebar-bookmark-label { color:var(--dsw-alias-label-secondary); font-size:11px; font-weight:500; white-space:nowrap; }
      .dct-compact-bookmark { display:flex; align-items:center; gap:6px; margin:2px auto 0; padding:3px 10px; border:1px solid var(--dsw-alias-border-l2); border-radius:999px; background:var(--dsw-alias-bg-layer-1); color:var(--dsw-alias-label-secondary); font:inherit; font-size:11px; line-height:1.4; white-space:nowrap; cursor:pointer; }
      .dct-compact-bookmark svg { display:block; width:24px; height:10px; flex:none; color:var(--dct-route); }
      .dct-compact-bookmark:hover { border-color:var(--dsw-alias-brand-primary); color:var(--dsw-alias-label-primary); }
      .dct-particle { position:absolute; display:block; pointer-events:none; opacity:0; animation-iteration-count:infinite; animation-timing-function:linear; will-change:transform, opacity; }
      .dct-particle.petal { border-radius:80% 0 80% 0; background:var(--dct-decor); animation-name:dct-fall; }
      .dct-particle.snow { border-radius:50%; background:var(--dct-decor); animation-name:dct-fall; }
      .dct-particle.rain { border-radius:99px; background:linear-gradient(180deg, transparent, var(--dct-decor)); animation-name:dct-rain; }
      .dct-particle.orb, .dct-particle.light { border-radius:50%; background:radial-gradient(circle, var(--dct-decor) 0%, transparent 72%); animation-name:dct-float; animation-timing-function:ease-in-out; }
      .dct-folio[data-paused="1"] .dct-particle { animation-play-state:paused; }
      @keyframes dct-fall { 0% { transform:translate3d(0,-10vh,0) rotate(0deg); opacity:0; } 10% { opacity:.38; } 85% { opacity:.32; } 100% { transform:translate3d(var(--dct-drift,0px),110vh,0) rotate(240deg); opacity:0; } }
      @keyframes dct-rain { 0% { transform:translate3d(0,-10vh,0); opacity:0; } 12% { opacity:.28; } 88% { opacity:.28; } 100% { transform:translate3d(-10vw,110vh,0); opacity:0; } }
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
        h('p', { className: 'dct-hint' }, props.t('hint')),
        h('div', { className: 'dct-shelf' },
          current
            ? h('div', { className: 'dct-current', style: { '--dct-route': current.decor[scheme] } },
                h('img', { className: 'dct-current-art', src: current.thumb, alt: '', 'aria-hidden': true, loading: 'lazy', decoding: 'async' }),
                h('div', { className: 'dct-current-body' },
                  h('span', { className: 'dct-kicker' }, props.t('routeLabel') + ' ' + current.no),
                  h('h4', { className: 'dct-current-name' }, props.t(current.labelKey)),
                  h('div', { className: 'dct-current-title' }, props.t(current.themeKey)),
                  h(Motif, { className: 'dct-current-motif', kind: current.motif }),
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
        h(Motif, { kind: route.motif }),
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
          const rail = node.querySelector('.dct-rail-right');
          const width = rail ? rail.getBoundingClientRect().width : 0;
          setFolioCompact(width < 88);
        };
        update();
        const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(update) : null;
        if (observer) {
          observer.observe(node);
          const rail = node.querySelector('.dct-rail-right');
          if (rail) observer.observe(rail);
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
      return h(React.Fragment, null,
        h('div', {
          ref: layerRef, className: 'dct-folio', 'aria-hidden': true, 'data-route': route.id,
          'data-hero': hero ? '1' : '0', 'data-compact': compact ? '1' : '0', 'data-paused': hidden ? '1' : '0',
          style: {
            '--dct-font-display': '"Noto Serif SC", "Source Han Serif SC", "Songti SC", "STSong", "SimSun", serif',
            '--dct-decor': route.decor[colorScheme] || route.decor.light,
            '--dct-art-opacity': colorScheme === 'dark' ? '.24' : '.28',
          },
        },
        h('div', { className: 'dct-rail dct-rail-left' },
          showArt && h('img', { className: 'dct-rail-bg', src: route.wallpaper, alt: '', loading: 'eager', decoding: 'async' }),
          showMotion && h('div', { className: 'dct-rail-particles' }, railParticles(route, 0, 3)),
          h('div', { className: 'dct-spine' },
            h('span', { className: 'dct-spine-kicker' }, kicker),
            h('h3', { className: 'dct-spine-name' }, tr(route.labelKey)),
            h('div', { className: 'dct-spine-title' }, tr(route.themeKey)),
            h(Motif, { className: 'dct-spine-motif', kind: route.motif }),
            h('p', { className: 'dct-spine-tag' }, tr(route.tagKey))),
          h('span', { className: 'dct-rail-no' }, route.no)),
        h('div', { className: 'dct-rail dct-rail-right' },
          showArt && h('img', { className: 'dct-rail-bg', src: route.wallpaper, alt: '', loading: 'eager', decoding: 'async' }),
          showMotion && h('div', { className: 'dct-rail-particles' }, railParticles(route, 3, 3)),
          h('div', { className: 'dct-plate' },
            h('div', { className: 'dct-plate-head' }, h('span', { className: 'dct-plate-kicker' }, kicker)),
            showArt && h('div', { className: 'dct-plate-art-wrap' },
              h('img', { className: 'dct-plate-art', src: route.portrait, alt: '', loading: 'eager', decoding: 'async' })),
            h(Motif, { className: 'dct-plate-motif', kind: route.motif }),
            h('div', { className: 'dct-plate-caption' }, tr(route.themeKey))))),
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
      h(Motif, { kind: route.motif }),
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
      h(Motif, { kind: route.motif }),
      h('span', null, tr('routeLabel') + ' ' + route.no + ' · ' + tr(route.themeKey)));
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
