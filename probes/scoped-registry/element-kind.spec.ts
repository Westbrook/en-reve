import { test, expect } from '@playwright/test';

const KIND_SYMBOL = '@en-reve/elements/kind/v1';

test.beforeEach(async ({ page }) => {
  await page.goto('/probes/scoped-registry/ownership.html');
  await page.waitForFunction(() => Boolean((window as any).ownershipTest));
});

test('overlays and tooltips enforce button vs toggle-button capability contracts on canonical names and reject impostor tags', async ({ page }) => {
  const result = await page.evaluate(async () => {
    const { definitions } = (window as any).ownershipTest;
    const defineIfMissing = (name: string, ctor: CustomElementConstructor) => {
      if (!customElements.get(name)) customElements.define(name, ctor);
    };

    // Define an impostor element with the canonical en-button tag name WITHOUT the capability symbol.
    const impostorHost = document.createElement('div');
    const supportsScoped = typeof ShadowRoot.prototype === 'object' && 'customElementRegistry' in ShadowRoot.prototype;
    let impostorRejectedByTooltip = true;
    let impostorRejectedByPopover = true;
    if (supportsScoped) {
      const reg = new CustomElementRegistry();
      reg.define('en-button', class FakeButton extends HTMLElement {});
      reg.define('en-tooltip', definitions['en-tooltip'].elementClass);
      reg.define('en-popover', definitions['en-popover'].elementClass);
      const root = (impostorHost as any).attachShadow({ mode: 'open', customElementRegistry: reg });
      root.innerHTML = `
        <en-button id="fake">Fake</en-button>
        <en-tooltip id="ftip" for="fake"><span slot="content">Nope</span></en-tooltip>
        <en-popover id="fpop" for="fake"><p>Nope</p></en-popover>
      `;
      document.body.append(impostorHost);
      await Promise.all([root.getElementById('ftip').updateComplete, root.getElementById('fpop').updateComplete]);
      const fake = root.getElementById('fake')!;
      impostorRejectedByTooltip = !fake.hasAttribute('aria-describedby');
      impostorRejectedByPopover = !fake.hasAttribute('aria-haspopup');
      impostorHost.remove();
    }

    for (const tag of ['en-button', 'en-toggle-button', 'en-tooltip', 'en-popover', 'en-dialog', 'en-menu', 'en-menu-item', 'en-toolbar']) {
      defineIfMissing(tag, definitions[tag].elementClass);
    }
    const wrap = document.createElement('div');
    wrap.innerHTML = `
      <en-toolbar id="tb" label="Tools">
        <en-button id="btn">Action</en-button>
        <en-button id="btn-dlg">Dialog</en-button>
        <en-toggle-button id="tgl">Toggle</en-toggle-button>
      </en-toolbar>
      <en-tooltip id="tip-btn" for="btn"><span slot="content">Action help</span></en-tooltip>
      <en-tooltip id="tip-tgl" for="tgl"><span slot="content">Toggle help</span></en-tooltip>
      <en-popover id="pop-btn" for="btn" label="Pop"><p>OK</p></en-popover>
      <en-popover id="pop-tgl" for="tgl" label="Pop"><p>No</p></en-popover>
      <en-dialog id="dlg-btn" for="btn-dlg" label="Dlg"><p>OK</p></en-dialog>
      <en-dialog id="dlg-tgl" for="tgl" label="Dlg"><p>No</p></en-dialog>
      <en-menu id="menu-btn" for="btn-dlg" label="Menu"><en-menu-item action="a">A</en-menu-item></en-menu>
      <en-menu id="menu-tgl" for="tgl" label="Menu"><en-menu-item action="a">A</en-menu-item></en-menu>
    `;
    document.body.append(wrap);
    await Promise.all([...wrap.querySelectorAll('*')].map(el => (el as any).updateComplete));
    await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));

    const btn = wrap.querySelector<HTMLElement>('#btn')!;
    const tgl = wrap.querySelector<HTMLElement>('#tgl')!;
    const tb = wrap.querySelector('#tb')!;
    const popBtn = wrap.querySelector('#pop-btn') as any;
    const popTgl = wrap.querySelector('#pop-tgl') as any;

    // Tooltip describes both button and toggle-button
    const btnDescribed = btn.hasAttribute('aria-describedby');
    const tglDescribed = tgl.hasAttribute('aria-describedby');

    // Toggle-button is rejected by popover/dialog/menu (no popup semantics attached)
    const tglHasPopup = tgl.hasAttribute('aria-haspopup') || tgl.hasAttribute('aria-expanded');
    const btnHasPopup = btn.hasAttribute('aria-haspopup') && btn.hasAttribute('aria-expanded');

    // Toolbar stays in roving mode (role=toolbar) rather than falling back to group
    const toolbarRole = tb.shadowRoot?.querySelector('[part="base"]')?.getAttribute('role');

    // Clicking toggle does not open pop-tgl; pop-btn opens normally via click
    tgl.click();
    await popTgl.updateComplete;
    const popTglOpened = Boolean(popTgl.open);
    btn.click();
    await popBtn.updateComplete;
    const popBtnOpened = Boolean(popBtn.open);

    wrap.remove();
    return {
      impostorRejectedByTooltip,
      impostorRejectedByPopover,
      btnDescribed,
      tglDescribed,
      btnHasPopup,
      tglHasPopup,
      toolbarRole,
      popTglOpened,
      popBtnOpened,
    };
  });

  expect(result).toEqual({
    impostorRejectedByTooltip: true,
    impostorRejectedByPopover: true,
    btnDescribed: true,
    tglDescribed: true,
    btnHasPopup: true,
    tglHasPopup: false,
    toolbarRole: 'toolbar',
    popTglOpened: false,
    popBtnOpened: true,
  });
});

