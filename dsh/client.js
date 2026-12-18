window.__ModuleLoader__.load({
  id: '@local/dsh-clannad-theme',
  factory(require) {
    const React = require('react');
    const h = React.createElement;
    const namespace = 'dsh-clannad-theme';
    const source = '@local/dsh-clannad-theme';
    const storageKey = 'dsh.clannad-theme.preferences';
    const changeEvent = 'dsh-clannad-theme:change';
    const asset = (path) => require.asset('plugins/@local/dsh-clannad-theme/assets/' + path);

    const themes = [
      {
        id: 'nagisa', key: 'nagisa', accent: '#d96a92', particle: 'petal', quote: { zh: '团子大家族，一起走吧', en: 'Let’s walk together.' },
        wallpaper: asset('wallpapers/nagisa-37e8ff5c825f.webp'), portrait: asset('portraits/nagisa-cfc316ba0605.webp'),
        light: {
          '--dsw-alias-bg-base': '#fff9fb', '--dsw-alias-bg-layer-1': '#fff4f8',
          '--dsw-alias-bg-layer-2': '#fffafc', '--dsw-alias-bg-overlay': '#fff4f8',
          '--dsw-alias-border-l1': '#f0dce5', '--dsw-alias-border-l2': '#e5c5d3',
          '--dsw-alias-brand-primary': '#d96a92', '--dsw-alias-label-primary': '#5c3550',
          '--dsw-alias-label-secondary': '#9b6f88', '--dsw-specific-sidebar-fill': '#fff0f6',
        },
        dark: {
          '--dsw-alias-bg-base': '#201920', '--dsw-alias-bg-layer-1': '#2a2028',
          '--dsw-alias-bg-layer-2': '#342731', '--dsw-alias-bg-overlay': '#382a35',
          '--dsw-alias-border-l1': '#493342', '--dsw-alias-border-l2': '#5b3c50',
          '--dsw-alias-brand-primary': '#ee91b0', '--dsw-alias-label-primary': '#f8eaf0',
          '--dsw-alias-label-secondary': '#c99aaf', '--dsw-specific-sidebar-fill': '#251d24',
        },
      },
      {
        id: 'kyou', key: 'kyou', accent: '#9a6ab8', particle: 'rain', quote: { zh: '樱色午后，直率而明亮', en: 'A bright afternoon in cherry-blossom season.' },
        wallpaper: asset('wallpapers/kyou-edd0ee00827b.webp'), portrait: asset('portraits/kyou-c004754b002f.webp'),
        light: {
          '--dsw-alias-bg-base': '#fbf9fd', '--dsw-alias-bg-layer-1': '#f6f0fa',
          '--dsw-alias-bg-layer-2': '#fcf8ff', '--dsw-alias-bg-overlay': '#f5edfa',
          '--dsw-alias-border-l1': '#e7dced', '--dsw-alias-border-l2': '#d7c4e3',
          '--dsw-alias-brand-primary': '#9a6ab8', '--dsw-alias-label-primary': '#463259',
          '--dsw-alias-label-secondary': '#83689a', '--dsw-specific-sidebar-fill': '#f6f0fc',
        },
        dark: {
          '--dsw-alias-bg-base': '#1d1922', '--dsw-alias-bg-layer-1': '#27212e',
          '--dsw-alias-bg-layer-2': '#30283a', '--dsw-alias-bg-overlay': '#342b3e',
          '--dsw-alias-border-l1': '#44364f', '--dsw-alias-border-l2': '#59446b',
          '--dsw-alias-brand-primary': '#bf91d8', '--dsw-alias-label-primary': '#f0e9f5',
          '--dsw-alias-label-secondary': '#b7a0c8', '--dsw-specific-sidebar-fill': '#211c29',
        },
      },
      {
        id: 'ryou', key: 'ryou', accent: '#6a8ac8', particle: 'orb', quote: { zh: '温柔的预言，晴空的蓝', en: 'A gentle prophecy under a clear sky.' },
        wallpaper: asset('wallpapers/ryou-736265c4459e.webp'), portrait: asset('portraits/ryou-0dcc53be8dd2.webp'),
        light: {
          '--dsw-alias-bg-base': '#f9fbff', '--dsw-alias-bg-layer-1': '#f2f6ff',
          '--dsw-alias-bg-layer-2': '#f9fbff', '--dsw-alias-bg-overlay': '#eef4ff',
          '--dsw-alias-border-l1': '#dce5f4', '--dsw-alias-border-l2': '#c4d4ed',
          '--dsw-alias-brand-primary': '#6a8ac8', '--dsw-alias-label-primary': '#2e3a58',
          '--dsw-alias-label-secondary': '#66759c', '--dsw-specific-sidebar-fill': '#eef3fc',
        },
        dark: {
          '--dsw-alias-bg-base': '#191d27', '--dsw-alias-bg-layer-1': '#202838',
          '--dsw-alias-bg-layer-2': '#283246', '--dsw-alias-bg-overlay': '#2b354a',
          '--dsw-alias-border-l1': '#35435c', '--dsw-alias-border-l2': '#455b7e',
          '--dsw-alias-brand-primary': '#91aee8', '--dsw-alias-label-primary': '#e9effa',
          '--dsw-alias-label-secondary': '#a5b6d6', '--dsw-specific-sidebar-fill': '#1c222e',
        },
      },
      {
        id: 'tomoyo', key: 'tomoyo', accent: '#668fb5', particle: 'snow', quote: { zh: '学生会长的静静时光', en: 'A quiet hour after the bell.' },
        wallpaper: asset('wallpapers/tomoyo-07e4d621b6c5.webp'), portrait: asset('portraits/tomoyo-7538aab6f396.webp'),
        light: {
          '--dsw-alias-bg-base': '#fafbfd', '--dsw-alias-bg-layer-1': '#f6f8fa',
          '--dsw-alias-bg-layer-2': '#fafcfd', '--dsw-alias-bg-overlay': '#f1f5f7',
          '--dsw-alias-border-l1': '#e0e5ea', '--dsw-alias-border-l2': '#ccd5de',
          '--dsw-alias-brand-primary': '#668fb5', '--dsw-alias-label-primary': '#3a4450',
          '--dsw-alias-label-secondary': '#76828e', '--dsw-specific-sidebar-fill': '#f4f6f8',
        },
        dark: {
          '--dsw-alias-bg-base': '#1a1d21', '--dsw-alias-bg-layer-1': '#232a30',
          '--dsw-alias-bg-layer-2': '#2b333b', '--dsw-alias-bg-overlay': '#2e3740',
          '--dsw-alias-border-l1': '#39444d', '--dsw-alias-border-l2': '#4b5a67',
          '--dsw-alias-brand-primary': '#8fb7da', '--dsw-alias-label-primary': '#edf1f4',
          '--dsw-alias-label-secondary': '#aebbc5', '--dsw-specific-sidebar-fill': '#1e2429',
        },
      },
      {
        id: 'fuko', key: 'fuko', accent: '#4a9a6a', particle: 'light', quote: { zh: '海星与祝福的雕刻', en: 'A small star, carefully carved.' },
        wallpaper: asset('wallpapers/fuko-2b808c60a733.webp'), portrait: asset('portraits/fuko-40d62414f109.webp'),
        light: {
          '--dsw-alias-bg-base': '#f9fdf9', '--dsw-alias-bg-layer-1': '#f2faf4',
          '--dsw-alias-bg-layer-2': '#f9fdf9', '--dsw-alias-bg-overlay': '#eef9f1',
          '--dsw-alias-border-l1': '#dcebe0', '--dsw-alias-border-l2': '#c2ddcb',
          '--dsw-alias-brand-primary': '#4a9a6a', '--dsw-alias-label-primary': '#2e4a38',
          '--dsw-alias-label-secondary': '#688a76', '--dsw-specific-sidebar-fill': '#eefaf2',
        },
        dark: {
          '--dsw-alias-bg-base': '#19201c', '--dsw-alias-bg-layer-1': '#202d25',
          '--dsw-alias-bg-layer-2': '#29372e', '--dsw-alias-bg-overlay': '#2c3c32',
          '--dsw-alias-border-l1': '#354c3e', '--dsw-alias-border-l2': '#456550',
          '--dsw-alias-brand-primary': '#81c79a', '--dsw-alias-label-primary': '#e9f4ec',
          '--dsw-alias-label-secondary': '#a7c4af', '--dsw-specific-sidebar-fill': '#1c2620',
        },
      },
      {
        id: 'sakura', key: 'sakura', accent: '#d96a92', particle: 'petal', quote: { zh: '樱花坡道名场面', en: 'The slope where spring stays.' },
        wallpaper: asset('wallpapers/sakura-b236a73fd038.webp'), portrait: asset('portraits/sakura-6fb5596cd4d8.webp'),
        light: {
          '--dsw-alias-bg-base': '#fff9fb', '--dsw-alias-bg-layer-1': '#fff4f8',
          '--dsw-alias-bg-layer-2': '#fffafc', '--dsw-alias-bg-overlay': '#fff4f8',
          '--dsw-alias-border-l1': '#f0dce5', '--dsw-alias-border-l2': '#e5c5d3',
          '--dsw-alias-brand-primary': '#d96a92', '--dsw-alias-label-primary': '#5c3550',
          '--dsw-alias-label-secondary': '#9b6f88', '--dsw-specific-sidebar-fill': '#fff0f6',
        },
        dark: {
          '--dsw-alias-bg-base': '#201920', '--dsw-alias-bg-layer-1': '#2a2028',
          '--dsw-alias-bg-layer-2': '#342731', '--dsw-alias-bg-overlay': '#382a35',
          '--dsw-alias-border-l1': '#493342', '--dsw-alias-border-l2': '#5b3c50',
          '--dsw-alias-brand-primary': '#ee91b0', '--dsw-alias-label-primary': '#f8eaf0',
          '--dsw-alias-label-secondary': '#c99aaf', '--dsw-specific-sidebar-fill': '#251d24',
        },
      },
    ];

    const labels = {
      'zh-CN': {
        group: 'Clannad · 角色主题',
        hint: '选一位角色。配色会即时应用；壁纸与立绘轻柔铺在界面上，动效可独立关闭。',
        native: '还原 DSH 原生主题',
        wallpaper: '壁纸与立绘', motion: '轻量粒子动效', enabled: '已开启', disabled: '已关闭',
        rotate: '随机轮播', interval: '轮播间隔', minutes30: '30 分钟', hour1: '1 小时', nextSwitch: '下次切换',
        nagisa: '古河渚', kyou: '藤林杏', ryou: '藤林椋', tomoyo: '坂上智代', fuko: '伊吹风子', sakura: '樱花坡道',
      },
      en: {
        group: 'Clannad · characters',
        hint: 'Choose a character. Colors apply instantly; wallpaper and portrait stay subtle, and motion is optional.',
        native: 'Restore DSH theme',
        wallpaper: 'Wallpaper & portrait', motion: 'Soft particles', enabled: 'On', disabled: 'Off',
        rotate: 'Random rotation', interval: 'Switch interval', minutes30: '30 minutes', hour1: '1 hour', nextSwitch: 'Next switch',
        nagisa: 'Nagisa', kyou: 'Kyou', ryou: 'Ryou', tomoyo: 'Tomoyo', fuko: 'Fuko', sakura: 'Sakura slope',
      },
    };

    const particleCss = `
      @keyframes dct-fall { 0% { transform: translate3d(0,-8vh,0) rotate(0deg); opacity:0; } 12% { opacity:.32; } 88% { opacity:.32; } 100% { transform: translate3d(var(--dct-drift),108vh,0) rotate(300deg); opacity:0; } }
      @keyframes dct-rain { 0% { transform:translate3d(0,-8vh,0); opacity:0; } 12% { opacity:.26; } 88% { opacity:.26; } 100% { transform:translate3d(-10vw,108vh,0); opacity:0; } }
      @keyframes dct-orb { 0%,100% { transform:translate3d(0,16px,0) scale(.7); opacity:0; } 50% { transform:translate3d(0,-28px,0) scale(1); opacity:.24; } }
      .dct-particle { position:absolute; pointer-events:none; animation-iteration-count:infinite; animation-timing-function:linear; }
      .dct-particle[data-kind="petal"] { border-radius:80% 0 80% 0; background:var(--dct-accent); animation-name:dct-fall; }
      .dct-particle[data-kind="rain"] { border-radius:99px; background:linear-gradient(180deg,transparent,var(--dct-accent)); animation-name:dct-rain; }
      .dct-particle[data-kind="snow"] { border-radius:50%; background:var(--dct-accent); animation-name:dct-fall; }
      .dct-particle[data-kind="orb"], .dct-particle[data-kind="light"] { border-radius:50%; background:radial-gradient(circle,var(--dct-accent) 0%,transparent 72%); animation-name:dct-orb; animation-timing-function:ease-in-out; }
      .dct-portrait { position:fixed; right:max(18px, 3vw); bottom:0; width:min(22vw, 280px); height:min(50vh, 470px); object-fit:contain; object-position:bottom right; pointer-events:none; }
      @media (max-width: 820px) { .dct-portrait { width:min(28vw, 190px); height:min(38vh, 300px); right:10px; opacity:.10 !important; } }
      @media (max-width: 560px) { .dct-portrait { display:none !important; } }
      @media (prefers-reduced-motion: reduce) { .dct-particle { display:none !important; animation:none !important; } }
    `;

    const defaultPreferences = { theme: 'nagisa', art: true, motion: true, rotate: false, interval: 30, rotateNextAt: 0 };
    let ctxRef;
    let activeDisposer = null;
    let activeThemeId = null;
    let rotateTimer = null;
    let rotateBag = [];

    function readPreferences() {
      try {
        const parsed = JSON.parse(window.localStorage.getItem(storageKey) || '{}');
        const theme = parsed.theme === 'native' || themes.some((item) => item.id === parsed.theme) ? parsed.theme : defaultPreferences.theme;
        const interval = parsed.interval === 60 ? 60 : 30;
        const rotateNextAt = typeof parsed.rotateNextAt === 'number' && Number.isFinite(parsed.rotateNextAt) ? parsed.rotateNextAt : 0;
        return { theme, art: parsed.art !== false, motion: parsed.motion !== false, rotate: parsed.rotate === true, interval, rotateNextAt };
      } catch { return { ...defaultPreferences }; }
    }

    function writePreferences(value) {
      try { window.localStorage.setItem(storageKey, JSON.stringify(value)); } catch {}
      window.dispatchEvent(new Event(changeEvent));
    }

    function applySelection(value) {
      if (activeThemeId === value) return;
      if (value === 'native') {
        if (activeDisposer) activeDisposer();
        activeDisposer = null;
        activeThemeId = value;
        return;
      }
      const theme = themes.find((item) => item.id === value) || themes[0];
      const overrides = Object.fromEntries(Object.keys(theme.light).map((token) => [token, {
        light: theme.light[token], dark: theme.dark[token],
      }]));
      activeDisposer = ctxRef.theme.overrideTokens(source, overrides);
      activeThemeId = theme.id;
    }

    function nextThemeId(current) {
      if (!rotateBag.length) {
        rotateBag = themes.map((item) => item.id);
        for (let i = rotateBag.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          const t = rotateBag[i]; rotateBag[i] = rotateBag[j]; rotateBag[j] = t;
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

    function stopRotation() {
      if (rotateTimer === null) return;
      window.clearInterval(rotateTimer);
      rotateTimer = null;
    }

    function startRotation() {
      if (rotateTimer !== null) return;
      rotateTimer = window.setInterval(rotationTick, 15000);
    }

    function syncRotation() {
      const prefs = readPreferences();
      if (prefs.rotate) {
        if (!prefs.rotateNextAt) writePreferences({ ...prefs, rotateNextAt: Date.now() + prefs.interval * 60000 });
        startRotation();
      } else {
        stopRotation();
      }
    }

    function rotationTick() {
      if (!ctxRef) return;
      const prefs = readPreferences();
      if (!prefs.rotate) { stopRotation(); return; }
      const now = Date.now();
      if (!prefs.rotateNextAt) { writePreferences({ ...prefs, rotateNextAt: now + prefs.interval * 60000 }); return; }
      if (now < prefs.rotateNextAt) return;
      const nextId = nextThemeId(activeThemeId);
      const next = { ...prefs, theme: nextId, rotateNextAt: now + prefs.interval * 60000 };
      applySelection(nextId);
      writePreferences(next);
    }

    function ThemePalette(props) {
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
      const chooseTheme = (id) => {
        const native = id === 'native';
        const next = {
          ...preferences,
          theme: id,
          rotate: native ? false : preferences.rotate,
          rotateNextAt: native ? 0 : Date.now() + preferences.interval * 60000,
        };
        setPreferences(next);
        applySelection(id);
        writePreferences(next);
      };
      const choices = themes.map((theme) => {
        const selected = preferences.theme === theme.id;
        return h('button', {
          key: theme.id,
          type: 'button',
          'aria-pressed': selected,
          onClick: () => chooseTheme(theme.id),
          style: {
            display: 'flex', alignItems: 'center', gap: '9px', minHeight: '66px',
            padding: '7px 9px', borderRadius: '12px', cursor: 'pointer', textAlign: 'left',
            border: '1px solid ' + (selected ? 'var(--dsw-alias-brand-primary)' : 'var(--dsw-alias-border-l1)'),
            background: selected ? 'color-mix(in srgb, var(--dsw-alias-brand-primary) 8%, var(--dsw-alias-bg-layer-1))' : 'var(--dsw-alias-bg-layer-1)',
            color: 'var(--dsw-alias-label-primary)', font: 'inherit',
          },
        },
        h('img', {
          src: theme.portrait, alt: '', 'aria-hidden': true, loading: 'lazy', decoding: 'async',
          style: { width: '38px', height: '50px', flex: 'none', objectFit: 'cover', objectPosition: 'center top', borderRadius: '8px', background: 'var(--dsw-alias-bg-layer-2)' },
        }),
        h('span', { style: { minWidth: 0, lineHeight: 1.3 } },
          h('span', { style: { display: 'block', fontWeight: selected ? 600 : 500 } }, props.t(theme.key)),
          h('span', { 'aria-hidden': true, style: { display: 'block', width: '30px', height: '3px', marginTop: '6px', borderRadius: '99px', background: theme.accent, opacity: .9 } })));
      });

      const nativeSelected = preferences.theme === 'native';
      const toggle = (key, label) => h('button', {
        key, type: 'button', role: 'switch', 'aria-checked': preferences[key],
        onClick: () => {
          const next = { ...preferences, [key]: !preferences[key] };
          setPreferences(next);
          writePreferences(next);
        },
        style: {
          display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px',
          width: '100%', minHeight: '40px', padding: '7px 10px', borderRadius: '10px', cursor: 'pointer',
          border: '1px solid var(--dsw-alias-border-l1)', background: 'var(--dsw-alias-bg-layer-1)',
          color: 'var(--dsw-alias-label-primary)', font: 'inherit', textAlign: 'left',
        },
      },
      h('span', null, label),
      h('span', { style: { color: preferences[key] ? 'var(--dsw-alias-brand-primary)' : 'var(--dsw-alias-label-secondary)', fontSize: '.86em' } }, props.t(preferences[key] ? 'enabled' : 'disabled')));

      const intervalOptions = [
        { minutes: 30, label: props.t('minutes30') },
        { minutes: 60, label: props.t('hour1') },
      ];
      const nextSwitch = preferences.rotate && preferences.rotateNextAt
        ? new Date(preferences.rotateNextAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        : null;

      return h('div', null,
        h('p', { style: { margin: '0 0 12px', color: 'var(--dsw-alias-label-secondary)', lineHeight: 1.5 } }, props.t('hint')),
        h('div', { role: 'group', 'aria-label': props.t('group'), style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(138px, 1fr))', gap: '8px' } }, choices),
        h('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0,1fr))', gap: '8px', marginTop: '12px' } },
          toggle('art', props.t('wallpaper')),
          toggle('motion', props.t('motion'))),
        h('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px', flexWrap: 'wrap', marginTop: '8px', padding: '8px 10px', borderRadius: '10px', border: '1px solid var(--dsw-alias-border-l1)', background: 'var(--dsw-alias-bg-layer-1)' } },
          h('button', {
            type: 'button', role: 'switch', 'aria-checked': preferences.rotate,
            onClick: () => {
              const next = {
                ...preferences,
                rotate: !preferences.rotate,
                rotateNextAt: !preferences.rotate ? Date.now() + preferences.interval * 60000 : 0,
              };
              setPreferences(next);
              writePreferences(next);
            },
            style: {
              display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px',
              flex: '1 1 auto', minHeight: '36px', padding: '5px 0', border: 0, borderRadius: '8px',
              background: 'transparent', color: 'var(--dsw-alias-label-primary)', font: 'inherit', cursor: 'pointer', textAlign: 'left',
            },
          },
          h('span', null, props.t('rotate')),
          h('span', { style: { color: preferences.rotate ? 'var(--dsw-alias-brand-primary)' : 'var(--dsw-alias-label-secondary)', fontSize: '.86em' } }, props.t(preferences.rotate ? 'enabled' : 'disabled'))),
          h('div', { role: 'group', 'aria-label': props.t('interval'), style: { display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' } },
            intervalOptions.map((option) => {
              const active = preferences.interval === option.minutes;
              return h('button', {
                key: option.minutes, type: 'button', 'aria-pressed': active,
                onClick: () => {
                  const next = { ...preferences, interval: option.minutes, rotateNextAt: preferences.rotate ? Date.now() + option.minutes * 60000 : 0 };
                  setPreferences(next);
                  writePreferences(next);
                },
                style: {
                  padding: '5px 10px', borderRadius: '999px', cursor: 'pointer', fontSize: '.82em',
                  border: '1px solid ' + (active ? 'var(--dsw-alias-brand-primary)' : 'var(--dsw-alias-border-l1)'),
                  background: active ? 'color-mix(in srgb, var(--dsw-alias-brand-primary) 14%, var(--dsw-alias-bg-layer-2))' : 'var(--dsw-alias-bg-layer-2)',
                  color: active ? 'var(--dsw-alias-brand-primary)' : 'var(--dsw-alias-label-secondary)',
                },
              }, option.label);
            })),
          nextSwitch && h('span', { style: { width: '100%', color: 'var(--dsw-alias-label-secondary)', fontSize: '.78em' } }, props.t('nextSwitch') + ' ' + nextSwitch)),
        h('button', {
          type: 'button', 'aria-pressed': nativeSelected, onClick: () => chooseTheme('native'),
          style: {
            marginTop: '10px', padding: '6px 2px', border: 0, borderRadius: '6px', cursor: 'pointer',
            color: nativeSelected ? 'var(--dsw-alias-brand-primary)' : 'var(--dsw-alias-label-secondary)',
            background: 'transparent', font: 'inherit', textDecoration: nativeSelected ? 'underline' : 'none',
          },
        }, props.t('native')));
    }

      function ShellArtwork(props) {
      const [preferences, setPreferences] = React.useState(readPreferences);
      const colorScheme = props.useTheme((snapshot) => snapshot.active.colorScheme);
      React.useEffect(() => {
        const update = () => setPreferences(readPreferences());
        window.addEventListener(changeEvent, update);
        window.addEventListener('storage', update);
        return () => {
          window.removeEventListener(changeEvent, update);
          window.removeEventListener('storage', update);
        };
      }, []);

      const theme = themes.find((item) => item.id === preferences.theme);
      if (!theme || preferences.theme === 'native') return null;
      const particles = preferences.motion ? Array.from({ length: 8 }, (_, index) => {
        const size = 5 + (index % 3) * 2;
        return h('span', {
          key: index,
          className: 'dct-particle',
          'data-kind': theme.particle,
          style: {
            left: `${(index * 37 + 9) % 96}%`,
            top: theme.particle === 'orb' || theme.particle === 'light' ? `${(index * 29 + 16) % 78}%` : '-8vh',
            width: theme.particle === 'rain' ? '2px' : `${size}px`,
            height: theme.particle === 'rain' ? `${14 + (index % 4) * 5}px` : `${size + (theme.particle === 'petal' ? 4 : 0)}px`,
            animationDuration: `${16 + (index % 5) * 3}s`,
            animationDelay: `${-((index * 7) % 23)}s`,
            '--dct-drift': `${((index % 3) - 1) * 12}vw`,
            '--dct-accent': theme.accent,
          },
        });
      }) : null;

      return h(React.Fragment, null,
        h('style', { key: 'styles' }, particleCss),
        preferences.art && h('div', {
          key: 'wallpaper', 'aria-hidden': true,
          style: {
            position: 'fixed', inset: 0, pointerEvents: 'none',
            backgroundImage: `url("${theme.wallpaper}")`, backgroundPosition: 'center', backgroundSize: 'cover',
            opacity: colorScheme === 'dark' ? .075 : .11,
            mixBlendMode: colorScheme === 'dark' ? 'screen' : 'multiply',
          },
        }),
        preferences.art && h('img', {
          key: 'portrait', className: 'dct-portrait', src: theme.portrait, alt: '', 'aria-hidden': true,
          loading: 'lazy', decoding: 'async',
          style: {
            opacity: colorScheme === 'dark' ? .14 : .18, pointerEvents: 'none',
            WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, #000 17%, #000 100%)',
            maskImage: 'linear-gradient(to bottom, transparent 0%, #000 17%, #000 100%)',
          },
        }),
        preferences.motion && h('div', {
          key: 'particles', 'aria-hidden': true,
          style: { position: 'fixed', inset: 0, overflow: 'hidden', pointerEvents: 'none', '--dct-accent': theme.accent },
        }, particles));
    }

    return {
      inject: ['theme', 'slots', 'locale'],
      apply(ctx) {
        ctxRef = ctx;
        ctx.effect(() => {
          const cleanups = [];
          for (const [locale, dictionary] of Object.entries(labels)) {
            cleanups.push(ctx.locale.register(namespace, locale, dictionary));
          }
          const t = ctx.locale.bind(namespace);
          const initial = readPreferences();
          applySelection(initial.theme);
          if (initial.rotate && !initial.rotateNextAt) {
            writePreferences({ ...initial, rotateNextAt: Date.now() + initial.interval * 60000 });
          }
          if (initial.rotate) startRotation();
          const onExternalChange = () => {
            const prefs = readPreferences();
            if (prefs.theme !== activeThemeId) applySelection(prefs.theme);
            if (prefs.rotate) startRotation(); else stopRotation();
          };
          const onVisible = () => {
            if (document.visibilityState === 'visible') rotationTick();
          };
          window.addEventListener(changeEvent, onExternalChange);
          window.addEventListener('storage', onExternalChange);
          document.addEventListener('visibilitychange', onVisible);
          cleanups.push(ctx.slots.inject('settings.general.group', () => ctx.slots.register({
            name: 'settings.general.group', id: 'clannad-theme-palette', order: 15,
            label: () => t('group'), locale: namespace,
          }, ThemePalette)));
          cleanups.push(ctx.slots.inject('shell.overlay', () => ctx.slots.register({
            name: 'shell.overlay', id: 'clannad-theme-artwork', order: -20,
            label: () => t('group'), locale: namespace,
          }, ShellArtwork)));
          return () => {
            for (let i = cleanups.length - 1; i >= 0; i--) cleanups[i]();
            stopRotation();
            rotateBag = [];
            window.removeEventListener(changeEvent, onExternalChange);
            window.removeEventListener('storage', onExternalChange);
            document.removeEventListener('visibilitychange', onVisible);
            if (activeDisposer) activeDisposer();
            activeDisposer = null;
            activeThemeId = null;
            ctxRef = undefined;
          };
        });
      },
    };
  },
});