test('aliased En Reve elements under arbitrary tag names preserve trigger, upgrade, and compound-control contracts', async ({ page }) => {
  const result = await page.evaluate(async () => {
    const { definitions } = (window as any).ownershipTest;
    const alias = (name: string, canonical: string, subclass = false) => {
      if (!customElements.get(name)) {
        const Base = definitions[canonical].elementClass;
        customElements.define(name, subclass ? class extends Base {} : Base);
      }
    };

    // 1. Pre-upgrade test: overlays connect BEFORE aliased button & toggle-button are defined.
    alias('x-pre-tip', 'en-tooltip');
    alias('x-pre-pop', 'en-popover');
    alias('x-pre-dlg', 'en-dialog');
    const preWrap = document.createElement('div');
    preWrap.innerHTML = `
      <x-pre-btn id="pb">Later button</x-pre-btn>
      <x-pre-tgl id="pt">Later toggle</x-pre-tgl>
      <x-pre-tip id="ptip-b" for="pb"><span slot="content">Late btn tip</span></x-pre-tip>
      <x-pre-tip id="ptip-t" for="pt"><span slot="content">Late tgl tip</span></x-pre-tip>
      <x-pre-pop id="ppop-b" for="pb" label="Pop"><p>P</p></x-pre-pop>
      <x-pre-pop id="ppop-t" for="pt" label="Pop"><p>P</p></x-pre-pop>
      <x-pre-dlg id="pdlg-b" for="pb" label="Dlg"><p>D</p></x-pre-dlg>
      <x-pre-dlg id="pdlg-t" for="pt" label="Dlg"><p>D</p></x-pre-dlg>
    `;
    document.body.append(preWrap);
    await Promise.all([...preWrap.querySelectorAll('x-pre-tip,x-pre-pop,x-pre-dlg')].map(el => (el as any).updateComplete));
    // Now define the aliased trigger classes; ChildUpgrades must wake and bind them automatically.
    alias('x-pre-btn', 'en-button', true);
    alias('x-pre-tgl', 'en-toggle-button', true);
    await customElements.whenDefined('x-pre-btn');
    await customElements.whenDefined('x-pre-tgl');
    await new Promise(r => setTimeout(r, 20));
    const pb = preWrap.querySelector('#pb')!;
    const pt = preWrap.querySelector('#pt')!;
    const preUpgrade = {
      btnTip: pb.hasAttribute('aria-describedby'),
      tglTip: pt.hasAttribute('aria-describedby'),
      btnPopup: pb.hasAttribute('aria-haspopup'),
      tglPopup: pt.hasAttribute('aria-haspopup'),
    };
    preWrap.remove();

    // 2. Aliased compound controls across all converted families.
    const pairs: Array<[string, string]> = [
      ['x-btn', 'en-button'],
      ['x-tgl', 'en-toggle-button'],
      ['x-tip', 'en-tooltip'],
      ['x-pop', 'en-popover'],
      ['x-dlg', 'en-dialog'],
      ['x-btn-group', 'en-button-group'],
      ['x-toolbar', 'en-toolbar'],
      ['x-tabs', 'en-tabs'],
      ['x-tab', 'en-tab'],
      ['x-tab-panel', 'en-tab-panel'],
      ['x-accordion', 'en-accordion'],
      ['x-accordion-item', 'en-accordion-item'],
      ['x-radio-group', 'en-radio-group'],
      ['x-radio', 'en-radio'],
      ['x-menu', 'en-menu'],
      ['x-menu-item', 'en-menu-item'],
      ['x-tree', 'en-tree'],
      ['x-tree-item', 'en-tree-item'],
      ['x-toast-region', 'en-toast-region'],
      ['x-toast', 'en-toast'],
      ['x-carousel', 'en-carousel'],
      ['x-carousel-slide', 'en-carousel-slide'],
      ['x-presence-group', 'en-presence-group'],
      ['x-presence', 'en-presence'],
      ['x-nav', 'en-navigation'],
      ['x-nav-group', 'en-navigation-group'],
      ['x-composer', 'en-chat-composer'],
      ['x-textarea', 'en-textarea'],
      ['x-swatch', 'en-swatch'],
      ['x-color-field', 'en-color-field'],
    ];
    for (const [name, canonical] of pairs) alias(name, canonical, true);

    const host = document.createElement('div');
    host.innerHTML = `
      <x-btn-group id="bg" label="Actions">
        <x-btn id="bg-a">A</x-btn>
        <x-tip for="bg-a"><span slot="content">Help A</span></x-tip>
        <x-btn-group id="bg-nested" label="Nested"><x-btn>B</x-btn></x-btn-group>
      </x-btn-group>
      <x-toolbar id="xtb" label="Aliased tools">
        <x-btn id="xtb-1">One</x-btn>
        <x-tgl id="xtb-2">Two</x-tgl>
      </x-toolbar>
      <x-tabs id="xtabs" value="first">
        <x-tab slot="tab" value="first">First</x-tab>
        <x-tab slot="tab" value="second">Second</x-tab>
        <x-tab-panel slot="panel" value="first">Panel 1</x-tab-panel>
        <x-tab-panel slot="panel" value="second">Panel 2</x-tab-panel>
      </x-tabs>
      <x-accordion id="xacc" value="a">
        <x-accordion-item value="a" label="Alpha"><p>Body A</p></x-accordion-item>
        <x-accordion-item value="b" label="Beta"><p>Body B</p></x-accordion-item>
      </x-accordion>
      <x-radio-group id="xrg" label="Pick" value="r1">
        <x-radio value="r1" label="One"></x-radio>
        <x-radio value="r2" label="Two"></x-radio>
      </x-radio-group>
      <x-menu id="xmenu" for="xtb-1" label="Menu">
        <x-menu-item id="xmi" action="open">Open</x-menu-item>
        <x-menu id="xsub" for="xmi" label="Sub"><x-menu-item action="s">Sub item</x-menu-item></x-menu>
      </x-menu>
      <x-tree id="xtree" label="Files">
        <x-tree-item value="root" label="Root">
          <x-tree-item slot="children" value="child" label="Child"></x-tree-item>
        </x-tree-item>
      </x-tree>
      <x-toast-region id="xtr" label="Alerts">
        <x-toast open duration="0">Saved</x-toast>
      </x-toast-region>
      <x-carousel id="xcar" label="Gallery">
        <x-carousel-slide label="Slide 1">One</x-carousel-slide>
        <x-carousel-slide label="Slide 2">Two</x-carousel-slide>
      </x-carousel>
      <x-presence-group id="xpg" label="Team" max="1">
        <x-presence name="Ada"></x-presence>
        <x-presence name="Grace"></x-presence>
      </x-presence-group>
      <x-nav id="xnav" label="Docs">
        <x-nav-group id="xng" label="Section">
          <a href="#here" aria-current="page">Here</a>
        </x-nav-group>
      </x-nav>
      <x-composer id="xcomp" label="Message">
        <x-textarea slot="editor" label="Prompt" value="Hello aliased"></x-textarea>
      </x-composer>
      <x-swatch id="xsw" label="Pick color" color="#2457d6"></x-swatch>
      <x-color-field id="xcf" for="xsw" label="Color" value="#2457d6"></x-color-field>
    `;
    document.body.append(host);
    (host.querySelector('#xacc') as any).value = ['a'];
    await Promise.all([...host.querySelectorAll('*')].map(el => (el as any).updateComplete));
    await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));

    const compound = {
      buttonGroupNested: host.querySelector('#bg')?.shadowRoot?.querySelector('[part="base"]')?.getAttribute('data-nested') === 'true',
      buttonGroupOverlayIgnored: !host.querySelector('x-tip')?.hasAttribute('data-en-group-item'),
      toolbarRole: host.querySelector('#xtb')?.shadowRoot?.querySelector('[part="base"]')?.getAttribute('role'),
      tabsSelectedPanelVisible: !host.querySelector('x-tab-panel[value="first"]')?.hasAttribute('hidden') && host.querySelector('x-tab-panel[value="second"]')?.hasAttribute('hidden'),
      accordionFirstOpen: (host.querySelector('x-accordion-item[value="a"]') as any)?.open === true,
      radioFirstChecked: (host.querySelector('x-radio[value="r1"]') as any)?.checked === true,
      menuOwnsItem: (host.querySelector('#xmi') as HTMLElement).getAttribute('role') === 'menuitem' || Boolean(host.querySelector('#xmi')?.shadowRoot?.querySelector('[role="menuitem"]')),
      menuSubAccepted: (host.querySelector('#xsub') as any)?.parentElement === host.querySelector('#xmenu') && (host.querySelector('#xmi') as any)?.menuHasPopup === 'menu',
      treeValid: Boolean(host.querySelector('#xtree')?.shadowRoot?.querySelector('.en-tree-error')?.hasAttribute('hidden')),
      toastRegionCount: (host.querySelector('#xtr') as any)?.querySelectorAll('x-toast').length === 1 && !host.querySelector('x-toast')?.hasAttribute('data-en-toast-queued'),
      carouselSlides: host.querySelectorAll('x-carousel-slide').length === 2 && (host.querySelector('#xcar') as any)?.index === 0,
      presenceOverflowed: host.querySelectorAll('x-presence[data-en-presence-overflow]').length === 1,
      navGroupExpanded: (host.querySelector('#xng') as any)?.open === true,
      composerAdoptedTextarea: (host.querySelector('#xcomp') as any)?.value === 'Hello aliased',
    };

    host.remove();
    return { preUpgrade, compound };
  });

  expect(result.preUpgrade).toEqual({
    btnTip: true,
    tglTip: true,
    btnPopup: true,
    tglPopup: false,
  });
  expect(result.compound).toEqual({
    buttonGroupNested: true,
    buttonGroupOverlayIgnored: true,
    toolbarRole: 'toolbar',
    tabsSelectedPanelVisible: true,
    accordionFirstOpen: true,
    radioFirstChecked: true,
    menuOwnsItem: true,
    menuSubAccepted: true,
    treeValid: true,
    toastRegionCount: true,
    carouselSlides: true,
    presenceOverflowed: true,
    navGroupExpanded: true,
    composerAdoptedTextarea: true,
  });
});

test('net-new elements declaring the Symbol.for capability protocol integrate with tooltips, popovers, dialogs, and toolbars', async ({ page }) => {
  const result = await page.evaluate(async ({ symbolKey }) => {
    const { definitions } = (window as any).ownershipTest;
    const sym = Symbol.for(symbolKey);

    for (const tag of ['en-tooltip', 'en-popover', 'en-dialog', 'en-toolbar']) {
      if (!customElements.get(tag)) customElements.define(tag, definitions[tag].elementClass);
    }

    // Standalone class that does NOT extend EnButton, only declares the capability symbol.
    class ForeignActionControl extends HTMLElement {
      connectedCallback() {
        if (!this.hasAttribute('tabindex')) this.tabIndex = 0;
        if (!this.hasAttribute('role')) this.setAttribute('role', 'button');
      }
    }
    Object.defineProperty(ForeignActionControl.prototype, sym, {
      value: Object.assign(Object.create(null), { button: true }),
    });

    class ForeignToggleControl extends HTMLElement {
      connectedCallback() {
        if (!this.hasAttribute('tabindex')) this.tabIndex = 0;
        if (!this.hasAttribute('role')) this.setAttribute('role', 'button');
      }
    }
    Object.defineProperty(ForeignToggleControl.prototype, sym, {
      value: Object.assign(Object.create(null), { button: true, 'toggle-button': true }),
    });

    if (!customElements.get('foreign-action-control')) customElements.define('foreign-action-control', ForeignActionControl);
    if (!customElements.get('foreign-toggle-control')) customElements.define('foreign-toggle-control', ForeignToggleControl);

    const wrap = document.createElement('div');
    wrap.innerHTML = `
      <en-toolbar id="ftb" label="Foreign controls">
        <foreign-action-control id="fa">Action</foreign-action-control>
        <foreign-toggle-control id="ft">Toggle</foreign-toggle-control>
      </en-toolbar>
      <en-tooltip id="ftip-a" for="fa"><span slot="content">Foreign action help</span></en-tooltip>
      <en-tooltip id="ftip-t" for="ft"><span slot="content">Foreign toggle help</span></en-tooltip>
      <en-popover id="fpop-a" for="fa" label="Pop"><p>OK</p></en-popover>
      <en-popover id="fpop-t" for="ft" label="Pop"><p>No</p></en-popover>
      <en-dialog id="fdlg-a" for="fa" label="Dlg"><p>OK</p></en-dialog>
      <en-dialog id="fdlg-t" for="ft" label="Dlg"><p>No</p></en-dialog>
    `;
    document.body.append(wrap);
    await Promise.all([...wrap.querySelectorAll('en-toolbar,en-tooltip,en-popover,en-dialog')].map(el => (el as any).updateComplete));
    await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));

    const fa = wrap.querySelector('#fa') as HTMLElement;
    const ft = wrap.querySelector('#ft') as HTMLElement;
    const ftb = wrap.querySelector('#ftb')!;
    const ftipA = wrap.querySelector('#ftip-a') as any;

    fa.focus();
    await ftipA.updateComplete;
    const tipOpenedOnFocus = Boolean(ftipA.open);

    const out = {
      toolbarRole: ftb.shadowRoot?.querySelector('[part="base"]')?.getAttribute('role'),
      foreignActionDescribed: fa.hasAttribute('aria-describedby'),
      foreignToggleDescribed: ft.hasAttribute('aria-describedby'),
      foreignActionHasPopup: fa.hasAttribute('aria-haspopup'),
      foreignToggleHasPopup: ft.hasAttribute('aria-haspopup'),
      tipOpenedOnFocus,
    };
    wrap.remove();
    return out;
  }, { symbolKey: KIND_SYMBOL });

  expect(result).toEqual({
    toolbarRole: 'toolbar',
    foreignActionDescribed: true,
    foreignToggleDescribed: true,
    foreignActionHasPopup: true,
    foreignToggleHasPopup: false,
    tipOpenedOnFocus: true,
  });
});
