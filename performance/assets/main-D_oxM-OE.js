(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();function e(e){let t=new Map,n=new Map,r=[],i=new Set,a=e=>{let r=t.get(e.tagName);if(r&&r.elementClass!==e.elementClass)throw Error(`Conflicting constructors for ${e.tagName}.`);if(t.set(e.tagName,e),i.has(e))return;i.add(e);let o=n.get(e.tagName)??new Set;n.set(e.tagName,o);for(let t of e.dependencies??[])o.add(t.tagName),a(t)};for(let t of e)a(t);let o=new Set,s=new Set,c=e=>{if(!(o.has(e)||s.has(e))){s.add(e);for(let t of n.get(e)??[])c(t);s.delete(e),o.add(e),r.push(t.get(e))}};for(let e of t.keys())c(e);return Object.freeze(r)}function t(t,n){let r=e(n),i=new Map;for(let e of r){let n=i.get(e.elementClass);if(n&&n!==e.tagName)throw Error(`One constructor cannot define both ${n} and ${e.tagName}.`);i.set(e.elementClass,e.tagName);let r=t.get(e.tagName);if(r&&r!==e.elementClass)throw Error(`A different version of ${e.tagName} is already registered.`)}for(let e of r)t.get(e.tagName)||t.define(e.tagName,e.elementClass)}function n(e,n){t(e,[n])}var r=globalThis,i=r.ShadowRoot&&(r.ShadyCSS===void 0||r.ShadyCSS.nativeShadow)&&`adoptedStyleSheets`in Document.prototype&&`replace`in CSSStyleSheet.prototype,a=Symbol(),o=new WeakMap,s=class{constructor(e,t,n){if(this._$cssResult$=!0,n!==a)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(i&&e===void 0){let n=t!==void 0&&t.length===1;n&&(e=o.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),n&&o.set(t,e))}return e}toString(){return this.cssText}},c=e=>new s(typeof e==`string`?e:e+``,void 0,a),l=(e,...t)=>new s(e.length===1?e[0]:t.reduce((t,n,r)=>t+(e=>{if(!0===e._$cssResult$)return e.cssText;if(typeof e==`number`)return e;throw Error(`Value passed to 'css' function must be a 'css' function result: `+e+`. Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.`)})(n)+e[r+1],e[0]),e,a),u=(e,t)=>{if(i)e.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let n of t){let t=document.createElement(`style`),i=r.litNonce;i!==void 0&&t.setAttribute(`nonce`,i),t.textContent=n.cssText,e.appendChild(t)}},d=i?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t=``;for(let n of e.cssRules)t+=n.cssText;return c(t)})(e):e,{is:f,defineProperty:p,getOwnPropertyDescriptor:m,getOwnPropertyNames:h,getOwnPropertySymbols:ee,getPrototypeOf:te}=Object,g=globalThis,_=g.trustedTypes,ne=_?_.emptyScript:``,re=g.reactiveElementPolyfillSupport,v=(e,t)=>e,ie={toAttribute(e,t){switch(t){case Boolean:e=e?ne:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let n=e;switch(t){case Boolean:n=e!==null;break;case Number:n=e===null?null:Number(e);break;case Object:case Array:try{n=JSON.parse(e)}catch{n=null}}return n}},ae=(e,t)=>!f(e,t),oe={attribute:!0,type:String,converter:ie,reflect:!1,useDefault:!1,hasChanged:ae};Symbol.metadata??=Symbol(`metadata`),g.litPropertyMetadata??=new WeakMap;var y=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=oe){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let n=Symbol(),r=this.getPropertyDescriptor(e,n,t);r!==void 0&&p(this.prototype,e,r)}}static getPropertyDescriptor(e,t,n){let{get:r,set:i}=m(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:r,set(t){let a=r?.call(this);i?.call(this,t),this.requestUpdate(e,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??oe}static _$Ei(){if(this.hasOwnProperty(v(`elementProperties`)))return;let e=te(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(v(`finalized`)))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(v(`properties`))){let e=this.properties,t=[...h(e),...ee(e)];for(let n of t)this.createProperty(n,e[n])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[e,n]of t)this.elementProperties.set(e,n)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let n=this._$Eu(e,t);n!==void 0&&this._$Eh.set(n,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let n=new Set(e.flat(1/0).reverse());for(let e of n)t.unshift(d(e))}else e!==void 0&&t.push(d(e));return t}static _$Eu(e,t){let n=t.attribute;return!1===n?void 0:typeof n==`string`?n:typeof e==`string`?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let n of t.keys())this.hasOwnProperty(n)&&(e.set(n,this[n]),delete this[n]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return u(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,n){this._$AK(e,n)}_$ET(e,t){let n=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,n);if(r!==void 0&&!0===n.reflect){let i=(n.converter?.toAttribute===void 0?ie:n.converter).toAttribute(t,n.type);this._$Em=e,i==null?this.removeAttribute(r):this.setAttribute(r,i),this._$Em=null}}_$AK(e,t){let n=this.constructor,r=n._$Eh.get(e);if(r!==void 0&&this._$Em!==r){let e=n.getPropertyOptions(r),i=typeof e.converter==`function`?{fromAttribute:e.converter}:e.converter?.fromAttribute===void 0?ie:e.converter;this._$Em=r;let a=i.fromAttribute(t,e.type);this[r]=a??this._$Ej?.get(r)??a,this._$Em=null}}requestUpdate(e,t,n,r=!1,i){if(e!==void 0){let a=this.constructor;if(!1===r&&(i=this[e]),n??=a.getPropertyOptions(e),!((n.hasChanged??ae)(i,t)||n.useDefault&&n.reflect&&i===this._$Ej?.get(e)&&!this.hasAttribute(a._$Eu(e,n))))return;this.C(e,t,n)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:n,reflect:r,wrapped:i},a){n&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,a??t??this[e]),!0!==i||a!==void 0)||(this._$AL.has(e)||(this.hasUpdated||n||(t=void 0),this._$AL.set(e,t)),!0===r&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[t,n]of e){let{wrapped:e}=n,r=this[t];!0!==e||this._$AL.has(t)||r===void 0||this.C(t,void 0,n,r)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};y.elementStyles=[],y.shadowRootOptions={mode:`open`},y[v(`elementProperties`)]=new Map,y[v(`finalized`)]=new Map,re?.({ReactiveElement:y}),(g.reactiveElementVersions??=[]).push(`2.1.2`);var se=globalThis,ce=e=>e,le=se.trustedTypes,ue=le?le.createPolicy(`lit-html`,{createHTML:e=>e}):void 0,de=`$lit$`,b=`lit$${Math.random().toFixed(9).slice(2)}$`,fe=`?`+b,pe=`<${fe}>`,x=document,S=()=>x.createComment(``),me=e=>e===null||typeof e!=`object`&&typeof e!=`function`,he=Array.isArray,ge=e=>he(e)||typeof e?.[Symbol.iterator]==`function`,_e=`[ 	
\f\r]`,ve=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,ye=/-->/g,be=/>/g,C=RegExp(`>|${_e}(?:([^\\s"'>=/]+)(${_e}*=${_e}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,`g`),xe=/'/g,Se=/"/g,Ce=/^(?:script|style|textarea|title)$/i,we=e=>(t,...n)=>({_$litType$:e,strings:t,values:n}),w=we(1),T=we(2),E=Symbol.for(`lit-noChange`),D=Symbol.for(`lit-nothing`),Te=new WeakMap,O=x.createTreeWalker(x,129);function Ee(e,t){if(!he(e)||!e.hasOwnProperty(`raw`))throw Error(`invalid template strings array`);return ue===void 0?t:ue.createHTML(t)}var De=(e,t)=>{let n=e.length-1,r=[],i,a=t===2?`<svg>`:t===3?`<math>`:``,o=ve;for(let t=0;t<n;t++){let n=e[t],s,c,l=-1,u=0;for(;u<n.length&&(o.lastIndex=u,c=o.exec(n),c!==null);)u=o.lastIndex,o===ve?c[1]===`!--`?o=ye:c[1]===void 0?c[2]===void 0?c[3]!==void 0&&(o=C):(Ce.test(c[2])&&(i=RegExp(`</`+c[2],`g`)),o=C):o=be:o===C?c[0]===`>`?(o=i??ve,l=-1):c[1]===void 0?l=-2:(l=o.lastIndex-c[2].length,s=c[1],o=c[3]===void 0?C:c[3]===`"`?Se:xe):o===Se||o===xe?o=C:o===ye||o===be?o=ve:(o=C,i=void 0);let d=o===C&&e[t+1].startsWith(`/>`)?` `:``;a+=o===ve?n+pe:l>=0?(r.push(s),n.slice(0,l)+de+n.slice(l)+b+d):n+b+(l===-2?t:d)}return[Ee(e,a+(e[n]||`<?>`)+(t===2?`</svg>`:t===3?`</math>`:``)),r]},Oe=class e{constructor({strings:t,_$litType$:n},r){let i;this.parts=[];let a=0,o=0,s=t.length-1,c=this.parts,[l,u]=De(t,n);if(this.el=e.createElement(l,r),O.currentNode=this.el.content,n===2||n===3){let e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;(i=O.nextNode())!==null&&c.length<s;){if(i.nodeType===1){if(i.hasAttributes())for(let e of i.getAttributeNames())if(e.endsWith(de)){let t=u[o++],n=i.getAttribute(e).split(b),r=/([.?@])?(.*)/.exec(t);c.push({type:1,index:a,name:r[2],strings:n,ctor:r[1]===`.`?je:r[1]===`?`?Me:r[1]===`@`?Ne:A}),i.removeAttribute(e)}else e.startsWith(b)&&(c.push({type:6,index:a}),i.removeAttribute(e));if(Ce.test(i.tagName)){let e=i.textContent.split(b),t=e.length-1;if(t>0){i.textContent=le?le.emptyScript:``;for(let n=0;n<t;n++)i.append(e[n],S()),O.nextNode(),c.push({type:2,index:++a});i.append(e[t],S())}}}else if(i.nodeType===8){if(i.data===fe)c.push({type:2,index:a});else{let e=-1;for(;(e=i.data.indexOf(b,e+1))!==-1;)c.push({type:7,index:a}),e+=b.length-1}}a++}}static createElement(e,t){let n=x.createElement(`template`);return n.innerHTML=e,n}};function k(e,t,n=e,r){if(t===E)return t;let i=r===void 0?n._$Cl:n._$Co?.[r],a=me(t)?void 0:t._$litDirective$;return i?.constructor!==a&&(i?._$AO?.(!1),a===void 0?i=void 0:(i=new a(e),i._$AT(e,n,r)),r===void 0?n._$Cl=i:(n._$Co??=[])[r]=i),i!==void 0&&(t=k(e,i._$AS(e,t.values),i,r)),t}var ke=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:n}=this._$AD,r=(e?.creationScope??x).importNode(t,!0);O.currentNode=r;let i=O.nextNode(),a=0,o=0,s=n[0];for(;s!==void 0;){if(a===s.index){let t;s.type===2?t=new Ae(i,i.nextSibling,this,e):s.type===1?t=new s.ctor(i,s.name,s.strings,this,e):s.type===6&&(t=new Pe(i,this,e)),this._$AV.push(t),s=n[++o]}a!==s?.index&&(i=O.nextNode(),a++)}return O.currentNode=x,r}p(e){let t=0;for(let n of this._$AV)n!==void 0&&(n.strings===void 0?n._$AI(e[t]):(n._$AI(e,n,t),t+=n.strings.length-2)),t++}},Ae=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,n,r){this.type=2,this._$AH=D,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=n,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=k(this,e,t),me(e)?e===D||e==null||e===``?(this._$AH!==D&&this._$AR(),this._$AH=D):e!==this._$AH&&e!==E&&this._(e):e._$litType$===void 0?e.nodeType===void 0?ge(e)?this.k(e):this._(e):this.T(e):this.$(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==D&&me(this._$AH)?this._$AA.nextSibling.data=e:this.T(x.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:n}=e,r=typeof n==`number`?this._$AC(e):(n.el===void 0&&(n.el=Oe.createElement(Ee(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===r)this._$AH.p(t);else{let e=new ke(r,this),n=e.u(this.options);e.p(t),this.T(n),this._$AH=e}}_$AC(e){let t=Te.get(e.strings);return t===void 0&&Te.set(e.strings,t=new Oe(e)),t}k(t){he(this._$AH)||(this._$AH=[],this._$AR());let n=this._$AH,r,i=0;for(let a of t)i===n.length?n.push(r=new e(this.O(S()),this.O(S()),this,this.options)):r=n[i],r._$AI(a),i++;i<n.length&&(this._$AR(r&&r._$AB.nextSibling,i),n.length=i)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let t=ce(e).nextSibling;ce(e).remove(),e=t}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},A=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,n,r,i){this.type=1,this._$AH=D,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=i,n.length>2||n[0]!==``||n[1]!==``?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=D}_$AI(e,t=this,n,r){let i=this.strings,a=!1;if(i===void 0)e=k(this,e,t,0),a=!me(e)||e!==this._$AH&&e!==E,a&&(this._$AH=e);else{let r=e,o,s;for(e=i[0],o=0;o<i.length-1;o++)s=k(this,r[n+o],t,o),s===E&&(s=this._$AH[o]),a||=!me(s)||s!==this._$AH[o],s===D?e=D:e!==D&&(e+=(s??``)+i[o+1]),this._$AH[o]=s}a&&!r&&this.j(e)}j(e){e===D?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??``)}},je=class extends A{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===D?void 0:e}},Me=class extends A{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==D)}},Ne=class extends A{constructor(e,t,n,r,i){super(e,t,n,r,i),this.type=5}_$AI(e,t=this){if((e=k(this,e,t,0)??D)===E)return;let n=this._$AH,r=e===D&&n!==D||e.capture!==n.capture||e.once!==n.once||e.passive!==n.passive,i=e!==D&&(n===D||r);r&&this.element.removeEventListener(this.name,this,n),i&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH==`function`?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},Pe=class{constructor(e,t,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){k(this,e)}},Fe={M:de,P:b,A:fe,C:1,L:De,R:ke,D:ge,V:k,I:Ae,H:A,N:Me,U:Ne,B:je,F:Pe},Ie=se.litHtmlPolyfillSupport;Ie?.(Oe,Ae),(se.litHtmlVersions??=[]).push(`3.3.3`);var Le=(e,t,n)=>{let r=n?.renderBefore??t,i=r._$litPart$;if(i===void 0){let e=n?.renderBefore??null;r._$litPart$=i=new Ae(t.insertBefore(S(),e),e,void 0,n??{})}return i._$AI(e),i},Re=globalThis,ze=class extends y{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=Le(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return E}};ze._$litElement$=!0,ze.finalized=!0,Re.litElementHydrateSupport?.({LitElement:ze});var Be=Re.litElementPolyfillSupport;Be?.({LitElement:ze}),(Re.litElementVersions??=[]).push(`4.2.2`);function Ve(e){return typeof e==`string`&&e.trim().length>0}function He(e){let t=e.getKey===void 0?e.key:e.getKey;if(typeof t!=`function`)throw TypeError(`Collections require a getKey function (legacy alias: key).`);return t}var Ue=`data-en-static-styles`,We=new WeakMap,Ge=new WeakMap;function Ke(e){let t=e.constructor;if(We.has(t))return We.get(t);let n=t.elementStyles,r=n.length>0&&n.every(e=>`cssText`in e&&typeof e.cssText==`string`&&!/@(?:import|namespace)\b/i.test(e.cssText))?n:null;return We.set(t,r),r}var qe=class{#e;#t=!1;#n;#r;#i;#a;#o=[];#s=``;constructor(e){this.#e=e,e.addController(this)}hostConnected(){if(this.#i&&this.#i!==this.#e.ownerDocument){this.#l();return}if(this.#t)return;let e=this.#e.shadowRoot,t=e?.firstElementChild;e&&t?.localName===`style`&&t.getAttribute(`data-en-static-styles`)===`v1`&&(this.#r=e,this.#n=t)}hostUpdated(){this.#t||(this.#t=!0,this.#e.updateComplete.then(()=>this.#c(),()=>{this.#n=void 0}))}#c(){let e=this.#r,t=this.#n;if(this.#n=void 0,!i||!e||e!==this.#e.shadowRoot||!t||t.parentNode!==e||t.getAttribute(`data-en-static-styles`)!==`v1`||!(`adoptedStyleSheets`in e)||[...e.querySelectorAll(`style, link[rel~="stylesheet" i]`)].some(e=>e!==t)||t.getAttributeNames().some(e=>e!==`data-en-static-styles`&&e!==`nonce`)||!t.sheet||t.sheet.disabled)return;let n=Ke(this.#e);if(!n)return;let r=[...e.adoptedStyleSheets];try{let t=n.map(e=>e.styleSheet);if(t.some(e=>e===void 0))return;let i=t.filter(e=>!r.includes(e));e.adoptedStyleSheets=[...i,...r],this.#o=i}catch{try{e.adoptedStyleSheets=r}catch{}return}this.#i=this.#e.ownerDocument,this.#a=n,this.#s=t.nonce,t.remove()}#l(){let e=this.#r,t=this.#a;if(!e||e!==this.#e.shadowRoot||!t)return;let n=Ge.get(t);n===void 0&&(n=t.map(e=>e.cssText).join(``),Ge.set(t,n));let r=this.#e.ownerDocument.createElement(`style`);r.setAttribute(Ue,`v1`),this.#s&&(r.nonce=this.#s),r.textContent=n,e.insertBefore(r,e.firstChild);try{e.adoptedStyleSheets=e.adoptedStyleSheets.filter(e=>!this.#o.includes(e))}catch{}this.#i=void 0,this.#a=void 0,this.#o=[]}};function Je(e){return e===`inherit`||e===`small`||e===`large`?e:`medium`}var j=class extends ze{staticStyles=new qe(this);static properties={size:{reflect:!0,useDefault:!0,noAccessor:!0,converter:{fromAttribute:Je,toAttribute:Je}}};#e=`medium`;get size(){return this.#e}set size(e){let t=this.#e,n=Je(e);this.#e=n;let r=this.getAttribute(`size`)===n?void 0:Object.assign(Object.create(this.constructor.getPropertyOptions(`size`)),{hasChanged:()=>!0});this.requestUpdate(`size`,t,r)}},Ye=Object.freeze({"--en-border-invalid-width":`2px`,"--en-border-width":`1px`,"--en-calendar-hover-opacity":`0.1`,"--en-calendar-pressed-opacity":`0.16`,"--en-palette-accent":`rgb(36 87 214 / 1)`,"--en-palette-action":`rgb(36 87 214 / 1)`,"--en-color-action":`rgb(36 87 214 / 1)`,"--en-palette-surface":`rgb(255 255 255 / 1)`,"--en-color-surface":`rgb(255 255 255 / 1)`,"--en-color-accent-border":`rgb(181.65277272 203.4391786 246.40882708 / 1)`,"--en-color-accent-subtle":`rgb(227.10943415 235.68356672 252.33563096 / 1)`,"--en-palette-emphasis":`rgb(0 0 0 / 1)`,"--en-color-action-hover":`rgb(31.04856826 77.00062118 191.430243 / 1)`,"--en-color-action-pressed":`rgb(26.20372458 67.21650774 169.34637937 / 1)`,"--en-color-action-text":`rgb(36 87 214 / 1)`,"--en-palette-boundary":`rgb(123 135 152 / 1)`,"--en-color-boundary":`rgb(123 135 152 / 1)`,"--en-color-brand":`rgb(36 87 214 / 1)`,"--en-palette-canvas":`rgb(247 248 250 / 1)`,"--en-color-canvas":`rgb(247 248 250 / 1)`,"--en-palette-danger-text":`rgb(180 35 24 / 1)`,"--en-color-danger-text":`rgb(180 35 24 / 1)`,"--en-palette-focus":`rgb(36 87 214 / 1)`,"--en-color-focus":`rgb(36 87 214 / 1)`,"--en-color-focus-halo":`rgb(36 87 214 / 1)`,"--en-palette-line":`rgb(214 220 228 / 1)`,"--en-color-line":`rgb(214 220 228 / 1)`,"--en-color-link":`rgb(36 87 214 / 1)`,"--en-palette-foreground-dark":`rgb(16 27 57 / 1)`,"--en-palette-foreground-light":`rgb(255 255 255 / 1)`,"--en-color-on-action":`rgb(255 255 255 / 1)`,"--en-color-on-brand":`rgb(255 255 255 / 1)`,"--en-color-scrim":`rgb(0 0 0 / 0.45)`,"--en-palette-selected":`rgb(231 238 255 / 1)`,"--en-color-selected":`rgb(231 238 255 / 1)`,"--en-palette-success-text":`rgb(20 108 67 / 1)`,"--en-color-success-text":`rgb(20 108 67 / 1)`,"--en-palette-surface-raised":`rgb(255 255 255 / 1)`,"--en-color-surface-raised":`rgb(255 255 255 / 1)`,"--en-palette-surface-subtle":`rgb(238 241 245 / 1)`,"--en-color-surface-subtle":`rgb(238 241 245 / 1)`,"--en-palette-text":`rgb(27 31 36 / 1)`,"--en-color-text":`rgb(27 31 36 / 1)`,"--en-palette-text-muted":`rgb(86 97 113 / 1)`,"--en-color-text-muted":`rgb(86 97 113 / 1)`,"--en-palette-warning-text":`rgb(138 75 5 / 1)`,"--en-color-warning-text":`rgb(138 75 5 / 1)`,"--en-rhythm-base":`0.25rem`,"--en-space-3":`0.75rem`,"--en-space-4":`1rem`,"--en-radius-container":`1rem`,"--en-focus-halo-width":`0px`,"--en-focus-offset":`2px`,"--en-focus-width":`2px`,"--en-space-control-inline":`0.75rem`,"--en-duration-press":`80ms`,"--en-motion-press-offset":`0px`,"--en-motion-press-scale":`1`,"--en-shadow-none":`0px 0px 0px 0px rgb(0 0 0 / 0)`,"--en-radius-control":`0.5rem`,"--en-duration-release":`80ms`,"--en-size-icon":`1.125rem`,"--en-space-12":`3rem`,"--en-space-2":`0.5rem`,"--en-space-6":`1.5rem`,"--en-size-control-min":`2.5rem`,"--en-duration-immediate":`0ms`,"--en-duration-enter":`0ms`,"--en-ease-standard":`cubic-bezier(0.2, 0, 0, 1)`,"--en-ease-enter":`cubic-bezier(0.2, 0, 0, 1)`,"--en-duration-exit":`0ms`,"--en-ease-exit":`cubic-bezier(0.2, 0, 0, 1)`,"--en-space-0-5":`0.125rem`,"--en-space-1":`0.25rem`,"--en-space-1-5":`0.375rem`,"--en-space-8":`2rem`,"--en-focus-accent-width":`0px`,"--en-size-navigation-indicator":`0px`,"--en-space-0":`0rem`,"--en-layout-panel-preferred":`20rem`,"--en-shadow-overlay":`0px 4px 16px 0px rgb(0 0 0 / 0.18)`,"--en-space-control-block":`0.375rem`,"--en-focus-inset-offset":`-2px`,"--en-font-ui-weight":`400`,"--en-font-label-strong-weight":`600`,"--en-space-actions":`0.375rem`,"--en-space-panel":`1.5rem`,"--en-size-switch-block":`1.5rem`,"--en-size-switch-inline":`2.5rem`,"--en-size-switch-thumb":`1rem`,"--en-duration-fast":`120ms`,"--en-duration-focus-enter":`0ms`,"--en-duration-focus-exit":`0ms`,"--en-duration-regular":`180ms`,"--en-duration-slow":`240ms`,"--en-duration-spin":`800ms`,"--en-ease-focus-enter":`cubic-bezier(0.2, 0, 0, 1)`,"--en-ease-focus-exit":`cubic-bezier(0.2, 0, 0, 1)`,"--en-focus-scroll-margin-block":`1rem`,"--en-focus-scroll-margin-inline":`1rem`,"--en-font-body-family":`system-ui, sans-serif`,"--en-font-body-line-height":`1.5`,"--en-font-body-size":`1rem`,"--en-size-type-scale-large":`1.125`,"--en-font-body-size-large":`1.125rem`,"--en-size-type-scale-medium":`1`,"--en-font-body-size-medium":`1rem`,"--en-size-type-scale-small":`0.9375`,"--en-font-body-size-small":`0.9375rem`,"--en-font-body-style":`normal`,"--en-font-body-tracking":`0px`,"--en-font-body-weight":`400`,"--en-font-code-family":`ui-monospace, monospace`,"--en-font-data-family":`system-ui, sans-serif`,"--en-font-data-line-height":`1.5`,"--en-font-data-size":`0.875rem`,"--en-font-data-size-large":`0.984375rem`,"--en-font-data-size-medium":`0.875rem`,"--en-font-data-size-small":`0.8203125rem`,"--en-font-data-style":`normal`,"--en-font-data-tracking":`0px`,"--en-font-data-weight":`400`,"--en-font-heading-large-family":`system-ui, sans-serif`,"--en-font-heading-large-line-height":`1.2`,"--en-font-heading-large-size":`2rem`,"--en-font-heading-large-size-large":`2.25rem`,"--en-font-heading-large-size-medium":`2rem`,"--en-font-heading-large-size-small":`1.875rem`,"--en-font-heading-large-style":`normal`,"--en-font-heading-large-tracking":`0px`,"--en-font-heading-large-weight":`600`,"--en-font-heading-medium-family":`system-ui, sans-serif`,"--en-font-heading-medium-line-height":`1.3`,"--en-font-heading-medium-size":`1.5rem`,"--en-font-heading-medium-size-large":`1.6875rem`,"--en-font-heading-medium-size-medium":`1.5rem`,"--en-font-heading-medium-size-small":`1.40625rem`,"--en-font-heading-medium-style":`normal`,"--en-font-heading-medium-tracking":`0px`,"--en-font-heading-medium-weight":`600`,"--en-font-heading-small-family":`system-ui, sans-serif`,"--en-font-heading-small-line-height":`1.4`,"--en-font-heading-small-size":`1.125rem`,"--en-font-heading-small-size-large":`1.265625rem`,"--en-font-heading-small-size-medium":`1.125rem`,"--en-font-heading-small-size-small":`1.0546875rem`,"--en-font-heading-small-style":`normal`,"--en-font-heading-small-tracking":`0px`,"--en-font-heading-small-weight":`600`,"--en-font-ui-family":`system-ui, sans-serif`,"--en-font-input-family":`system-ui, sans-serif`,"--en-font-ui-line-height":`1.5`,"--en-font-input-line-height":`1.5`,"--en-font-ui-size":`1rem`,"--en-font-input-size":`1rem`,"--en-font-input-size-large":`1.125rem`,"--en-font-input-size-medium":`1rem`,"--en-font-input-size-small":`1rem`,"--en-font-ui-style":`normal`,"--en-font-input-style":`normal`,"--en-font-ui-tracking":`0px`,"--en-font-input-tracking":`0px`,"--en-font-input-weight":`400`,"--en-font-label-strong-family":`system-ui, sans-serif`,"--en-font-label-strong-line-height":`1.5`,"--en-font-label-strong-size":`1rem`,"--en-font-label-strong-style":`normal`,"--en-font-label-strong-tracking":`0px`,"--en-font-metadata-family":`system-ui, sans-serif`,"--en-font-metadata-line-height":`1.5`,"--en-font-metadata-size":`0.8125rem`,"--en-font-metadata-size-large":`0.9140625rem`,"--en-font-metadata-size-medium":`0.8125rem`,"--en-font-metadata-size-small":`0.8125rem`,"--en-font-metadata-style":`normal`,"--en-font-metadata-tracking":`0px`,"--en-font-metadata-weight":`400`,"--en-font-ui-size-large":`1.125rem`,"--en-font-ui-size-medium":`1rem`,"--en-font-ui-size-small":`1rem`,"--en-layout-article-max":`48rem`,"--en-layout-dialog-collapse":`48rem`,"--en-layout-form-max":`28rem`,"--en-size-scale-large":`1.25`,"--en-layout-form-max-large":`35rem`,"--en-size-scale-medium":`1`,"--en-layout-form-max-medium":`28rem`,"--en-size-scale-small":`0.875`,"--en-layout-form-max-small":`24.5rem`,"--en-layout-panel-preferred-large":`25rem`,"--en-layout-panel-preferred-medium":`20rem`,"--en-layout-panel-preferred-small":`17.5rem`,"--en-layout-prose-max":`66ch`,"--en-motion-surface-offset":`0px`,"--en-motion-surface-scale":`1`,"--en-palette-on-action":`rgb(255 255 255 / 1)`,"--en-radius-choice":`2px`,"--en-radius-choice-large":`2.5px`,"--en-radius-choice-medium":`2px`,"--en-radius-choice-small":`1.75px`,"--en-radius-container-large":`1.25rem`,"--en-radius-container-medium":`1rem`,"--en-radius-container-small":`0.875rem`,"--en-radius-control-large":`0.625rem`,"--en-radius-control-medium":`0.5rem`,"--en-radius-control-small":`0.4375rem`,"--en-radius-dialog":`1.25rem`,"--en-radius-dialog-large":`1.5625rem`,"--en-radius-dialog-medium":`1.25rem`,"--en-radius-dialog-small":`1.09375rem`,"--en-radius-pill":`9999px`,"--en-shadow-dialog":`0px 12px 40px 0px rgb(0 0 0 / 0.18)`,"--en-size-avatar":`2.5rem`,"--en-size-avatar-large":`3.125rem`,"--en-size-avatar-medium":`2.5rem`,"--en-size-avatar-small":`2.1875rem`,"--en-size-choice-dot":`8px`,"--en-size-choice-dot-large":`10px`,"--en-size-choice-dot-medium":`8px`,"--en-size-choice-dot-small":`7px`,"--en-size-choice-mark-block":`10px`,"--en-size-choice-mark-block-large":`12.5px`,"--en-size-choice-mark-block-medium":`10px`,"--en-size-choice-mark-block-small":`8.75px`,"--en-size-choice-mark-inline":`6px`,"--en-size-choice-mark-inline-large":`7.5px`,"--en-size-choice-mark-inline-medium":`6px`,"--en-size-choice-mark-inline-small":`5.25px`,"--en-size-choice-mark-stroke":`2px`,"--en-size-control-large":`3.125rem`,"--en-size-control-medium":`2.5rem`,"--en-size-control-small":`2.1875rem`,"--en-size-icon-large":`1.40625rem`,"--en-size-icon-medium":`1.125rem`,"--en-size-icon-small":`0.984375rem`,"--en-size-icon-stroke":`1.5px`,"--en-size-progress":`0.5rem`,"--en-size-progress-large":`0.625rem`,"--en-size-progress-medium":`0.5rem`,"--en-size-progress-small":`0.4375rem`,"--en-size-quote-border":`2px`,"--en-size-range-length":`12rem`,"--en-size-range-track":`4px`,"--en-size-range-track-large":`5px`,"--en-size-range-track-medium":`4px`,"--en-size-range-track-small":`3.5px`,"--en-size-skeleton-line":`1rem`,"--en-size-skeleton-line-large":`1.25rem`,"--en-size-skeleton-line-medium":`1rem`,"--en-size-skeleton-line-small":`0.875rem`,"--en-size-spinner":`1.25rem`,"--en-size-spinner-large":`1.5625rem`,"--en-size-spinner-medium":`1.25rem`,"--en-size-spinner-small":`1.09375rem`,"--en-size-spinner-stroke":`2px`,"--en-size-target-min":`24px`,"--en-size-splitter":`24px`,"--en-size-splitter-large":`30px`,"--en-size-splitter-medium":`24px`,"--en-size-splitter-small":`21px`,"--en-size-swatch":`4rem`,"--en-size-swatch-large":`5rem`,"--en-size-swatch-medium":`4rem`,"--en-size-swatch-small":`3.5rem`,"--en-size-switch-block-large":`1.875rem`,"--en-size-switch-block-medium":`1.5rem`,"--en-size-switch-block-small":`1.3125rem`,"--en-size-switch-inline-large":`3.125rem`,"--en-size-switch-inline-medium":`2.5rem`,"--en-size-switch-inline-small":`2.1875rem`,"--en-size-switch-thumb-large":`1.25rem`,"--en-size-switch-thumb-medium":`1rem`,"--en-size-switch-thumb-small":`0.875rem`,"--en-size-tab-indicator":`2px`,"--en-size-target-touch":`2.75rem`,"--en-space-16":`4rem`,"--en-space-2-5":`0.625rem`,"--en-space-5":`1.25rem`,"--en-space-actions-large":`0.46875rem`,"--en-space-actions-medium":`0.375rem`,"--en-space-actions-small":`0.328125rem`,"--en-space-badge-block":`0.125rem`,"--en-space-badge-block-large":`0.15625rem`,"--en-space-badge-block-medium":`0.125rem`,"--en-space-badge-block-small":`0.109375rem`,"--en-space-badge-inline":`0.5rem`,"--en-space-badge-inline-large":`0.625rem`,"--en-space-badge-inline-medium":`0.5rem`,"--en-space-badge-inline-small":`0.4375rem`,"--en-space-control-block-large":`0.46875rem`,"--en-space-control-block-medium":`0.375rem`,"--en-space-control-block-small":`0.328125rem`,"--en-space-control-description":`0.375rem`,"--en-space-control-description-large":`0.46875rem`,"--en-space-control-description-medium":`0.375rem`,"--en-space-control-description-small":`0.328125rem`,"--en-space-control-inline-large":`0.9375rem`,"--en-space-control-inline-medium":`0.75rem`,"--en-space-control-inline-small":`0.65625rem`,"--en-space-fields":`1.5rem`,"--en-space-fields-large":`1.875rem`,"--en-space-fields-medium":`1.5rem`,"--en-space-fields-small":`1.3125rem`,"--en-space-icon-label":`0.5rem`,"--en-space-icon-label-large":`0.625rem`,"--en-space-icon-label-medium":`0.5rem`,"--en-space-icon-label-small":`0.4375rem`,"--en-space-label-control":`0.5rem`,"--en-space-label-control-large":`0.625rem`,"--en-space-label-control-medium":`0.5rem`,"--en-space-label-control-small":`0.4375rem`,"--en-space-panel-large":`1.875rem`,"--en-space-panel-medium":`1.5rem`,"--en-space-panel-small":`1.3125rem`,"--en-space-rows":`0.75rem`,"--en-space-rows-large":`0.9375rem`,"--en-space-rows-medium":`0.75rem`,"--en-space-rows-small":`0.65625rem`,"--en-space-sections":`2rem`,"--en-space-sections-large":`2.5rem`,"--en-space-sections-medium":`2rem`,"--en-space-sections-small":`1.75rem`,"--en-space-switch-inset":`0.1875rem`,"--en-space-switch-inset-large":`0.234375rem`,"--en-space-switch-inset-medium":`0.1875rem`,"--en-space-switch-inset-small":`0.1640625rem`});function Xe(e){if(!Object.hasOwn(Ye,e))throw RangeError(`Unknown token `+e);return Ye[e]}var Ze=Object.freeze([`small`,`medium`,`large`]);Object.freeze({small:.875,medium:1,large:1.25}),Object.freeze({small:.9375,medium:1,large:1.125});var Qe=Object.freeze({"size.control":`size.control-min`,"size.icon":`size.icon`,"size.avatar":`size.avatar`,"size.swatch":`size.swatch`,"size.spinner":`size.spinner`,"size.progress":`size.progress`,"size.skeleton-line":`size.skeleton-line`,"size.splitter":`size.splitter`,"size.switch-inline":`size.switch-inline`,"size.switch-block":`size.switch-block`,"size.switch-thumb":`size.switch-thumb`,"size.choice-mark-inline":`size.choice-mark-inline`,"size.choice-mark-block":`size.choice-mark-block`,"size.choice-dot":`size.choice-dot`,"size.range-track":`size.range-track`,"space.switch-inset":`space.switch-inset`,"space.control-inline":`space.control-inline`,"space.control-block":`space.control-block`,"space.panel":`space.panel`,"space.rows":`space.rows`,"space.actions":`space.actions`,"space.fields":`space.fields`,"space.sections":`space.sections`,"space.icon-label":`space.icon-label`,"space.label-control":`space.label-control`,"space.control-description":`space.control-description`,"space.badge-inline":`space.badge-inline`,"space.badge-block":`space.badge-block`,"radius.control":`radius.control`,"radius.container":`radius.container`,"radius.dialog":`radius.dialog`,"radius.choice":`radius.choice`,"layout.form-max":`layout.form-max`,"layout.panel-preferred":`layout.panel-preferred`,"font.ui.size":`font.ui.size`,"font.input.size":`font.input.size`,"font.data.size":`font.data.size`,"font.metadata.size":`font.metadata.size`,"font.body.size":`font.body.size`,"font.heading-small.size":`font.heading-small.size`,"font.heading-medium.size":`font.heading-medium.size`,"font.heading-large.size":`font.heading-large.size`}),$e=Object.freeze(Object.entries(Qe).map(([e,t])=>Object.freeze({role:`--en-${e.replaceAll(`.`,`-`)}`,base:`--en-${t.replaceAll(`.`,`-`)}`,variants:Object.freeze(Object.fromEntries(Ze.map(t=>[t,`--en-${e.replaceAll(`.`,`-`)}-${t}`])))})));function et(e){let t=Xe(e);if(!t)throw Error(`Missing stylesheet token default: ${e}`);return`var(${e}, ${t})`}var tt=new Map($e.map(({base:e,role:t})=>[e,`--_en-sized-${t.slice(5)}`]));function nt(e){let t=et(e),n=tt.get(e);return n?`var(${n}, ${t})`:t}function rt(e){return c(et(e))}function M(e){return c(nt(e))}function N(e,t){return l`var(${c(e)}, ${t})`}function P(e,t,n){return e?N(`--en-${e}-focus-${t}`,n):n}function it(e){let t=P(e.family,`width`,M(`--en-focus-width`));return{width:t,offset:P(e.family,`offset`,e.inset?l`calc(0px - ${t})`:M(`--en-focus-offset`)),color:P(e.family,`color`,M(`--en-color-focus`)),haloWidth:e.halo===!1?l`0px`:P(e.family,`halo-width`,M(`--en-focus-halo-width`)),haloColor:P(e.family,`halo-color`,M(`--en-color-focus-halo`))}}function F(e={}){let t=it(e);return l`max(0px, calc(${t.width} + ${t.offset}), ${t.haloWidth})`}var at=l`max(${F()}, ${F({family:`button`})}, ${F({family:`input`})}, ${F({family:`option`,inset:!0})}, ${F({family:`overlay`})})`;function ot(e,t={}){return l`${e} {
    scroll-margin-block: max(${M(`--en-focus-scroll-margin-block`)}, ${F(t)});
    scroll-margin-inline: max(${M(`--en-focus-scroll-margin-inline`)}, ${F(t)});
  }`}function I(e,t={}){return st(l`${e}:focus-visible`,{...t,restSelector:t.restSelector??e})}function st(e,t={}){let n=it(t),r=t.restSelector,i=r&&t.halo!==!1,a=t.baseShadow??l`0 0 0 0 transparent`,o=t.baseTransitions?l`${t.baseTransitions},`:l``;return l`
    ${r?ot(r,t):l``}
    ${i?l`${r} {
      box-shadow: 0 0 0 0 ${n.haloColor}, ${a};
      transition: ${o} box-shadow ${M(`--en-duration-focus-exit`)} ${M(`--en-ease-focus-exit`)};
    }`:l``}
    ${e} {
      outline: ${n.width} solid ${n.color};
      outline-offset: ${n.offset};
      box-shadow: 0 0 0 ${n.haloWidth} ${n.haloColor}, ${a};
      ${i?l`transition: ${o} box-shadow ${M(`--en-duration-focus-enter`)} ${M(`--en-ease-focus-enter`)};`:l``}
    }
    ${i?l`@media (prefers-reduced-motion: reduce) {
      ${r}, ${e} { transition: none; }
    }`:l``}
    @media (forced-colors: active) {
      ${e} { outline-color: Highlight; box-shadow: none; }
      ${i?l`${r}, ${e} { box-shadow: none; transition: none; }`:l``}
    }
  `}function L(e){let t=$e.filter(({role:t})=>e.cssText.includes(`var(--_en-sized-${t.slice(5)},`)).map(({role:e,variants:t})=>`--_en-sized-${e.slice(5)}: calc(${rt(t.small).cssText} * var(--_en-size-small, 0) + ${rt(t.medium).cssText} * var(--_en-size-medium, 1) + ${rt(t.large).cssText} * var(--_en-size-large, 0));`).join(`
`);return t?l`:host, .en-foundation { ${c(t)} } ${e}`:e}var ct=l`:host { display: block; min-inline-size: 0; }`,lt=l`:host { display: inline-block; vertical-align: middle; max-inline-size: 100%; }`,ut=l`:host { display: inline-flex; align-items: center; justify-content: center; color: inherit; line-height: 0; vertical-align: middle; }`,R=L(l`
  ${l`
  :host, .en-foundation { --_en-size-small: 0; --_en-size-medium: 1; --_en-size-large: 0; }
  :host([size='inherit']), .en-foundation[data-size='inherit'] { --_en-size-small: inherit; --_en-size-medium: inherit; --_en-size-large: inherit; }
  :host([size='small']), .en-foundation[data-size='small'] { --_en-size-small: 1; --_en-size-medium: 0; --_en-size-large: 0; }
  :host([size='medium']), .en-foundation[data-size='medium'] { --_en-size-small: 0; --_en-size-medium: 1; --_en-size-large: 0; }
  :host([size='large']), .en-foundation[data-size='large'] { --_en-size-small: 0; --_en-size-medium: 0; --_en-size-large: 1; }
`}
  :host, .en-foundation {
    box-sizing: border-box;
    color: ${M(`--en-color-text`)};
    font-family: ${M(`--en-font-ui-family`)};
    font-style: ${M(`--en-font-ui-style`)};
    letter-spacing: ${M(`--en-font-ui-tracking`)};
    font-size: ${M(`--en-font-ui-size`)};
    font-weight: ${M(`--en-font-ui-weight`)};
    line-height: ${M(`--en-font-ui-line-height`)};
    text-align: start;
  }
  :host *, :host *::before, :host *::after,
  .en-foundation *, .en-foundation *::before, .en-foundation *::after { box-sizing: border-box; }
  :host([hidden]), :host [hidden], .en-foundation [hidden] { display: none !important; }
  :host :where(button, input, textarea, select), .en-foundation :where(button, input, textarea, select) {
    font: inherit;
    letter-spacing: inherit;
    word-spacing: inherit;
  }
  ${ot(l`:where(:host([tabindex]), .en-foundation[tabindex]),
    :where(:host, .en-foundation) :where(button, input, textarea, select, a[href], [tabindex])`)}
  :host(:focus-visible), .en-foundation:focus-visible {
    outline: ${M(`--en-focus-width`)} solid ${M(`--en-color-focus`)};
    outline-offset: ${M(`--en-focus-offset`)};
  }
  .en-sr-only {
    position: absolute;
    inline-size: 1px;
    block-size: 1px;
    padding: 0;
    border: 0;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }
  .en-break { overflow-wrap: anywhere; }
  .en-truncate { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  @media (forced-colors: active) {
    :host, .en-foundation { color: CanvasText; }
    :host(:focus-visible), .en-foundation:focus-visible { outline-color: Highlight; }
  }
`),dt=l`
  .en-button {
    --_en-button-shadow: var(--en-button-shadow, 0 0 0 0 transparent);
    --_en-button-state-background: var(--en-button-rest-background);
    --_en-button-state-color: var(--en-button-rest-color);
    padding-inline: ${N(`--en-button-inline-padding`,N(`--en-control-inline-padding`,M(`--en-space-control-inline`)))};
    display: inline-flex;
    min-inline-size: ${M(`--en-size-target-min`)};
    align-items: center;
    justify-content: center;
    gap: ${M(`--en-space-icon-label`)};
    border-color: ${N(`--en-button-border-color`,M(`--en-color-action`))};
    border-radius: ${N(`--en-button-radius`,N(`--en-control-radius`,M(`--en-radius-control`)))};
    background: var(--_en-button-state-background, ${N(`--en-button-background`,M(`--en-color-action`))});
    color: var(--_en-button-state-color, ${N(`--en-button-color`,M(`--en-color-on-action`))});
    font-weight: ${M(`--en-font-label-strong-weight`)};
    text-align: center;
    text-decoration: none;
    white-space: normal;
    overflow-wrap: break-word;
    cursor: pointer;
    transition: background-color ${M(`--en-duration-fast`)} ${M(`--en-ease-standard`)},
      border-color ${M(`--en-duration-fast`)} ${M(`--en-ease-standard`)};
  }
  @media (hover: hover) { .en-button:where(:not(:disabled):not([aria-disabled='true']):hover) { background: var(--_en-button-state-background, ${N(`--en-button-background`,M(`--en-color-action-hover`))}); } }
  .en-button:where(:not(:disabled):not([aria-disabled='true']):active) { background: var(--_en-button-state-background, ${N(`--en-button-background`,M(`--en-color-action-pressed`))}); }
  .en-button--secondary, .en-button[data-variant='secondary'] {
    background: var(--_en-button-state-background, ${N(`--en-button-background`,M(`--en-color-surface-subtle`))});
    color: var(--_en-button-state-color, ${N(`--en-button-color`,M(`--en-color-text`))});
    border-color: ${N(`--en-button-border-color`,M(`--en-color-boundary`))};
  }
  .en-button--quiet, .en-button[data-variant='ghost'] {
    background: var(--_en-button-state-background, none);
    color: var(--_en-button-state-color, ${N(`--en-button-color`,M(`--en-color-action-text`))});
    border-color: ${N(`--en-button-border-color`,M(`--en-color-line`))};
  }
  @media (hover: hover) { :is(.en-button--secondary, .en-button--quiet, .en-button[data-variant='secondary'], .en-button[data-variant='ghost']):not(:disabled):not([aria-disabled='true']):hover {
    background: var(--_en-button-state-background, ${N(`--en-button-background`,M(`--en-color-selected`))});
  } }
  .en-button--danger, .en-button[data-variant='danger'] {
    background: var(--_en-button-state-background, ${N(`--en-button-background`,M(`--en-color-surface`))});
    color: var(--_en-button-state-color, ${N(`--en-button-color`,M(`--en-color-danger-text`))});
    border-color: ${N(`--en-button-border-color`,M(`--en-color-danger-text`))};
  }
  @media (hover: hover) { :is(.en-button--danger, .en-button[data-variant='danger']):not(:disabled):not([aria-disabled='true']):hover {
    background: var(--_en-button-state-background, ${N(`--en-button-background`,M(`--en-color-surface-subtle`))});
  } }
  /* Explicit state refinements have a shared order across variants. Clearing an
     absent state slot preserves each variant's existing broad/semantic fallback. */
  @media (hover: hover) {
    .en-button:where(:not(:disabled):not([aria-disabled='true']):hover) {
      --_en-button-state-background: var(--en-button-hover-background);
      --_en-button-state-color: var(--en-button-hover-color);
    }
  }
  .en-button:where(:not(:disabled):not([aria-disabled='true']):active) {
    --_en-button-state-background: var(--en-button-pressed-background);
    --_en-button-state-color: var(--en-button-pressed-color);
  }
  /* Held feedback is distinct on neutral variants, including no-hover pointers. */
  :is(.en-button--secondary, .en-button--quiet, .en-button--danger, .en-button[data-variant='secondary'], .en-button[data-variant='ghost'], .en-button[data-variant='danger']):not(:disabled):not([aria-disabled='true']):active {
    background: var(--en-button-pressed-background, var(--en-button-background, color-mix(in srgb, ${M(`--en-color-surface`)} 82%, currentColor)));
  }
  :is(.en-button--danger, .en-button[data-variant='danger']):not(:disabled):not([aria-disabled='true']):active {
    background: var(--en-button-pressed-background, var(--en-button-background, ${M(`--en-color-danger-text`)}));
    color: var(--en-button-pressed-color, var(--en-button-color, ${M(`--en-color-surface`)}));
  }
  .en-button:not(:disabled):not([aria-disabled='true']):active {
    --_en-button-shadow: var(--en-button-pressed-shadow, var(--en-button-shadow, 0 0 0 0 transparent));
  }
  /* Move content, never the native hit surface or focus contour. No selector
     guesses whether a button is grouped; authors opt groups out at their boundary. */
  .en-button__label, .en-button__prefix > *, .en-button__suffix > * {
    transition: scale clamp(0ms, var(--en-button-release-duration, ${M(`--en-duration-release`)}), 200ms), translate clamp(0ms, var(--en-button-release-duration, ${M(`--en-duration-release`)}), 200ms);
  }
  .en-button:not(:disabled):not([aria-disabled='true']):not([aria-haspopup]):not([aria-expanded='true']):not([data-press='none']):active :is(.en-button__label, .en-button__prefix > *, .en-button__suffix > *) {
    scale: clamp(.9, var(--en-button-pressed-scale, ${M(`--en-motion-press-scale`)}), 1);
    translate: 0 clamp(-2px, var(--en-button-pressed-offset, ${M(`--en-motion-press-offset`)}), 2px);
    transition-duration: clamp(0ms, var(--en-button-press-duration, ${M(`--en-duration-press`)}), 200ms);
  }
  :host([data-press='none']) :is(.en-button__label, .en-button__prefix > *, .en-button__suffix > *) { scale: none !important; translate: none !important; }
  @media (prefers-reduced-motion: reduce) {
    .en-button__label, .en-button__prefix > *, .en-button__suffix > * { scale: none !important; translate: none !important; transition: none !important; }
  }
  @media (forced-colors: active) {
    .en-button:not(:disabled):not([aria-disabled='true']):active { background: Highlight !important; color: HighlightText !important; }
  }
  .en-button__prefix, .en-button__suffix { display: contents; }
  .en-button__label { min-inline-size: 0; }
  .en-icon-button { padding-inline: ${M(`--en-space-2`)}; min-inline-size: max(${N(`--en-control-min-size`,M(`--en-size-control-min`))}, ${M(`--en-size-target-min`)}); }
  /* Explicit button mode; existing stepper/overlay icon recipes retain their layout. */
  .en-button[data-icon-only] {
    --_en-icon-button-side: max(var(--_en-text-control-block-size), calc(max(${N(`--en-icon-size`,M(`--en-size-icon`))}, ${M(`--en-size-spinner`)}) + 2 * ${M(`--en-space-control-block`)} + 2 * ${M(`--en-border-width`)}));
    min-inline-size: var(--_en-icon-button-side);
    min-block-size: var(--_en-icon-button-side);
    inline-size: max-content;
    aspect-ratio: 1;
    padding: ${M(`--en-space-control-block`)};
    gap: 0;
    flex-shrink: 0;
  }
  .en-button[data-icon-only] > .en-button__label {
    position: absolute;
    inline-size: 1px;
    block-size: 1px;
    padding: 0;
    margin: -1px;
    border: 0;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }
  /* Keep one visual glyph while busy. The label and slotted nodes remain intact. */
  .en-button[data-icon-only][aria-busy='true'] > :is(.en-button__prefix, .en-button__suffix) { display: none; }

`,ft=l`background-color ${M(`--en-duration-fast`)} ${M(`--en-ease-standard`)}, border-color ${M(`--en-duration-fast`)} ${M(`--en-ease-standard`)}`,pt=I(l`.en-button`,{family:`button`,baseTransitions:ft,baseShadow:l`var(--_en-button-shadow, 0 0 0 0 transparent)`}),mt=l`@media (hover: hover) { .en-button:not(:disabled):not([aria-disabled='true']):hover { background: Highlight !important; color: HighlightText !important; } }`,ht=l`
  ${pt}
  ${I(l`.en-accordion-trigger`,{family:`button`})}
  ${I(l`:where(.en-input, .en-textarea, .en-select, .en-color-control)`,{family:`input`})}
  ${I(l`.en-option`,{family:`option`})}
  ${I(l`:where(.en-link, .en-control:not(.en-color-control), .en-checkbox, .en-radio, .en-switch,
    .en-range, .en-tab, .en-split-separator, .en-rating-item)`)}
`,gt=it({family:`input`}),_t=l`
  .en-field-focus-frame {
    position: relative;
    min-inline-size: 0;
    --_en-field-focus-accent-width: ${N(`--en-input-focus-accent-width`,M(`--en-focus-accent-width`))};
  }
  .en-field-focus-frame:not(.en-number-group) { display: grid; }
  .en-field-focus-frame > :is(input, textarea) { display: block; }
  .en-field-focus-frame::after {
    content: '';
    position: absolute;
    pointer-events: none;
    inset-inline: 0;
    inset-block-end: 0;
    box-sizing: border-box;
    block-size: max(var(--_en-field-focus-accent-width), ${N(`--en-control-radius`,M(`--en-radius-control`))});
    border-end-start-radius: ${N(`--en-control-radius`,M(`--en-radius-control`))};
    border-end-end-radius: ${N(`--en-control-radius`,M(`--en-radius-control`))};
    border-block-end: var(--_en-field-focus-accent-width) solid ${N(`--en-input-focus-accent-color`,M(`--en-color-focus`))};
    clip-path: inset(calc(100% - var(--_en-field-focus-accent-width)) 0 0 0);
    transform: scaleX(0);
    transform-origin: center;
    transition: transform ${M(`--en-duration-focus-exit`)} ${M(`--en-ease-focus-exit`)};
  }
  .en-number-group.en-field-focus-frame {
    box-shadow: 0 0 0 0 ${gt.haloColor};
    transition: box-shadow ${M(`--en-duration-focus-exit`)} ${M(`--en-ease-focus-exit`)};
  }
  .en-number-group.en-field-focus-frame:focus-within {
    box-shadow: 0 0 0 ${gt.haloWidth} ${gt.haloColor};
    transition-duration: ${M(`--en-duration-focus-enter`)};
    transition-timing-function: ${M(`--en-ease-focus-enter`)};
  }
  .en-field-focus-frame:focus-within::after {
    transform: scaleX(1);
    transition-duration: ${M(`--en-duration-focus-enter`)};
    transition-timing-function: ${M(`--en-ease-focus-enter`)};
  }
  @media (prefers-reduced-motion: reduce) {
    .en-field-focus-frame::after, .en-field-focus-frame:focus-within::after,
    .en-number-group.en-field-focus-frame, .en-number-group.en-field-focus-frame:focus-within { transition: none; }
  }
  @media (forced-colors: active) {
    .en-field-focus-frame::after, .en-field-focus-frame:focus-within::after { border-block-end-color: Highlight; transition: none; }
    .en-number-group.en-field-focus-frame, .en-number-group.en-field-focus-frame:focus-within { box-shadow: none; transition: none; }
  }
`,vt=L(l`
	:host {
		display: block;
		min-inline-size: 0;
		--_en-table-font-size: ${M(`--en-font-data-size`)};
		--_en-table-cell-padding-block: ${M(`--en-space-rows`)};
		--_en-table-cell-padding-inline: ${M(`--en-space-control-inline`)};
	}
	.en-table {
		min-inline-size: 0;
		border: ${M(`--en-border-width`)} solid ${N(`--en-table-border-color`,M(`--en-color-line`))};
		border-radius: ${N(`--en-table-radius`,M(`--en-radius-container`))};
		background: ${N(`--en-table-background`,M(`--en-color-surface`))};
		color: ${N(`--en-table-color`,M(`--en-color-text`))};
	}
	.en-table__viewport {
		position: relative;
		min-inline-size: 0;
		max-inline-size: 100%;
		overflow: auto;
		border-radius: inherit;
		scroll-padding-block-start: calc(var(--_en-table-sticky-start, 0px) + ${M(`--en-focus-scroll-margin-block`)});
		scroll-padding-block-end: calc(var(--_en-table-sticky-end, 0px) + ${M(`--en-focus-scroll-margin-block`)});
	}
	@media print {
		.en-table__viewport { overflow: visible; max-block-size: none !important; }
	}
	${I(l`.en-table__viewport`)}
	@media (forced-colors: active) {
		.en-table { border-color: CanvasText; background: Canvas; color: CanvasText; }
	}
`),yt=L(l`
	:where(en-table > table) {
		box-sizing: border-box;
		inline-size: 100%;
		border-collapse: separate;
		border-spacing: 0;
		font-family: ${M(`--en-font-data-family`)};
		font-weight: ${M(`--en-font-data-weight`)};
		font-size: var(--_en-table-font-size, ${M(`--en-font-data-size`)});
		line-height: ${M(`--en-font-data-line-height`)};
		background: ${N(`--en-table-background`,M(`--en-color-surface`))};
		color: ${N(`--en-table-color`,M(`--en-color-text`))};
	}
	:where(en-table > table > caption) {
		padding: ${N(`--en-table-cell-block-padding`,l`var(--_en-table-cell-padding-block, ${M(`--en-space-rows`)})`)} ${N(`--en-table-cell-inline-padding`,l`var(--_en-table-cell-padding-inline, ${M(`--en-space-control-inline`)})`)};
		text-align: start;
		font-weight: ${M(`--en-font-label-strong-weight`)};
	}
	:where(en-table > table > :is(thead, tbody, tfoot) > tr > :is(th, td), en-table > table > tr > :is(th, td)) {
		box-sizing: border-box;
		padding: ${N(`--en-table-cell-block-padding`,l`var(--_en-table-cell-padding-block, ${M(`--en-space-rows`)})`)} ${N(`--en-table-cell-inline-padding`,l`var(--_en-table-cell-padding-inline, ${M(`--en-space-control-inline`)})`)};
		border-block-start: ${M(`--en-border-width`)} solid ${N(`--en-table-border-color`,M(`--en-color-line`))};
		text-align: start;
		vertical-align: middle;
	}
	/* The data facade marks its generated leading selection cells explicitly. */
	:where(en-table[data-en-sticky-selection] > table > :is(thead, tbody) > tr > .en-table-selection) {
		position: sticky;
		inset-inline-start: 0;
		z-index: 1;
		background: ${N(`--en-table-background`,M(`--en-color-surface`))};
	}
	:where(en-table[data-en-sticky-selection] > table > :is(thead, tbody) > tr > .en-table-selection)::before {
		content: '';
		position: absolute;
		inset-block: 0;
		inset-inline-end: 0;
		inline-size: ${M(`--en-border-width`)};
		background: ${N(`--en-table-border-color`,M(`--en-color-line`))};
		pointer-events: none;
	}
	:where(en-table > table > thead > tr > th) {
		background: ${N(`--en-table-header-background`,M(`--en-color-surface-subtle`))};
		color: ${N(`--en-table-header-color`,M(`--en-color-text`))};
		font-weight: ${M(`--en-font-label-strong-weight`)};
	}
	/* Sticky row groups retain multi-row header geometry and native table semantics. */
	:where(en-table:not([sticky="none"]):not([sticky="footer"]):not([data-en-table-scroll-header]) > table > thead) {
		position: sticky;
		inset-block-start: var(--_en-table-sticky-caption-height, 0px);
		z-index: 2;
		background: ${N(`--en-table-header-background`,M(`--en-color-surface-subtle`))};
	}
	:where(en-table:is([sticky="footer"], [sticky="both"]):not([data-en-table-scroll-footer]) > table > tfoot) {
		position: sticky;
		inset-block-end: 0;
		z-index: 2;
		background: ${N(`--en-table-footer-background`,N(`--en-table-background`,M(`--en-color-surface`)))};
		color: ${N(`--en-table-footer-color`,N(`--en-table-color`,M(`--en-color-text`)))};
	}
	/* Before measurement the caption scrolls normally, preventing SSR overlap. */
	:where(en-table[sticky-caption][data-en-sticky-caption-ready] > table > caption) {
		position: sticky;
		inset-block-start: 0;
		z-index: 3;
		background: ${N(`--en-table-background`,M(`--en-color-surface`))};
	}
	:where(en-table > table > :is(thead, tfoot):focus-within) { z-index: 4; }
	@media print {
		:where(en-table > table > :is(thead, tfoot, caption)) { position: static !important; }
		:where(en-table[data-en-sticky-selection] > table > :is(thead, tbody) > tr > .en-table-selection) { position: static !important; }
		:where(en-table[data-en-sticky-selection] > table > :is(thead, tbody) > tr > .en-table-selection)::before,
		:where(en-table > table > tbody > tr[data-selected] > :is(th, td):first-child)::after { display: none; }
	}
	:where(en-table > table > tbody > tr > th) { font-weight: ${M(`--en-font-label-strong-weight`)}; }
	@media (hover: hover) {
		:where(en-table > table > tbody > tr:hover > :is(th, td)) {
			background: ${N(`--en-table-row-hover-background`,M(`--en-color-surface-subtle`))};
		}
	}
	/* Selected paint takes precedence over hover and never changes row geometry. */
	:where(en-table > table > tbody > tr[data-selected] > :is(th, td)) {
		background: ${N(`--en-table-row-selected-background`,M(`--en-color-selected`))};
		color: ${N(`--en-table-row-selected-color`,M(`--en-color-text`))};
	}
	:where(en-table > table > tbody > tr[data-selected] > :is(th, td):first-child:not(.en-table-selection)) { position: relative; }
	:where(en-table > table > tbody > tr[data-selected] > :is(th, td):first-child)::after {
		content: '';
		position: absolute;
		inset-inline-start: 0;
		inset-block: 0;
		inline-size: 3px;
		background: ${N(`--en-table-row-selected-indicator-color`,M(`--en-color-action`))};
		pointer-events: none;
	}
	:where(en-table:not([data-en-sticky-selection]) > table > tbody > tr[data-selected] > .en-table-selection:first-child) { position: relative; }
	@media (forced-colors: active) {
		:where(en-table > table), :where(en-table > table > :is(thead, tfoot, caption)), :where(en-table > table > thead > tr > th) { background: Canvas; color: CanvasText; }
		:where(en-table > table > :is(thead, tbody, tfoot) > tr > :is(th, td)) { border-color: CanvasText; }
		:where(en-table[data-en-sticky-selection] > table > tbody > tr > .en-table-selection) { background: Canvas; }
		:where(en-table[data-en-sticky-selection] > table > :is(thead, tbody) > tr > .en-table-selection)::before { background: CanvasText; }
		:where(en-table > table > tbody > tr[data-selected] > :is(th, td)) { background: Highlight; color: HighlightText; }
		:where(en-table > table > tbody > tr[data-selected] > :is(th, td):first-child)::after { background: HighlightText; }
	}
`),bt=Object.defineProperty,xt=(e,t,n)=>t in e?bt(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n,St=(e,t,n)=>(xt(e,typeof t==`symbol`?t:t+``,n),n),Ct=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},wt=(e,t)=>{if(Object(t)!==t)throw TypeError(`Cannot use the "in" operator on this value`);return e.has(t)},Tt=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},Et=(e,t,n)=>(Ct(e,t,`access private method`),n);function Dt(e,t){return Object.is(e,t)}var z=null,B=!1,Ot=1,kt=Symbol(`SIGNAL`);function V(e){let t=z;return z=e,t}function At(){return z}function jt(){return B}var Mt={version:0,lastCleanEpoch:0,dirty:!1,producerNode:void 0,producerLastReadVersion:void 0,producerIndexOfThis:void 0,nextProducerIndex:0,liveConsumerNode:void 0,liveConsumerIndexOfThis:void 0,consumerAllowSignalWrites:!1,consumerIsAlwaysLive:!1,producerMustRecompute:()=>!1,producerRecomputeValue:()=>{},consumerMarkedDirty:()=>{},consumerOnSignalRead:()=>{}};function Nt(e){if(B)throw Error(typeof ngDevMode<`u`&&ngDevMode?`Assertion error: signal read during notification phase`:``);if(z===null)return;z.consumerOnSignalRead(e);let t=z.nextProducerIndex++;if(H(z),t<z.producerNode.length&&z.producerNode[t]!==e&&Wt(z)){let e=z.producerNode[t];Ut(e,z.producerIndexOfThis[t])}z.producerNode[t]!==e&&(z.producerNode[t]=e,z.producerIndexOfThis[t]=Wt(z)?Ht(e,z,t):0),z.producerLastReadVersion[t]=e.version}function Pt(){Ot++}function Ft(e){if(e.dirty||e.lastCleanEpoch!==Ot){if(!e.producerMustRecompute(e)&&!Vt(e)){e.dirty=!1,e.lastCleanEpoch=Ot;return}e.producerRecomputeValue(e),e.dirty=!1,e.lastCleanEpoch=Ot}}function It(e){if(e.liveConsumerNode===void 0)return;let t=B;B=!0;try{for(let t of e.liveConsumerNode)t.dirty||Rt(t)}finally{B=t}}function Lt(){return z?.consumerAllowSignalWrites!==!1}function Rt(e){var t;e.dirty=!0,It(e),(t=e.consumerMarkedDirty)==null||t.call(e.wrapper??e)}function zt(e){return e&&(e.nextProducerIndex=0),V(e)}function Bt(e,t){if(V(t),e&&e.producerNode!==void 0&&e.producerIndexOfThis!==void 0&&e.producerLastReadVersion!==void 0){if(Wt(e))for(let t=e.nextProducerIndex;t<e.producerNode.length;t++)Ut(e.producerNode[t],e.producerIndexOfThis[t]);for(;e.producerNode.length>e.nextProducerIndex;)e.producerNode.pop(),e.producerLastReadVersion.pop(),e.producerIndexOfThis.pop()}}function Vt(e){H(e);for(let t=0;t<e.producerNode.length;t++){let n=e.producerNode[t],r=e.producerLastReadVersion[t];if(r!==n.version||(Ft(n),r!==n.version))return!0}return!1}function Ht(e,t,n){var r;if(Gt(e),H(e),e.liveConsumerNode.length===0){(r=e.watched)==null||r.call(e.wrapper);for(let t=0;t<e.producerNode.length;t++)e.producerIndexOfThis[t]=Ht(e.producerNode[t],e,t)}return e.liveConsumerIndexOfThis.push(n),e.liveConsumerNode.push(t)-1}function Ut(e,t){var n;if(Gt(e),H(e),typeof ngDevMode<`u`&&ngDevMode&&t>=e.liveConsumerNode.length)throw Error(`Assertion error: active consumer index ${t} is out of bounds of ${e.liveConsumerNode.length} consumers)`);if(e.liveConsumerNode.length===1){(n=e.unwatched)==null||n.call(e.wrapper);for(let t=0;t<e.producerNode.length;t++)Ut(e.producerNode[t],e.producerIndexOfThis[t])}let r=e.liveConsumerNode.length-1;if(e.liveConsumerNode[t]=e.liveConsumerNode[r],e.liveConsumerIndexOfThis[t]=e.liveConsumerIndexOfThis[r],e.liveConsumerNode.length--,e.liveConsumerIndexOfThis.length--,t<e.liveConsumerNode.length){let n=e.liveConsumerIndexOfThis[t],r=e.liveConsumerNode[t];H(r),r.producerIndexOfThis[n]=t}}function Wt(e){return e.consumerIsAlwaysLive||(e?.liveConsumerNode?.length??0)>0}function H(e){e.producerNode??=[],e.producerIndexOfThis??=[],e.producerLastReadVersion??=[]}function Gt(e){e.liveConsumerNode??=[],e.liveConsumerIndexOfThis??=[]}function Kt(e){if(Ft(e),Nt(e),e.value===Xt)throw e.error;return e.value}function qt(e){let t=Object.create(Zt);t.computation=e;let n=()=>Kt(t);return n[kt]=t,n}var Jt=Symbol(`UNSET`),Yt=Symbol(`COMPUTING`),Xt=Symbol(`ERRORED`),Zt={...Mt,value:Jt,dirty:!0,error:null,equal:Dt,producerMustRecompute(e){return e.value===Jt||e.value===Yt},producerRecomputeValue(e){if(e.value===Yt)throw Error(`Detected cycle in computations.`);let t=e.value;e.value=Yt;let n=zt(e),r,i=!1;try{r=e.computation.call(e.wrapper),i=t!==Jt&&t!==Xt&&e.equal.call(e.wrapper,t,r)}catch(t){r=Xt,e.error=t}finally{Bt(e,n)}if(i){e.value=t;return}e.value=r,e.version++}};function Qt(){throw Error()}var $t=Qt;function en(){$t()}function tn(e){let t=Object.create(an);t.value=e;let n=()=>(Nt(t),t.value);return n[kt]=t,n}function nn(){return Nt(this),this.value}function rn(e,t){Lt()||en(),e.equal.call(e.wrapper,e.value,t)||(e.value=t,on(e))}var an={...Mt,equal:Dt,value:void 0};function on(e){e.version++,Pt(),It(e)}var U=Symbol(`node`),W;(e=>{var t,n,r,i;class a{constructor(r,i={}){Tt(this,n),St(this,t);let a=tn(r)[kt];if(this[U]=a,a.wrapper=this,i){let t=i.equals;t&&(a.equal=t),a.watched=i[e.subtle.watched],a.unwatched=i[e.subtle.unwatched]}}get(){if(!(0,e.isState)(this))throw TypeError(`Wrong receiver type for Signal.State.prototype.get`);return nn.call(this[U])}set(t){if(!(0,e.isState)(this))throw TypeError(`Wrong receiver type for Signal.State.prototype.set`);if(jt())throw Error(`Writes to signals not permitted during Watcher callback`);let n=this[U];rn(n,t)}}t=U,n=new WeakSet,e.isState=e=>typeof e==`object`&&wt(n,e),e.State=a;class o{constructor(t,n){Tt(this,i),St(this,r);let a=qt(t)[kt];if(a.consumerAllowSignalWrites=!0,this[U]=a,a.wrapper=this,n){let t=n.equals;t&&(a.equal=t),a.watched=n[e.subtle.watched],a.unwatched=n[e.subtle.unwatched]}}get(){if(!(0,e.isComputed)(this))throw TypeError(`Wrong receiver type for Signal.Computed.prototype.get`);return Kt(this[U])}}r=U,i=new WeakSet,e.isComputed=e=>typeof e==`object`&&wt(i,e),e.Computed=o,(t=>{var n,r,i,a;function o(e){let t,n=null;try{n=V(null),t=e()}finally{V(n)}return t}t.untrack=o;function s(t){if(!(0,e.isComputed)(t)&&!(0,e.isWatcher)(t))throw TypeError(`Called introspectSources without a Computed or Watcher argument`);return t[U].producerNode?.map(e=>e.wrapper)??[]}t.introspectSources=s;function c(t){if(!(0,e.isComputed)(t)&&!(0,e.isState)(t))throw TypeError(`Called introspectSinks without a Signal argument`);return t[U].liveConsumerNode?.map(e=>e.wrapper)??[]}t.introspectSinks=c;function l(t){if(!(0,e.isComputed)(t)&&!(0,e.isState)(t))throw TypeError(`Called hasSinks without a Signal argument`);let n=t[U].liveConsumerNode;return n?n.length>0:!1}t.hasSinks=l;function u(t){if(!(0,e.isComputed)(t)&&!(0,e.isWatcher)(t))throw TypeError(`Called hasSources without a Computed or Watcher argument`);let n=t[U].producerNode;return n?n.length>0:!1}t.hasSources=u;class d{constructor(e){Tt(this,r),Tt(this,i),St(this,n);let t=Object.create(Mt);t.wrapper=this,t.consumerMarkedDirty=e,t.consumerIsAlwaysLive=!0,t.consumerAllowSignalWrites=!1,t.producerNode=[],this[U]=t}watch(...t){if(!(0,e.isWatcher)(this))throw TypeError(`Called unwatch without Watcher receiver`);Et(this,i,a).call(this,t);let n=this[U];n.dirty=!1;let r=V(n);for(let e of t)Nt(e[U]);V(r)}unwatch(...t){if(!(0,e.isWatcher)(this))throw TypeError(`Called unwatch without Watcher receiver`);Et(this,i,a).call(this,t);let n=this[U];H(n);for(let e=n.producerNode.length-1;e>=0;e--)if(t.includes(n.producerNode[e].wrapper)){Ut(n.producerNode[e],n.producerIndexOfThis[e]);let t=n.producerNode.length-1;if(n.producerNode[e]=n.producerNode[t],n.producerIndexOfThis[e]=n.producerIndexOfThis[t],n.producerNode.length--,n.producerIndexOfThis.length--,n.nextProducerIndex--,e<n.producerNode.length){let t=n.producerIndexOfThis[e],r=n.producerNode[e];Gt(r),r.liveConsumerIndexOfThis[t]=e}}}getPending(){if(!(0,e.isWatcher)(this))throw TypeError(`Called getPending without Watcher receiver`);return this[U].producerNode.filter(e=>e.dirty).map(e=>e.wrapper)}}n=U,r=new WeakSet,i=new WeakSet,a=function(t){for(let n of t)if(!(0,e.isComputed)(n)&&!(0,e.isState)(n))throw TypeError(`Called watch/unwatch without a Computed or State argument`)},e.isWatcher=e=>wt(r,e),t.Watcher=d;function f(){return At()?.wrapper}t.currentComputed=f,t.watched=Symbol(`watched`),t.unwatched=Symbol(`unwatched`)})(e.subtle||={})})(W||={});function sn(e,t){if(!Number.isFinite(e)||e<=0)throw RangeError(`${t} must be positive and finite.`);return e}function cn(e,t){if(!Number.isFinite(e)||e<0)throw RangeError(`${t} must be nonnegative and finite.`);return e}var ln=class{sizes;tree;constructor(e){this.sizes=e,this.tree=new Float64Array(e.length+1);for(let t=1;t<=e.length;t++){this.tree[t]=this.tree[t]+e[t-1];let n=t+(t&-t);n<=e.length&&(this.tree[n]=this.tree[n]+this.tree[t])}}sum(e){let t=0;for(let n=e;n>0;n-=n&-n)t+=this.tree[n];return t}add(e,t){for(let n=e+1;n<this.tree.length;n+=n&-n)this.tree[n]=this.tree[n]+t}indexAt(e){let t=0,n=0,r=1;for(;r*2<this.tree.length;)r*=2;for(;r>0;r=Math.floor(r/2)){let i=t+r;i<this.tree.length&&n+this.tree[i]<=e&&(t=i,n+=this.tree[i])}return t}},un=class{revision=new W.State(0);keyFor;estimate;overscan;initialCount;items=[];keys=[];indices=new Map;measurements=new Map;pinned=new Set;sizes=[];geometry=new ln([]);viewport;cachedEntries;constructor(e){this.keyFor=He(e),this.estimate=sn(e.estimateSize??48,`estimateSize`),this.overscan=Math.floor(cn(e.overscan??3,`overscan`)),this.initialCount=Math.floor(cn(e.initialCount??20,`initialCount`)),this.setItems(e.items)}changed(){this.cachedEntries=void 0,this.revision.set(this.revision.get()+1)}get count(){return this.revision.get(),this.items.length}get totalSize(){return this.revision.get(),this.geometry.sum(this.items.length)}get anchorOffset(){return this.revision.get(),this.viewport?.offset??0}indexOf(e){return this.revision.get(),this.indices.get(e)??-1}keyAt(e){return this.revision.get(),Number.isInteger(e)&&e>=0?this.keys[e]:void 0}offsetOf(e){if(this.revision.get(),!Number.isInteger(e)||e<0||e>this.items.length)throw RangeError(`Invalid item index.`);return this.geometry.sum(e)}sizeOf(e){if(this.revision.get(),!Number.isInteger(e)||e<0||e>=this.items.length)throw RangeError(`Invalid item index.`);return this.sizes[e]}scrollOffsetFor(e){let t=this.indexOf(e);return t<0?void 0:this.offsetOf(t)}anchor(){if(!this.viewport||this.items.length===0)return;let e=Math.min(this.items.length-1,this.geometry.indexAt(this.viewport.offset));return{key:this.keys[e],index:e,inset:this.viewport.offset-this.geometry.sum(e)}}restore(e){if(!this.viewport)return;let t=e?this.indices.get(e.key):void 0,n=t===void 0?this.viewport.offset:this.geometry.sum(t)+Math.min(e.inset,this.sizes[t]);this.viewport.offset=Math.max(0,Math.min(n,Math.max(0,this.totalSize-this.viewport.size)))}setItems(e){let t=[...e],n=t.map(this.keyFor),r=new Map;if(n.forEach((e,t)=>{if(typeof e!=`string`||r.has(e))throw TypeError(`Virtual collections require unique string keys.`);r.set(e,t)}),t.length===this.items.length&&t.every((e,t)=>e===this.items[t]&&n[t]===this.keys[t]))return;let i=this.anchor();if(i&&!r.has(i.key)){let e=this.keys.findIndex((e,t)=>t>i.index&&r.has(e));if(e<0){for(let t=i.index-1;t>=0;t--)if(r.has(this.keys[t])){e=t;break}}i=e<0?void 0:{key:this.keys[e],index:e,inset:0}}this.items=t,this.keys=n,this.indices=r;for(let e of this.measurements.keys())r.has(e)||this.measurements.delete(e);for(let e of this.pinned)r.has(e)||this.pinned.delete(e);this.sizes=n.map(e=>this.measurements.get(e)??this.estimate),this.geometry=new ln(this.sizes),this.restore(i),this.changed()}setViewport(e,t){cn(e,`offset`),cn(t,`size`),e=Math.min(e,Math.max(0,this.totalSize-t)),(this.viewport?.offset!==e||this.viewport.size!==t)&&(this.viewport={offset:e,size:t},this.changed())}measure(e,t){return this.measureMany([[e,t]])}measureMany(e){let t=new Map;for(let[n,r]of e)sn(r,`size`),this.indices.has(n)&&t.set(n,r);let n=this.anchor(),r=!1;for(let[e,n]of t){let t=this.indices.get(e);this.measurements.set(e,n),this.sizes[t]!==n&&(this.geometry.add(t,n-this.sizes[t]),this.sizes[t]=n,r=!0)}return r?(this.restore(n),this.changed(),!0):!1}invalidateMeasurements(){if(this.measurements.size===0)return;let e=this.anchor();this.measurements.clear(),this.sizes=this.keys.map(()=>this.estimate),this.geometry=new ln(this.sizes),this.restore(e),this.changed()}pin(e){this.indices.has(e)&&!this.pinned.has(e)&&(this.pinned.add(e),this.changed())}unpin(e){this.pinned.delete(e)&&this.changed()}get entries(){if(this.revision.get(),this.cachedEntries)return this.cachedEntries;let e=this.items.length,t=new Set,n=0,r=Math.min(e,this.initialCount);if(this.viewport&&e){n=Math.max(0,Math.min(e-1,this.geometry.indexAt(this.viewport.offset))-this.overscan);let t=this.viewport.offset+this.viewport.size,i=this.geometry.indexAt(t);i<e&&this.geometry.sum(i)<t&&i++,r=Math.min(e,Math.max(n+1,i)+this.overscan)}for(let e=n;e<r;e++)t.add(e);for(let e of this.pinned)t.add(this.indices.get(e));let i=[],a=0;for(let e of[...t].sort((e,t)=>e-t)){let t=this.geometry.sum(e);if(e>a){let n=this.geometry.sum(a);i.push(Object.freeze({kind:`gap`,key:`gap:${e}`,offset:n,size:t-n}))}let n=this.sizes[e];i.push(Object.freeze({kind:`item`,key:this.keys[e],item:this.items[e],index:e,offset:t,size:n})),a=e+1}let o=this.geometry.sum(e);if(a<e){let e=this.geometry.sum(a);i.push(Object.freeze({kind:`gap`,key:`gap:end`,offset:e,size:o-e}))}return this.cachedEntries=Object.freeze(i),this.cachedEntries}},dn=class{collection;revision=new W.State(0);columnDefinitions;key;get getKey(){return this.key}rowsPerPage;#e;#t=[];#n;#r;#i;#a=0;constructor(e){if(this.columnDefinitions=Object.freeze([...e.columns]),!this.columns.length||new Set(this.columns.map(e=>e.key)).size!==this.columns.length)throw RangeError(`Table columns require unique keys and at least one column.`);if(this.key=He(e),this.rowsPerPage=e.pageSize??20,!Number.isInteger(this.pageSize)||this.pageSize<1)throw RangeError(`Table pageSize must be a positive integer.`);this.#i=e.mode??`windowed`,this.#s(this.#i),this.#e=[...e.items],this.collection=new un(e),this.setSort(e.sort)}#o(){this.revision.set(this.revision.get()+1)}#s(e){if(![`virtual`,`windowed`,`paginated`,`all`].includes(e))throw RangeError(`Unknown table delivery mode.`)}#c(e,t,n,r){let i=new Set;for(let t of e){let e=this.key(t);if(typeof e!=`string`||i.has(e))throw TypeError(`Table records require unique string keys.`);i.add(e)}let a=n?e.filter(n):[...e],o=this.columns.find(e=>e.key===t?.column)?.compare;if(o&&t){let e=t.direction===`ascending`?1:-1;a=a.map((e,t)=>({item:e,index:t})).sort((t,n)=>e*o(t.item,n.item)||t.index-n.index).map(e=>e.item)}this.collection.setItems(a),this.#e=e,this.#n=t,this.#r=n,this.#t=Object.freeze(a),this.#a=Math.min(r,this.pageCount-1),this.#o()}get items(){return this.revision.get(),this.#t}get columns(){return this.revision.get(),this.columnDefinitions}get pageSize(){return this.revision.get(),this.rowsPerPage}setColumns(e){if(!e.length||new Set(e.map(e=>e.key)).size!==e.length)throw RangeError(`Table columns require unique keys and at least one column.`);let t=this.columnDefinitions;this.columnDefinitions=Object.freeze([...e]);try{this.#c(this.#e,e.some(e=>e.key===this.#n?.column)?this.#n:void 0,this.#r,this.#a)}catch(e){throw this.columnDefinitions=t,e}}setPageSize(e){if(!Number.isInteger(e)||e<1)throw RangeError(`Table pageSize must be a positive integer.`);if(e===this.rowsPerPage)return;let t=this.firstIndex;this.rowsPerPage=e,this.#a=Math.min(Math.floor(t/e),this.pageCount-1),this.#o()}get sort(){return this.revision.get(),this.#n}get mode(){return this.revision.get(),this.#i}get page(){return this.revision.get(),this.#a}get pageCount(){return this.revision.get(),Math.max(1,Math.ceil(this.#t.length/this.pageSize))}get firstIndex(){return this.mode===`paginated`?this.page*this.pageSize:0}get pageItems(){return this.mode===`paginated`?this.items.slice(this.firstIndex,this.firstIndex+this.pageSize):this.items}setItems(e){this.#c([...e],this.#n,this.#r,this.#a)}setFilter(e){this.#c(this.#e,this.#n,e,0)}setSort(e){if(e&&(!this.columns.some(t=>t.key===e.column)||![`ascending`,`descending`].includes(e.direction)))throw RangeError(`Unknown table sort column or direction.`);this.#c(this.#e,e?Object.freeze({...e}):void 0,this.#r,0)}setMode(e){this.#s(e),this.#i!==e&&(this.#i=e,this.#a=0,this.#o())}setPage(e){if(!Number.isFinite(e))throw RangeError(`Table page must be finite.`);let t=Math.max(0,Math.min(this.pageCount-1,Math.floor(e)));t!==this.#a&&(this.#a=t,this.#o())}indexOf(e){return this.collection.indexOf(e)}rowCount({headerRows:e=1,footerRows:t=0}={}){if(![e,t].every(e=>Number.isInteger(e)&&e>=0))throw RangeError(`Table header/footer counts must be non-negative integers.`);return(this.mode===`paginated`?this.pageItems.length:this.items.length)+e+t}},fn={active:!1,lastError:null},pn=class{original;name=`ReactionError`;constructor(e){this.original=e}},mn=(e,t,n=Object.is)=>{let r=new W.Computed(e,{equals:n}),i=r.get(),a=async()=>{if(await 0,a===void 0)return;let e=r.get();if(!n(e,i))try{t(e,i)}catch(e){if(fn)console.error(e),fn.lastError=e;else throw new pn(e)}finally{i=e}o.watch()},o=new W.subtle.Watcher(()=>a?.());return o.watch(r),()=>{o.unwatch(r),a=void 0}};function hn(e={}){let t={behavior:e.behavior??`auto`,block:e.block??`start`,inline:e.inline??`nearest`,container:e.container??`all`},n={behavior:[`auto`,`instant`,`smooth`],block:[`start`,`center`,`end`,`nearest`],inline:[`start`,`center`,`end`,`nearest`],container:[`all`,`nearest`]};for(let e of Object.keys(n))if(!n[e].includes(t[e]))throw TypeError(`Invalid scroll ${e}: ${String(t[e])}`);return t}var gn=new WeakMap;function _n(e){let t=gn.get(e);if(t!==void 0)return t;let n=!1,r=e.createElement(`div`);try{r.scrollIntoView({get container(){return n=!0,`nearest`},behavior:`instant`})}catch{n=!1}return gn.set(e,n),n}function vn(e){if(e.assignedSlot)return e.assignedSlot;if(e.parentElement)return e.parentElement;let t=e.getRootNode();return`host`in t?t.host:null}function yn(e){let t=e.ownerDocument,n=t.defaultView;if(!n)return[];let r=t.scrollingElement,i=[];for(let t=vn(e);t&&t!==r;t=vn(t)){let e=n.getComputedStyle(t);[e.overflowX,e.overflowY].some(e=>/^(auto|scroll|hidden|overlay)$/.test(e))&&i.push(t)}return r&&i.push(r),i}function G(e,t,n){let r=/^(-?[\d.]+)(px|%)?$/.exec(e.trim());if(r)return Number(r[1])*(r[2]===`%`?t/100:1);if(!e||e===`auto`||!n.body)return 0;let i=n.createElement(`div`),a=n.createElement(`div`);if(i.style.cssText=`all:initial;position:fixed;inset:0 auto auto 0;inline-size:${t}px;block-size:0;visibility:hidden;pointer-events:none;contain:strict;writing-mode:horizontal-tb;`,a.style.cssText=`all:initial;display:block;box-sizing:border-box;margin:0;padding:0;border:0;min-width:0;max-width:none;height:0;`,a.style.width=e,!a.style.width)return 0;i.append(a),n.body.append(i);try{return a.getBoundingClientRect().width}finally{i.remove()}}function bn(e,t,n,r,i){if(i===`start`)return e-n;if(i===`end`)return t-r;if(i===`center`)return(e+t-n-r)/2;if(e>=n&&t<=r||e<n&&t>r)return 0;let a=t-e<=r-n;return e<n?a?e-n:t-r:t>r?a?t-r:e-n:0}function xn(e){let t=e.ownerDocument.defaultView;return e===e.ownerDocument.scrollingElement&&t?{left:t.scrollX,top:t.scrollY}:{left:e.scrollLeft,top:e.scrollTop}}function Sn(e,t){let n=e.ownerDocument.defaultView;e===e.ownerDocument.scrollingElement&&n?n.scrollTo(t):e.scrollTo(t)}function Cn(e,t){let n=e.ownerDocument,r=e===n.scrollingElement,i=r?n.documentElement.clientHeight:e.clientHeight,a=r?n.documentElement.clientWidth:e.clientWidth,o=Math.max(0,e.scrollHeight-i),s=Math.max(0,e.scrollWidth-a);if(o>0){let n=t.top<o?Math.min(o,t.top+1):Math.max(0,t.top-1);Sn(e,{...t,top:n,behavior:`instant`})}else if(s>0){let r=n.defaultView?.getComputedStyle(e).direction===`rtl`,i=r?-s:0,a=r?0:s,o=t.left<a?Math.min(a,t.left+1):Math.max(i,t.left-1);Sn(e,{...t,left:o,behavior:`instant`})}Sn(e,{...t,behavior:`instant`})}function wn(e,t,n,r){let i=e.ownerDocument.defaultView;if(!i)return;let a=t.ownerDocument,o=t===a.scrollingElement,s=o?a.documentElement.clientWidth:t.clientWidth,c=o?a.documentElement.clientHeight:t.clientHeight,l=t.getBoundingClientRect(),u=o?0:l.left+t.clientLeft,d=o?0:l.top+t.clientTop,f=i.getComputedStyle(t),p=i.getComputedStyle(e),m=e.getBoundingClientRect(),h=r?.viewport===t?r:void 0,ee=Math.max(G(f.scrollPaddingTop,c,a),h?.blockStart??0),te=Math.max(G(f.scrollPaddingBottom,c,a),h?.blockEnd??0),g=G(f.scrollPaddingLeft,s,a),_=G(f.scrollPaddingRight,s,a),ne=bn(m.top-G(p.scrollMarginTop,c,a),m.bottom+G(p.scrollMarginBottom,c,a),d+ee,d+c-te,n.block),re=f.direction===`rtl`,v=re&&n.inline===`start`?`end`:re&&n.inline===`end`?`start`:n.inline,ie=bn(m.left-G(p.scrollMarginLeft,s,a),m.right+G(p.scrollMarginRight,s,a),u+g,u+s-_,v),ae=xn(t),oe=Math.max(0,t.scrollWidth-s),y=Math.max(0,t.scrollHeight-c);Sn(t,{left:Math.max(re?-oe:0,Math.min(re?0:oe,ae.left+ie)),top:Math.max(0,Math.min(y,ae.top+ne)),behavior:n.behavior})}function Tn(e,t,n){let r=yn(e),i=t.container===`nearest`?r.slice(0,1):r,a=i.map(e=>e===e.ownerDocument.scrollingElement?e.ownerDocument.defaultView??e:e);if(t.container===`all`||_n(e.ownerDocument)){let r=n?.viewport,a=r?.ownerDocument.defaultView;if(n&&r&&a&&i.includes(r)&&(n.blockStart>0||n.blockEnd>0)){let i=r.style,o=a.getComputedStyle(r),s=[`scroll-padding-top`,`scroll-padding-bottom`],c=s.map(e=>({property:e,value:i.getPropertyValue(e),priority:i.getPropertyPriority(e)})),l=[`max(${o.scrollPaddingTop===`auto`?`0px`:o.scrollPaddingTop}, ${Math.max(0,n.blockStart)}px)`,`max(${o.scrollPaddingBottom===`auto`?`0px`:o.scrollPaddingBottom}, ${Math.max(0,n.blockEnd)}px)`];try{s.forEach((e,t)=>i.setProperty(e,l[t],`important`)),e.scrollIntoView(t)}finally{for(let{property:e,value:t,priority:n}of c)t?i.setProperty(e,t,n):i.removeProperty(e)}}else e.scrollIntoView(t)}else i[0]&&wn(e,i[0],t,n);return{targets:i,events:a,stop(){let e=i.map(e=>({target:e,position:xn(e)})),t=()=>{for(let{target:t,position:n}of e)Cn(t,n)};return t(),t}}}var En=class{#e;#t;model;#n=!1;#r=null;#i=null;#a=null;#o;#s;#c=0;#l=new Map;#u=new Map;#d=new Map;#f;#p=new Set;#m;#h=!1;#g=0;#_;#v;#y=!1;#b;#x;#S;#C=!1;#w;#T;#E;constructor(e,t,n){this.#e=e,this.model=t,this.#t=n,e.addController(this)}hostConnected(){this.#n=!0,this.#s?.(),this.#s=mn(()=>[this.model.revision.get(),this.#t.occludedBlockStart?.()??0,this.#t.occludedBlockEnd?.()??0],()=>{this.#n&&(this.#e.requestUpdate(),this.#A())})}hostUpdated(){this.#n&&(this.#D(),this.#X(),this.#k(),this.#V(),this.#A())}hostUpdate(){let e=this.#J();this.#m=this.#n&&this.#f!==void 0&&this.model.indexOf(this.#f)>=0&&e&&this.#Y(e)?e:void 0}hostDisconnected(){this.#n=!1,this.#F(!0,!1),this.#R(),this.#s?.(),this.#s=void 0,this.#O()}refresh(){this.#n&&(this.#e.requestUpdate(),this.#A())}invalidateMeasurements(){this.#w?.phase!==`prepare`&&this.#F(!0,!0,!1),this.#C=!0,this.#A()}pin(e){this.#d.set(e,(this.#d.get(e)??0)+1),this.model.pin(e)}unpin(e){let t=this.#d.get(e)??0;t>1?this.#d.set(e,t-1):(this.#d.delete(e),this.#p.has(e)||this.model.unpin(e))}scrollToKey(e,t={}){let n=hn(t);if(this.model.indexOf(e)<0)return!1;this.#F(!0);let r={key:e,index:this.model.indexOf(e),options:n,phase:`prepare`,attempts:0,cycles:0,pins:new Set,needsCorrection:!1};return this.#w=r,this.#M(r),this.#e.requestUpdate(),this.#A(),!0}#D(){let e=this.#t.enabled?.()!==!1,t=e?this.#t.viewport()??null:null,n=e?this.#t.content()??null:null;if(t===this.#r&&n===this.#i||(this.#r&&(this.#F(!0,!1),this.#R()),this.#O(),!t||!n))return;this.#r=t,this.#i=n,this.#a=t.ownerDocument.defaultView,this.#S={value:t.style.getPropertyValue(`overflow-anchor`),priority:t.style.getPropertyPriority(`overflow-anchor`)},t.style.setProperty(`overflow-anchor`,`none`),t.addEventListener(`scroll`,this.#H,{passive:!0}),t.addEventListener(`wheel`,this.#U,{passive:!0}),t.addEventListener(`touchstart`,this.#U,{passive:!0}),t.addEventListener(`pointerdown`,this.#U,{passive:!0}),t.addEventListener(`keydown`,this.#U),n.addEventListener(`focusin`,this.#G),n.addEventListener(`blur`,this.#K,!0),n.addEventListener(`focusout`,this.#K),this.#a?.addEventListener(`resize`,this.#W,{passive:!0});let r=this.#a&&this.#a.ResizeObserver;r&&(this.#o=new r(e=>{for(let t of e){let e=t.target.getAttribute(`data-en-virtual-key`);if(e!==null&&this.#l.get(e)===t.target){let n=t.borderBoxSize?.[0];this.#u.set(e,n?.blockSize??t.target.getBoundingClientRect().height)}}this.#A()}),this.#o.observe(t),this.#o.observe(n)),this.#_=void 0,this.#v=void 0,this.#g=0}#O(){this.#c&&this.#a?.cancelAnimationFrame(this.#c),this.#c=0,this.#o?.disconnect(),this.#o=void 0,this.#r?.removeEventListener(`scroll`,this.#H),this.#r?.removeEventListener(`wheel`,this.#U),this.#r?.removeEventListener(`touchstart`,this.#U),this.#r?.removeEventListener(`pointerdown`,this.#U),this.#r?.removeEventListener(`keydown`,this.#U),this.#i?.removeEventListener(`focusin`,this.#G),this.#i?.removeEventListener(`blur`,this.#K,!0),this.#i?.removeEventListener(`focusout`,this.#K),this.#a?.removeEventListener(`resize`,this.#W),this.#r&&this.#S&&(this.#S.value?this.#r.style.setProperty(`overflow-anchor`,this.#S.value,this.#S.priority):this.#r.style.removeProperty(`overflow-anchor`));for(let e of this.#p)this.#d.has(e)||this.model.unpin(e);this.#p.clear(),this.#f=void 0,this.#m=void 0,this.#h=!1,this.#l.clear(),this.#u.clear(),this.#r=null,this.#i=null,this.#a=null,this.#S=void 0,this.#_=void 0,this.#v=void 0,this.#y=!1,this.#b=void 0,this.#x=void 0}#k(){if(!this.#i)return;let e=new Map;for(let t of this.#t.rows?.()??this.#i.children){if(!this.#i.contains(t))continue;let n=t.getAttribute(`data-en-virtual-key`);n!==null&&e.set(n,t)}for(let[t,n]of this.#l)e.get(t)!==n&&(this.#o?.unobserve(n),this.#u.delete(t));for(let[t,n]of e)this.#l.get(t)!==n&&(this.#o?.observe(n,{box:`border-box`}),this.#u.set(t,n.getBoundingClientRect().height));if(this.#l=e,this.#f!==void 0&&this.model.indexOf(this.#f)<0){let e=this.#f;this.#Z(void 0),this.#r&&this.#t.onFocusedItemRemoved?.(e,this.#r)}this.#q()}#A(){if(!this.#n||this.#c)return;let e=this.#a??this.#e.ownerDocument?.defaultView;e&&(this.#c=e.requestAnimationFrame(this.#j))}#j=()=>{if(this.#c=0,!this.#n||this.#T)return;this.#h=!1,this.#D(),this.#k();let e=this.#r,t=this.#i;if(!e||!t||e.clientHeight===0)return;let n=t.getBoundingClientRect(),r=e.getBoundingClientRect(),i=n.top-r.top-e.clientTop+e.scrollTop,a=Math.max(0,this.#t.occludedBlockStart?.()??0),o=i-a,s=Math.max(0,this.#t.occludedBlockEnd?.()??0),c=Math.max(0,e.clientHeight-a-s);if(this.#w&&this.model.indexOf(this.#w.key)!==this.#w.index&&this.#F(!0),this.#w?.phase===`scrolling`){this.#y=!1,this.model.setViewport(Math.max(0,e.scrollTop-i+a),c),this.#_=this.model.anchorOffset,this.#v=o;return}let l=this.#g>0&&Math.abs(this.#g-n.width)>.5;this.#g=n.width,this.#V(),!this.#y&&this.#v!==void 0&&Math.abs(o-this.#v)>.5&&this.#B(Math.max(0,e.scrollTop+o-this.#v)),!this.#y&&this.#_!==void 0&&this.model.anchorOffset!==this.#_&&this.#B(Math.max(0,i+this.model.anchorOffset-a)),this.#y=!1,this.model.setViewport(this.#x??Math.max(0,e.scrollTop-i+a),c);let u=this.model.anchorOffset,d;if(l||this.#C){let e=this.model.entries.find(e=>e.kind===`item`&&e.offset<=u&&e.offset+e.size>u);e?.kind===`item`&&(d={key:e.key,offset:e.offset-u}),this.model.invalidateMeasurements(),this.#C=!1;for(let[e,t]of this.#l)this.#u.set(e,t.getBoundingClientRect().height)}let f=this.model.measureMany([...this.#u].filter(([,e])=>e>0));if(this.#u.clear(),d){let e=this.model.indexOf(d.key);e>=0&&this.model.setViewport(this.model.offsetOf(e)+Math.min(-d.offset,this.model.sizeOf(e)),c)}let p=this.#E;if(p){this.#E=void 0;let e=this.model.indexOf(p.key);e>=0&&(this.model.setViewport(Math.max(0,this.model.offsetOf(e)-p.offset),c),this.#x=this.model.anchorOffset,this.#e.requestUpdate()),this.unpin(p.key)}this.model.anchorOffset!==u&&this.#w?.phase!==`settle`&&(this.#x=this.model.anchorOffset,this.#e.requestUpdate());let m=this.#w;m&&this.#N(m,f),this.#_=this.model.anchorOffset,this.#v=o};#M(e){let t=this.model.indexOf(e.key);if(t<0)return;let n=this.#r?.clientHeight||384,r=t=>{let n=this.model.keyAt(t);n===void 0||e.pins.has(n)||(e.pins.add(n),this.pin(n))};r(t);for(let e of[-1,1]){let i=0;for(let a=t+e;a>=0&&a<this.model.count&&i<n;a+=e)r(a),i+=this.model.sizeOf(a)}}#N(e,t){if(this.#w!==e||!this.#r)return;if(this.model.indexOf(e.key)<0){this.#F(!0);return}let n=this.#l.get(e.key);if(e.phase===`settle`&&(e.needsCorrection||=t||this.model.totalSize!==e.nativeSize,!e.needsCorrection||e.cycles>=3)){this.#F(!1);return}n&&(!t&&this.#x===void 0||e.attempts>=6)?this.#P(e,n):(e.attempts++,this.#e.requestUpdate(),this.#A())}#P(e,t){let n=this.#r,r=this.#a;if(!n||!r||this.#w!==e)return;e.cleanup?.(),e.phase=`scrolling`,e.cycles++,e.attempts=0,e.needsCorrection=!1,e.nativeSize=this.model.totalSize,this.#x=void 0,this.#b=void 0;let i=Tn(t,e.options,{viewport:n,blockStart:Math.max(0,this.#t.occludedBlockStart?.()??0),blockEnd:Math.max(0,this.#t.occludedBlockEnd?.()??0)});e.stopNative=i.stop;let a=0,o=()=>{if(this.#w!==e)return;e.cleanup?.(),e.cleanup=void 0,e.stopNative=void 0;let t=this.#l.get(e.key),r=n.getBoundingClientRect(),i=t?.getBoundingClientRect();if(!i||i.bottom<r.top-r.height||i.top>r.bottom+r.height){this.#F(!1);return}e.phase=`settle`,e.attempts=0,this.#e.requestUpdate(),this.#A()},s=e=>{r.clearTimeout(a),a=r.setTimeout(o,e)},c=()=>{s(120)},l=()=>{s(32)};for(let e of i.events)e.addEventListener(`scroll`,c,{passive:!0}),e.addEventListener(`scrollend`,l,{passive:!0});let u=n.ownerDocument;for(let e of[`wheel`,`touchstart`,`pointerdown`,`keydown`])u.addEventListener(e,this.#U,{capture:!0,passive:!0});e.cleanup=()=>{r.clearTimeout(a);for(let e of i.events)e.removeEventListener(`scroll`,c),e.removeEventListener(`scrollend`,l);for(let e of[`wheel`,`touchstart`,`pointerdown`,`keydown`])u.removeEventListener(e,this.#U,!0)},s(120)}#F(e,t=!0,n=!0){let r=this.#w;if(r){if(this.#w=void 0,r.cleanup?.(),e&&r.stopNative){let e=t&&n?this.#I():void 0,i=r.stopNative();this.#b=this.#r?.scrollTop,t&&this.#L(i,e)}for(let e of r.pins)this.unpin(e)}}#I(){if(!this.#r)return;let e=this.#r.getBoundingClientRect(),t=e.top+this.#r.clientTop+Math.max(0,this.#t.occludedBlockStart?.()??0);for(let[n,r]of this.#l){let i=r.getBoundingClientRect();if(i.bottom>t&&i.top<e.bottom)return{key:n,offset:i.top-t}}if(this.#i&&this.model.count>0){let t=this.#i.getBoundingClientRect().top-e.top-this.#r.clientTop+this.#r.scrollTop,n=Math.max(0,this.#r.scrollTop-t+Math.max(0,this.#t.occludedBlockStart?.()??0)),r=0,i=this.model.count;for(;r<i;){let e=Math.floor((r+i)/2);this.model.offsetOf(e+1)<=n?r=e+1:i=e}let a=Math.min(r,this.model.count-1),o=this.model.keyAt(a);if(o!==void 0)return{key:o,offset:this.model.offsetOf(a)-n}}}#L(e,t){let n=this.#a;if(!n||!this.#n)return;this.#R(),t&&this.pin(t.key);let r=this.#e.ownerDocument,i=e=>{this.#z(e)&&this.#U(e)};for(let e of[`wheel`,`touchstart`,`pointerdown`,`keydown`])r.addEventListener(e,i,{capture:!0,passive:!0});let a={frame:0,anchor:t,cleanup:()=>{for(let e of[`wheel`,`touchstart`,`pointerdown`,`keydown`])r.removeEventListener(e,i,!0)}};this.#T=a,a.frame=n.requestAnimationFrame(()=>{this.#T===a&&this.#n&&(e(),this.#b=this.#r?.scrollTop,this.#y=!1,this.#T=void 0,a.cleanup(),this.#E=t,this.#A())})}#R(){let e=this.#T;this.#T=void 0,e&&(this.#a?.cancelAnimationFrame(e.frame),e.cleanup(),e.anchor&&this.unpin(e.anchor.key)),this.#E&&=(this.unpin(this.#E.key),void 0)}#z(e){return e.type!==`keydown`||[`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`,`PageUp`,`PageDown`,`Home`,`End`,` `,`Tab`].includes(e.key)}#B(e){this.#r&&(this.#r.scrollTo({top:e,behavior:`instant`}),this.#b=this.#r.scrollTop)}#V(){if(this.#x===void 0||!this.#r||!this.#i||this.#y||this.#T||this.#w?.phase===`scrolling`)return;let e=this.#r,t=this.#i.getBoundingClientRect().top-e.getBoundingClientRect().top-e.clientTop+e.scrollTop,n=Math.max(0,t+this.#x-Math.max(0,this.#t.occludedBlockStart?.()??0));this.#B(n),Math.abs(e.scrollTop-n)<1&&(this.#x=void 0)}#H=()=>{if(this.#T)return;let e=this.#r?.scrollTop;if(e!==void 0&&(this.#b===void 0||Math.abs(e-this.#b)>1)&&(this.#y=!0,this.#x=void 0,this.#w?.phase!==`scrolling`&&this.#F(!1),this.#b=void 0),this.#w?.phase===`scrolling`&&this.#r&&this.#i){let e=this.#r,t=this.#i.getBoundingClientRect().top-e.getBoundingClientRect().top-e.clientTop+e.scrollTop,n=Math.max(0,this.#t.occludedBlockStart?.()??0),r=Math.max(0,this.#t.occludedBlockEnd?.()??0);this.model.setViewport(Math.max(0,e.scrollTop-t+n),Math.max(0,e.clientHeight-n-r)),this.#e.requestUpdate()}this.#A()};#U=e=>{let t=this.#z(e);t&&this.#R(),this.#F(!0,!t)};#W=()=>{this.#A()};#G=e=>{this.#h=!1;let t=e.composedPath()[0],n=this.#t.rowFor?this.#Y(t instanceof Element?t:null):e.composedPath().find(e=>e instanceof Element&&e.parentElement===this.#i&&e.hasAttribute(`data-en-virtual-key`));this.#Z(n?.getAttribute(`data-en-virtual-key`)??void 0)};#K=()=>{this.#h=!0,this.#A()};#q(){let e=this.#J(),t=this.#e.ownerDocument;if(this.#h&&(e===null||e===t.body||e===t.documentElement))return;let n=this.#Y(e);this.#Z(n?.getAttribute(`data-en-virtual-key`)??void 0)}#J(){let e=this.#e.ownerDocument.activeElement;for(;e?.shadowRoot?.activeElement;)e=e.shadowRoot.activeElement;return e}#Y(e){if(this.#t.rowFor){let t=this.#t.rowFor(e);return t&&this.#i?.contains(t)&&t.hasAttribute(`data-en-virtual-key`)?t:null}let t=e;for(;t&&t.parentElement!==this.#i;){let e=t.getRootNode();t=t.assignedSlot??t.parentElement??(e.nodeType===11?e.host:null)}return t}#X(){let e=this.#m;if(this.#m=void 0,!e?.isConnected||!this.#Y(e)||!this.#e.ownerDocument.hasFocus())return;let t=this.#J(),n=this.#e.ownerDocument;(t===null||t===n.body||t===n.documentElement)&&e.focus({preventScroll:!0})}#Z(e){this.#f=e;let t=new Set;if(e!==void 0){let n=this.model.indexOf(e);for(let e=n-1;n>=0&&e<=n+1;e++){let n=this.model.keyAt(e);n!==void 0&&t.add(n)}}for(let e of t)this.#p.has(e)||this.model.pin(e);for(let e of this.#p)!t.has(e)&&!this.#d.has(e)&&this.model.unpin(e);this.#p=t}},Dn=class{host;model;options;virtual;#e;#t;#n=0;#r;#i;constructor(e,t,n){this.host=e,this.model=t,this.options=n,this.virtual=new En(e,t.collection,{viewport:n.viewport??(()=>n.table()?.scrollElement),content:n.content??(()=>n.table()?.querySelector(`tbody`)),enabled:()=>t.mode===`windowed`||t.mode===`virtual`,occludedBlockStart:()=>n.table()?.scrollInsets?.blockStart??0,occludedBlockEnd:()=>n.table()?.scrollInsets?.blockEnd??0,onFocusedItemRemoved:n.onFocusedItemRemoved}),e.addController(this)}hostConnected(){this.#e=mn(()=>this.model.revision.get(),()=>this.host.requestUpdate());let e=this.host.ownerDocument.defaultView;if(!e)return;let t=()=>this.invalidateMeasurements();this.#r=new e.MutationObserver(e=>{e.some(e=>e.type===`attributes`||e.target.localName===`style`||e.target.parentElement?.localName===`style`||[...e.addedNodes,...e.removedNodes].some(e=>e.nodeType===1&&[`style`,`link`].includes(e.localName)))&&t()});let n=this.host;for(;n;){this.#r.observe(n,{attributes:!0});let e=n.getRootNode();n=n.parentElement??e.host??null}this.host.ownerDocument.head&&this.#r.observe(this.host.ownerDocument.head,{childList:!0,subtree:!0,characterData:!0}),this.host.ownerDocument.fonts?.addEventListener(`loadingdone`,t),this.#i=()=>this.host.ownerDocument.fonts?.removeEventListener(`loadingdone`,t)}hostDisconnected(){this.#r?.disconnect(),this.#i?.(),this.#e?.(),this.#e=void 0,this.#t=void 0,this.#n++}hostUpdated(){let e=this.options.table();e!==this.#t&&(this.#t=e,e&&e.updateComplete?.then(()=>{this.host.isConnected&&e===this.#t&&this.virtual.refresh()}))}refresh(){this.virtual.refresh()}invalidateMeasurements(){this.virtual.invalidateMeasurements()}pin(e){this.virtual.pin(e)}unpin(e){this.virtual.unpin(e)}scrollToKey(e,t={}){let n=this.model.indexOf(e);if(n<0)return!1;let r=++this.#n;if(this.model.mode!==`windowed`&&this.model.mode!==`virtual`){let i=hn(t);return this.model.mode===`paginated`&&this.model.setPage(Math.floor(n/this.model.pageSize)),this.host.requestUpdate(),this.host.updateComplete.then(async()=>{let t=this.options.table();if(await t?.updateComplete,!this.host.isConnected||r!==this.#n)return;let n=[...(this.options.content?.()??t?.querySelector(`tbody`))?.querySelectorAll(`[data-record]`)??[]].find(t=>t.dataset.record===e),a=this.options.viewport?.()??t?.scrollElement;n&&Tn(n,i,a?{viewport:a,blockStart:t?.scrollInsets?.blockStart??0,blockEnd:t?.scrollInsets?.blockEnd??0}:void 0)}),!0}return this.virtual.scrollToKey(e,t)}},On={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},kn=e=>(...t)=>({_$litDirective$:e,values:t}),An=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,n){this._$Ct=e,this._$AM=t,this._$Ci=n}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}},{I:jn}=Fe,Mn=e=>e,Nn=()=>document.createComment(``),Pn=(e,t,n)=>{let r=e._$AA.parentNode,i=t===void 0?e._$AB:t._$AA;if(n===void 0)n=new jn(r.insertBefore(Nn(),i),r.insertBefore(Nn(),i),e,e.options);else{let t=n._$AB.nextSibling,a=n._$AM,o=a!==e;if(o){let t;n._$AQ?.(e),n._$AM=e,n._$AP!==void 0&&(t=e._$AU)!==a._$AU&&n._$AP(t)}if(t!==i||o){let e=n._$AA;for(;e!==t;){let t=Mn(e).nextSibling;Mn(r).insertBefore(e,i),e=t}}}return n},K=(e,t,n=e)=>(e._$AI(t,n),e),Fn={},In=(e,t=Fn)=>e._$AH=t,Ln=e=>e._$AH,Rn=e=>{e._$AR(),e._$AA.remove()},zn=(e,t,n)=>{let r=new Map;for(let i=t;i<=n;i++)r.set(e[i],i);return r},Bn=kn(class extends An{constructor(e){if(super(e),e.type!==On.CHILD)throw Error(`repeat() can only be used in text expressions`)}dt(e,t,n){let r;n===void 0?n=t:t!==void 0&&(r=t);let i=[],a=[],o=0;for(let t of e)i[o]=r?r(t,o):o,a[o]=n(t,o),o++;return{values:a,keys:i}}render(e,t,n){return this.dt(e,t,n).values}update(e,[t,n,r]){let i=Ln(e),{values:a,keys:o}=this.dt(t,n,r);if(!Array.isArray(i))return this.ut=o,a;let s=this.ut??=[],c=[],l,u,d=0,f=i.length-1,p=0,m=a.length-1;for(;d<=f&&p<=m;)if(i[d]===null)d++;else if(i[f]===null)f--;else if(s[d]===o[p])c[p]=K(i[d],a[p]),d++,p++;else if(s[f]===o[m])c[m]=K(i[f],a[m]),f--,m--;else if(s[d]===o[m])c[m]=K(i[d],a[m]),Pn(e,c[m+1],i[d]),d++,m--;else if(s[f]===o[p])c[p]=K(i[f],a[p]),Pn(e,i[d],i[f]),f--,p++;else if(l===void 0&&(l=zn(o,p,m),u=zn(s,d,f)),l.has(s[d])){if(l.has(s[f])){let t=u.get(o[p]),n=t===void 0?null:i[t];if(n===null){let t=Pn(e,i[d]);K(t,a[p]),c[p]=t}else c[p]=K(n,a[p]),Pn(e,i[d],n),i[t]=null;p++}else Rn(i[f]),f--}else Rn(i[d]),d++;for(;p<=m;){let t=Pn(e,c[m+1]);K(t,a[p]),c[p++]=t}for(;d<=f;){let e=i[d++];e!==null&&Rn(e)}return this.ut=o,In(e,c),E}}),q=e=>e??D,Vn=`important`,Hn=` !`+Vn,Un=kn(class extends An{constructor(e){if(super(e),e.type!==On.ATTRIBUTE||e.name!==`style`||e.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(e){return Object.keys(e).reduce((t,n)=>{let r=e[n];return r==null?t:t+`${n=n.includes(`-`)?n:n.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,`-$&`).toLowerCase()}:${r};`},``)}update(e,[t]){let{style:n}=e.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(t)),this.render(t);for(let e of this.ft)t[e]??(this.ft.delete(e),e.includes(`-`)?n.removeProperty(e):n[e]=null);for(let e in t){let r=t[e];if(r!=null){this.ft.add(e);let t=typeof r==`string`&&r.endsWith(Hn);e.includes(`-`)||t?n.setProperty(e,t?r.slice(0,-11):r,t?Vn:``):n[e]=r}}return E}});function Wn(e,t){if(!Number.isInteger(t.columns)||t.columns<1)throw RangeError(`Virtual table columns must be a positive integer.`);let n=t.headerRows??1;if(!Number.isInteger(n)||n<0)throw RangeError(`Virtual table headerRows must be a non-negative integer.`);return Bn(e.entries,e=>`${e.kind}:${e.key}`,e=>e.kind===`gap`?w`<tr data-en-virtual-gap aria-hidden="true" style="border:0;pointer-events:none"><td colspan=${t.columns} style=${`height:${e.size}px;min-height:0;padding:0;border:0;font-size:0;line-height:0`}>${D}</td></tr>`:w`
			<tr data-en-virtual-key=${e.key} aria-rowindex=${e.index+n+1}
				data-selected=${q(t.rowSelected?.(e.item,e.index)?``:void 0)}
				class=${q(t.rowClass?.(e.item,e.index))}
			>${t.renderCells(e.item,e.index)}</tr>
		`)}function Gn(e){return w`<colgroup>${e.map(e=>w`<col class=${q(e.className)} style=${Un({inlineSize:e.width})}>`)}</colgroup>`}function Kn(e,t={}){return w`<tr aria-rowindex=${t.rowIndex??1}>${e.map(e=>{let n=(e.sortable??!!e.compare)&&!!t.onSort,r=t.sort?.column===e.key?t.sort.direction:void 0,i=r===`ascending`?`descending`:`ascending`;return w`<th scope="col" class=${q(e.className)} aria-sort=${q(r)}>${n?w`<en-button variant="ghost" @click=${n=>t.onSort?.({column:e.key,direction:i},n)}><span aria-hidden="true">${e.label}</span><span style="position:absolute;inline-size:1px;block-size:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap">${t.sortLabel?.(e.label,i)??`Sort ${e.label} ${i}`}</span><en-icon slot="suffix" name="chevron-down" style=${Un({transform:r===`ascending`?`rotate(180deg)`:void 0})}></en-icon></en-button>`:e.headerLabelHidden?w`<span style="position:absolute;inline-size:1px;block-size:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap">${e.label}</span>`:e.label}</th>`})}</tr>`}function qn(e,t,n){return n.map(n=>n.rowHeader?w`<th scope="row" class=${q(n.className)}>${n.renderCell(e,t)}</th>`:w`<td class=${q(n.className)}>${n.renderCell(e,t)}</td>`)}function Jn(e,t,n={}){if(t.length!==e.columns.length||t.some((t,n)=>t.key!==e.columns[n]?.key))throw RangeError(`Rendered columns must match the table model columns in order.`);let r=(e,n)=>qn(e,n,t);return e.mode===`windowed`||e.mode===`virtual`?Wn(e.collection,{...n,columns:t.length,renderCells:r}):Bn(e.pageItems,e.key,(t,i)=>{let a=e.firstIndex+i;return w`<tr data-record=${e.key(t)} aria-rowindex=${i+(n.headerRows??1)+1} class=${q(n.rowClass?.(t,a))} data-selected=${q(n.rowSelected?.(t,a)?``:void 0)}>${r(t,a)}</tr>`})}var Yn=new WeakMap;function Xn(e,t,n,r){return new((e.ownerDocument?.defaultView?.CustomEvent)??globalThis.CustomEvent)(t,{detail:n,bubbles:!0,composed:!0,cancelable:r})}function Zn(e,t,n={}){if(Object.is(t.previous,t.proposed))return`unchanged`;let r=Object.freeze({...n.extraDetail,previous:t.previous,proposed:t.proposed,reason:t.reason}),i=Xn(e,n.eventName??`en-change`,r,!0),a={authorRevision:t.getRevision(),acceptedEpoch:Yn.get(e)?.acceptedEpoch??0},o=Yn.get(e);o||(o={acceptedEpoch:0,frames:[]},Yn.set(e,o));let s=o;s.frames.push(a);let c=!1,l=()=>s.frames[s.frames.length-1]===a&&t.getRevision()===a.authorRevision&&s.acceptedEpoch===a.acceptedEpoch,u=()=>{c=!0,t.rollback(t.previous)};try{if(t.stage(t.proposed),!l())return c=!0,`superseded`;let n=e.dispatchEvent(i);if(!l())return c=!0,`superseded`;if(!n)return u(),`canceled`;let r=t.canCommit?.(t.proposed)??!0;if(r||i.preventDefault(),!l())return c=!0,`superseded`;if(!r)return u(),`canceled`;s.acceptedEpoch+=1;let o=s.acceptedEpoch;return c=!0,t.commit?.(t.proposed),t.getRevision()!==a.authorRevision||s.acceptedEpoch!==o?`superseded`:`committed`}catch(e){if(!c&&l())try{u()}catch(t){throw AggregateError([e,t],`Change transaction and its rollback both failed.`)}throw e}finally{s.frames.pop(),s.frames.length===0&&Yn.delete(e)}}var Qn=class extends j{static properties={items:{attribute:!1},columns:{attribute:!1},getKey:{attribute:!1},rowLabel:{attribute:!1},filter:{attribute:!1},selectedKeys:{attribute:!1,noAccessor:!0},sort:{attribute:!1,noAccessor:!0},page:{type:Number,noAccessor:!0},pageSize:{type:Number,attribute:`page-size`},mode:{type:String,reflect:!0},selection:{type:String},label:{type:String},caption:{type:String},emptyLabel:{attribute:`empty-label`},selectionLabel:{attribute:`selection-label`},selectionColumnLabel:{attribute:`selection-column-label`},stickySelection:{attribute:`sticky-selection`},pageLabel:{attribute:`page-label`},sortLabel:{attribute:!1},sticky:{type:String},disabled:{type:Boolean,reflect:!0}};static styles=[R,ct,yt,l`
    :host{display:block;min-inline-size:0;--_en-selection-target:max(var(--en-control-min-size,0px),var(--en-size-target-min,24px));--_en-selection-width:max(var(--en-data-table-selection-width,3.25rem),calc(var(--_en-selection-target) + .5rem))}
    table{table-layout:fixed;min-inline-size:var(--en-data-table-min-inline-size,32rem)}
    th,td{overflow-wrap:anywhere}
    en-table::part(viewport){max-block-size:var(--en-data-table-viewport-size,24rem)}
    en-table[data-en-sticky-selection]::part(viewport){scroll-padding-inline-start:calc(var(--_en-selection-width) + var(--en-focus-scroll-margin-block,1rem))}
    .en-table-selection{padding-inline:.25rem}
    en-checkbox::part(label){justify-content:center;min-inline-size:var(--_en-selection-target)}
    @media (any-pointer:coarse){:host{--_en-selection-target:max(var(--en-control-min-size,0px),var(--en-size-target-min,24px),var(--en-size-target-touch,44px))}}
    en-pagination{margin-block-start:var(--en-space-3,.75rem)}
    en-checkbox::part(label-text){display:none}
    [hidden]{display:none!important}
    @media print{en-table::part(viewport){max-block-size:none;overflow:visible}en-pagination{display:none}}
  `];state={selectedKeys:Object.freeze([]),sort:void 0,page:1};presented=this.state;authorRevision=0;model=new dn({items:[],columns:[{key:`_empty`,label:``}],getKey:e=>{let t=this.getKey(e);if(!Ve(t))throw TypeError(`Data-table records require unique, nonblank string keys.`);return t},mode:`paginated`,pageSize:20,estimateSize:56,initialCount:12,overscan:3});controller=new Dn(this,this.model,{table:()=>this.surface,onFocusedItemRemoved:(e,t)=>t.focus({preventScroll:!0})});constructor(){super(),this.items=[],this.columns=[],this.getKey=e=>e.id,this.rowLabel=e=>this.getKey(e),this.pageSize=20,this.mode=`paginated`,this.selection=`none`,this.label=`Data table`,this.caption=``,this.emptyLabel=`No records.`,this.selectionLabel=`Select {row}`,this.selectionColumnLabel=`Selection`,this.stickySelection=`start`,this.pageLabel=`Table pages`,this.sticky=`header`,this.disabled=!1}write(e,t){this.authorRevision++;let n=this.presented[e];this.state={...this.presented,[e]:t},this.presented=this.state,this.requestUpdate(e,n)}get selectedKeys(){return this.state.selectedKeys}set selectedKeys(e){if(!Array.isArray(e)||e.some(e=>!Ve(e)))throw TypeError(`Selection requires nonblank string keys.`);this.write(`selectedKeys`,Object.freeze([...new Set(e)]))}get sort(){return this.state.sort}set sort(e){if(e&&(![`ascending`,`descending`].includes(e.direction)||typeof e.column!=`string`))throw TypeError(`Invalid table sort.`);this.write(`sort`,e?Object.freeze({...e}):void 0)}get page(){return this.state.page}set page(e){if(!Number.isFinite(e))throw TypeError(`Page must be finite.`);this.write(`page`,Math.max(1,Math.floor(e)))}get surface(){return this.renderRoot.querySelector(`en-table`)}get scrollElement(){return this.surface?.scrollElement??null}scrollToKey(e,t={}){let n=this.controller.scrollToKey(e,t);return n&&this.mode===`paginated`&&(this.page=this.model.page+1),n}invalidateMeasurements(){this.controller.invalidateMeasurements()}pin(e){this.controller.pin(e)}unpin(e){this.controller.unpin(e)}propose(e,t,n,r){this.disabled||Zn(this,{previous:this.state[e],proposed:t,reason:r,getRevision:()=>this.authorRevision,stage:t=>{this.state={...this.state,[e]:t}},rollback:t=>{this.state={...this.state,[e]:t}},canCommit:()=>!this.disabled,commit:t=>{let n=this.presented[e];this.presented={...this.presented,[e]:t},this.state=this.presented,this.requestUpdate(e,n)}},{eventName:n})}choose(e,t){t.stopPropagation(),t.preventDefault();let n=this.getKey(e),r=new Set(this.presented.selectedKeys);t.detail.proposed?r.add(n):r.delete(n),this.propose(`selectedKeys`,Object.freeze([...r]),`en-selection-change`,`checkbox`)}get renderedColumns(){return this.selection===`multiple`?[{key:`_en_selection`,label:this.selectionColumnLabel,headerLabelHidden:!0,className:`en-table-selection`,width:`var(--_en-selection-width)`,renderCell:e=>w`<en-checkbox size="inherit" .disabled=${this.disabled} label=${this.selectionLabel.replaceAll(`{row}`,this.rowLabel(e))} .checked=${this.presented.selectedKeys.includes(this.getKey(e))} @en-change=${t=>this.choose(e,t)}></en-checkbox>`},...this.columns]:this.columns}willUpdate(e){let t=this.renderedColumns;(e.has(`columns`)||e.has(`selection`))&&this.model.setColumns(t.length?t:[{key:`_empty`,label:``}]),(e.has(`items`)||e.has(`getKey`))&&this.model.setItems(this.items),e.has(`filter`)&&this.model.setFilter(this.filter),e.has(`pageSize`)&&this.model.setPageSize(this.pageSize),e.has(`mode`)&&this.model.setMode(this.mode),e.has(`sort`)&&this.model.setSort(this.presented.sort),e.has(`page`)&&this.model.setPage(this.presented.page-1),this.presented={...this.presented,page:this.model.page+1,sort:this.model.sort},this.state=this.presented,(e.has(`columns`)||e.has(`selection`))&&this.controller.invalidateMeasurements()}render(){let e=this.columns.length?this.renderedColumns:[{key:`_empty`,label:this.label,renderCell:()=>``}];return w`<slot name="before"></slot>
      <en-table part="surface" exportparts="viewport,base:table-surface" label=${this.label} sticky=${this.sticky} ?data-en-sticky-selection=${this.selection===`multiple`&&this.stickySelection===`start`}>
        <table part="table" aria-rowcount=${!this.model.items.length||!this.columns.length?2:this.model.rowCount()}>
          <caption part="caption">${this.caption||this.label}</caption>
          ${Gn(e)}
          <thead part="header">${Kn(e,{sort:this.presented.sort,sortLabel:this.sortLabel,onSort:this.disabled?void 0:e=>this.propose(`sort`,Object.freeze(e),`en-sort`,`sort`)})}</thead>
          <tbody part="body">${!this.model.items.length||!this.columns.length?w`<tr><td part="empty" colspan=${Math.max(1,e.length)}>${this.emptyLabel}</td></tr>`:Jn(this.model,e,{rowSelected:e=>this.presented.selectedKeys.includes(this.getKey(e))})}</tbody>
        </table>
      </en-table>
      <en-pagination part="pagination" exportparts="control:pagination-control,previous:pagination-previous,page:pagination-page,next:pagination-next" ?hidden=${this.mode!==`paginated`||this.model.pageCount<2} label=${this.pageLabel} .page=${this.presented.page} .pageCount=${this.model.pageCount} .disabled=${this.disabled}
        @en-change=${e=>{e.stopPropagation(),e.preventDefault(),this.propose(`page`,e.detail.proposed,`en-page-change`,`pagination`)}}></en-pagination>
      <slot name="after"></slot>`}},$n=e=>w`
	<div class="en-table" part="base">
		<div class="en-table__viewport" part="viewport" role="region"
			@focusin=${e.onFocusIn}
			aria-label=${e.label} tabindex=${e.overflowing?`0`:`-1`}>
			<slot @slotchange=${e.onSlotChange}></slot>
		</div>
	</div>
`,er={tagName:`en-table`,elementClass:class extends j{static properties={label:{type:String,useDefault:!0},sticky:{type:String,reflect:!0,useDefault:!0},stickyCaption:{type:Boolean,attribute:`sticky-caption`,reflect:!0},overflowing:{state:!0}};static styles=[R,ct,vt];resizeObserver;resizeWindow;contentObserver;table;insets=new W.State(Object.freeze({blockStart:0,blockEnd:0}));get scrollInsets(){return this.insets.get()}get scrollElement(){return this.renderRoot?.querySelector?.(`.en-table__viewport`)??null}constructor(){super(),this.label=`Table`,this.sticky=`header`,this.stickyCaption=!1,this.overflowing=!0}connectedCallback(){super.connectedCallback(),this.updateComplete.then(()=>{this.isConnected&&this.observeContent()})}disconnectedCallback(){this.stopObserving(),super.disconnectedCallback()}updated(e){(e.has(`sticky`)||e.has(`stickyCaption`))&&this.measure()}stopObserving(){this.contentObserver?.disconnect(),this.contentObserver=void 0,this.resizeObserver?.disconnect(),this.resizeObserver=void 0,this.resizeWindow?.removeEventListener(`resize`,this.measure),this.resizeWindow=void 0}measure=()=>{let e=this.renderRoot.querySelector(`.en-table__viewport`);if(!this.isConnected||!e)return;let t=this.table,n=this.sticky!==`none`&&this.sticky!==`footer`?t?.tHead?.getBoundingClientRect().height??0:0,r=this.sticky===`footer`||this.sticky===`both`?t?.tFoot?.getBoundingClientRect().height??0:0,i=this.stickyCaption&&t?.caption&&this.ownerDocument.defaultView?.getComputedStyle(t.caption).captionSide!==`bottom`?t.caption.getBoundingClientRect().height:0,a=e.clientHeight/2;a>0&&(n+r+i>a&&(i=0),n+r>a&&(r=0),n>a&&(n=0)),this.toggleAttribute(`data-en-table-scroll-header`,n===0),this.toggleAttribute(`data-en-table-scroll-footer`,r===0),this.toggleAttribute(`data-en-sticky-caption-ready`,i>0);let o=this.insets.get();(o.blockStart!==n+i||o.blockEnd!==r)&&this.insets.set(Object.freeze({blockStart:n+i,blockEnd:r}));for(let[e,t]of Object.entries({"--_en-table-sticky-caption-height":i,"--_en-table-sticky-start":n+i,"--_en-table-sticky-end":r})){let n=`${t}px`;this.style.getPropertyValue(e)!==n&&this.style.setProperty(e,n)}this.overflowing=e.scrollWidth>e.clientWidth+1||e.scrollHeight>e.clientHeight+1};observeContent=()=>{this.stopObserving();let e=this.ownerDocument.defaultView,t=this.renderRoot.querySelector(`.en-table__viewport`);if(!this.isConnected||!e||!t)return;let n=this.renderRoot.querySelector(`slot`);if(this.table=n?.assignedElements({flatten:!0}).find(e=>e.localName===`table`),this.table&&(this.contentObserver=new e.MutationObserver(this.observeContent),this.contentObserver.observe(this.table,{childList:!0})),typeof e.ResizeObserver==`function`){this.resizeObserver=new e.ResizeObserver(this.measure),this.resizeObserver.observe(t);for(let e of[this.table,this.table?.tHead,this.table?.tFoot,this.table?.caption])e&&this.resizeObserver.observe(e)}else this.resizeWindow=e,e.addEventListener(`resize`,this.measure);this.measure()};revealFocus=e=>{let t=this.scrollElement,n=e.composedPath(),r=n.find(e=>e instanceof HTMLElement),i=n.find(e=>e instanceof HTMLElement&&!!this.table?.contains(e));if(!t||!r||!i||i.closest(`thead, tfoot, caption`))return;let a=r.getBoundingClientRect(),o=t.getBoundingClientRect(),s=this.ownerDocument.defaultView?.getComputedStyle(r),c=Number.parseFloat(s?.scrollMarginBlockStart??``)||0,l=Number.parseFloat(s?.scrollMarginBlockEnd??``)||0,u=o.top+t.clientTop+this.insets.get().blockStart+c,d=o.top+t.clientTop+t.clientHeight-this.insets.get().blockEnd-l;d<=u||(a.top<u?t.scrollTop-=u-a.top:a.bottom>d&&(t.scrollTop+=Math.min(a.bottom-d,a.top-u)))};render(){return $n({label:this.label,overflowing:this.overflowing,onSlotChange:this.observeContent,onFocusIn:this.revealFocus})}}};function tr(e,t){return t?{...e,flags:{...e.flags,customError:!0},message:t}:e}var nr=class{host;sync;constraintMessage;message=``;shown=!1;constructor(e,t,n){this.host=e,this.sync=t,this.constraintMessage=n,e.addEventListener(`invalid`,t=>{t.target===e&&(this.shown=!0,e.requestUpdate())})}get error(){return this.message}set error(e){let t=this.message;this.message=String(e??``),this.sync(),this.host.requestUpdate(`error`,t)}get visible(){return this.message||(this.shown?this.constraintMessage():``)}reset(){this.shown=!1,this.host.requestUpdate()}},rr=class{host;attribute;read;serialize;write;dirty=!1;applying=!1;reflecting=!1;constructor(e,t,n,r,i){this.host=e,this.attribute=t,this.read=n,this.serialize=r,this.write=i}get value(){return this.read(this.host.getAttribute(this.attribute))}set value(e){let t=this.serialize(e);this.reflecting=!0;try{t===null?this.host.removeAttribute(this.attribute):this.host.setAttribute(this.attribute,t)}finally{this.reflecting=!1}this.attributeChanged()}markDirty(){this.applying||(this.dirty=!0)}attributeChanged(){this.reflecting||(this.dirty||this.apply(),this.host.requestUpdate())}reset(){this.dirty=!1,this.apply()}apply(e=this.value){let t=this.applying;this.applying=!0;try{this.write(e)}finally{this.applying=t}}};function ir(e,t={}){let n=t.normalize??(e=>e),r=t.equals??Object.is,i=n(e),a=new W.State(Object.freeze({value:i,revision:0})),o=e=>{let t=n(e),i=a.get();return!r(i.value,t)&&(a.set(Object.freeze({value:t,revision:i.revision+1})),!0)};return{value:new W.Computed(()=>a.get().value),view:new W.Computed(()=>a.get()),set:o,reset:()=>o(i)}}var ar=class{#e;#t;#n;#r=0;#i=!1;constructor(e,t){this.#e=e,this.#t=t,e.addController(this)}get snapshot(){return this.#t()}hostConnected(){if(this.#i)return;this.#n?.();let e=++this.#r;this.#n=mn(this.#t,()=>{!this.#i&&e===this.#r&&this.#e.requestUpdate()}),this.#e.requestUpdate()}hostDisconnected(){++this.#r,this.#n?.(),this.#n=void 0}dispose(){this.#i=!0,this.hostDisconnected(),this.#e.removeController(this)}},or=[`badInput`,`customError`,`patternMismatch`,`rangeOverflow`,`rangeUnderflow`,`stepMismatch`,`tooLong`,`tooShort`,`typeMismatch`,`valueMissing`],sr=class{#e;#t;#n=!1;constructor(e,t){this.#e=e,this.#t=t,e.addController(this)}get disabled(){return this.#n||(this.#t.disabled?.()??!1)}hostUpdated(){this.sync()}sync(){let{internals:e}=this.#t;if(typeof e.setFormValue!=`function`)return;let t=this.disabled?null:this.#t.value();e.setFormValue(t,this.#t.state?this.#t.state():t);let n=this.#t.control?.()??null;if(n&&(n.disabled=this.disabled),typeof e.setValidity!=`function`)return;if(this.disabled){e.setValidity({});return}let r=this.#t.validate?.();if(r){let t=Object.values(r.flags).some(Boolean);if(t&&!r.message)throw TypeError(`Invalid form state requires a localized validation message.`);e.setValidity(r.flags,t?r.message:``,r.anchor)}else if(n){let t={};for(let e of or)n.validity[e]&&(t[e]=!0);e.setValidity(t,n.validationMessage,n)}else e.setValidity({})}formDisabled(e){this.#n=e,this.sync(),this.#e.requestUpdate()}formReset(){this.#t.onReset(),this.sync(),this.#e.requestUpdate()}formStateRestore(e,t){this.#t.onRestore?.(e,t),this.sync(),this.#e.requestUpdate()}},J=N(`--en-input-border-width`,M(`--en-border-width`)),cr=N(`--en-input-invalid-border-width`,M(`--en-border-invalid-width`)),lr=N(`--en-input-radius`,N(`--en-control-radius`,M(`--en-radius-control`)));function ur(e,t){return l`
    ${e} { border-radius: ${lr}; border-width: ${J}; border-color: ${N(`--en-input-border-color`,N(`--en-control-border-color`,M(`--en-color-boundary`)))}; }
    @media (hover: hover) {
      ${e}:hover:where(:not(:disabled):not([aria-disabled='true']):not(:has(:disabled))) { border-color: var(--en-input-hover-border-color, var(--en-input-border-color, var(--en-control-border-color, ${M(`--en-color-boundary`)}))); }
    }
    ${t} { border-color: ${N(`--en-input-invalid-border-color`,M(`--en-color-danger-text`))}; }
  `}var dr=l`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")`;function Y(e=!1){return e?l`max(${M(`--en-size-target-min`)}, ${M(`--en-size-target-touch`)})`:M(`--en-size-target-min`)}function X(e=!1,t=M(`--en-size-control-min`)){return l`max(${N(`--en-control-min-size`,t)}, ${Y(e)})`}var fr=l`clamp(0ms, var(--en-dialog-enter-duration, ${M(`--en-duration-enter`)}), 500ms)`,pr=l`clamp(0ms, var(--en-dialog-exit-duration, ${M(`--en-duration-exit`)}), 500ms)`,Z=l`clamp(0px, ${M(`--en-motion-surface-offset`)}, 8px)`,mr=l`clamp(.95, ${M(`--en-motion-surface-scale`)}, 1)`,hr=l`var(--_en-surface-duration, 0ms) var(--_en-surface-ease, linear)`,gr=l`opacity var(--_en-surface-opacity-duration, 0ms) var(--_en-surface-ease, linear), translate ${hr}, scale ${hr}, display ${hr} allow-discrete, overlay ${hr} allow-discrete`;function _r(e,t,n,r,i=l``,a=`popup`){let o=a===`dialog`?l`clamp(0ms, var(--en-dialog-enter-duration, ${M(`--en-duration-enter`)}), 500ms)`:l`clamp(0ms, var(--en-popup-enter-duration, ${M(`--en-duration-enter`)}), 500ms)`,s=a===`dialog`?l`clamp(0ms, var(--en-dialog-exit-duration, ${M(`--en-duration-exit`)}), 500ms)`:l`clamp(0ms, var(--en-popup-exit-duration, ${M(`--en-duration-exit`)}), 500ms)`,c=a===`dialog`?l`var(--en-dialog-enter-ease, ${M(`--en-ease-enter`)})`:l`var(--en-popup-enter-ease, ${M(`--en-ease-enter`)})`,u=a===`dialog`?l`var(--en-dialog-exit-ease, ${M(`--en-ease-exit`)})`:l`var(--en-popup-exit-ease, ${M(`--en-ease-exit`)})`,d=l`:where(${e})${i}`,f=l`${t}${i}`,p=l`${n}${i}`;return l`
    @supports (transition-behavior: allow-discrete) and (overlay: auto) {
      ${d} {
        --_en-surface-duration: ${s};
        --_en-surface-opacity-duration: ${s};
        --_en-surface-ease: ${u};
        opacity: 0;
        transition: ${gr};
      }
      ${f} {
        --_en-surface-duration: ${o};
        /* Modal and menu entry keep content opaque. Fade surfaces reverse
           from their current opacity when reopened during exit. */
        --_en-surface-opacity-duration: ${r===`fade`?o:l`0ms`};
        --_en-surface-ease: ${c};
        opacity: 1;
      }
      ${p} { pointer-events: none; }
      ${r===`elevation`?l`
        /* Opaque command content and its primary focus contour are immediate.
           Elevation adds entry paint without corrupting measured iPhone geometry. */
        @keyframes en-surface-elevation { from { box-shadow: none; } }
        ${f} { animation: en-surface-elevation ${o} ${c}; }
      `:l``}
      @starting-style { ${f} { opacity: ${r===`fade`?0:1}; } }
    }
    @media (prefers-reduced-motion: reduce) {
      ${d} { transition: none !important; animation: none !important; }
    }
    @media (forced-colors: active) {
      ${d} { animation: none; }
    }
  `}l`
  ${_r(l`dialog:is(.en-dialog, .en-drawer)`,l`dialog:is(.en-dialog, .en-drawer)[open]`,l`dialog:is(.en-dialog, .en-drawer):not([open])`,`move`,l``,`dialog`)}
  @supports (transition-behavior: allow-discrete) and (overlay: auto) {
    dialog:is(.en-dialog, .en-drawer) {
      --_en-surface-x: 0px;
      --_en-surface-y: ${Z};
      translate: var(--_en-surface-x) var(--_en-surface-y);
      scale: ${mr};
    }
    /* Share modal travel distance; attachment selects its axis and sign.
       Keep the drawer unscaled so its attached edge stays flush. */
    dialog.en-drawer { --_en-surface-x: ${Z}; --_en-surface-y: 0px; scale: 1; }
    dialog.en-drawer:is([data-placement='start'], [data-placement='left']) { --_en-surface-x: calc(-1 * ${Z}); }
    dialog.en-drawer[data-placement='end']:dir(rtl) { --_en-surface-x: calc(-1 * ${Z}); }
    dialog.en-drawer[data-placement='start']:dir(rtl) { --_en-surface-x: ${Z}; }
    dialog.en-drawer:is([data-placement='top'], [data-placement='bottom']) { --_en-surface-x: 0px; --_en-surface-y: ${Z}; }
    dialog.en-drawer[data-placement='top'] { --_en-surface-y: calc(-1 * ${Z}); }
    dialog:is(.en-dialog, .en-drawer)[open] { translate: 0px 0px; scale: 1; }
    @starting-style {
      dialog:is(.en-dialog, .en-drawer)[open] {
        translate: var(--_en-surface-x) var(--_en-surface-y);
        scale: ${mr};
      }
      dialog.en-drawer[open] { scale: 1; }
    }
    dialog:is(.en-dialog, .en-drawer)::backdrop {
      opacity: 0;
      transition: opacity ${pr} var(--en-dialog-exit-ease, ${M(`--en-ease-exit`)}), display ${pr} allow-discrete, overlay ${pr} allow-discrete;
    }
    dialog:is(.en-dialog, .en-drawer)[open]::backdrop {
      opacity: 1;
      transition: opacity ${fr} var(--en-dialog-enter-ease, ${M(`--en-ease-enter`)}), display ${fr} allow-discrete, overlay ${fr} allow-discrete;
    }
    dialog:is(.en-dialog, .en-drawer):not([open])::backdrop { pointer-events: none; }
    @starting-style { dialog:is(.en-dialog, .en-drawer)[open]::backdrop { opacity: 0; } }
  }
  @media (prefers-reduced-motion: reduce) {
    dialog:is(.en-dialog, .en-drawer) { translate: none !important; scale: none !important; }
    dialog:is(.en-dialog, .en-drawer)::backdrop { transition: none !important; }
  }
`;var vr=l`
  .en-radio {
    flex: none;
    inline-size: ${N(`--en-choice-size`,M(`--en-size-icon`))};
    block-size: ${N(`--en-choice-size`,M(`--en-size-icon`))};
    margin: 0;
    accent-color: ${M(`--en-color-action`)};
    appearance: none;
    display: inline-grid;
    /* Keep the inline baseline independent of the checked-state grid dot. */
    vertical-align: middle;
    place-items: center;
    box-sizing: border-box;
    border: ${M(`--en-border-width`)} solid ${M(`--en-color-boundary`)};
    border-radius: ${M(`--en-radius-pill`)};
    background: ${M(`--en-color-surface`)};
    cursor: pointer;
  }
  .en-radio:checked { border-color: ${N(`--en-radio-selected-color`,M(`--en-color-action`))}; }
  .en-radio:checked::before { content: ''; inline-size: ${M(`--en-size-choice-dot`)}; block-size: ${M(`--en-size-choice-dot`)}; border-radius: ${M(`--en-radius-pill`)}; background: ${N(`--en-radio-selected-color`,M(`--en-color-action`))}; }
  .en-radio:not(:disabled):active { border-color: ${M(`--en-color-action-pressed`)}; box-shadow: inset 0 0 0 1px ${M(`--en-color-action-pressed`)}; }
  .en-radio:disabled { cursor: default; background: ${M(`--en-color-surface-subtle`)}; border-color: ${M(`--en-color-boundary`)}; }
  .en-radio:disabled::before { background: ${M(`--en-color-text-muted`)}; }
  @media (forced-colors: active) {
    .en-radio { accent-color: auto; background: Canvas; border-color: CanvasText; }
    .en-radio:checked { background: Canvas; border-color: CanvasText; }
    .en-radio:checked::before { background: CanvasText; }
    .en-radio:not(:disabled):active { border-color: Highlight; box-shadow: none; }
    .en-radio:disabled { background: Canvas; border-color: GrayText; }
    .en-radio:disabled::before { background: GrayText; }
    .en-radio:focus-visible { outline-color: CanvasText; }
  }
`;function yr(e){return l`
    ${e.base} {
      /* Reset each row's state slots: a nested option must not inherit its parent's state. */
      --_en-option-selected-background: initial;
      --_en-option-selected-color: initial;
      --_en-option-active-background: initial;
      --_en-option-active-color: initial;
      --_en-option-hover-background: initial;
      --_en-option-hover-color: initial;
      --_en-option-pressed-background: initial;
      --_en-option-pressed-color: initial;
      --_en-option-disabled-background: initial;
      --_en-option-disabled-color: initial;
      --_en-option-rest-background: var(--en-option-rest-background, var(--en-option-background));
      --_en-option-rest-color: var(--en-option-rest-color, var(--en-option-color));
      background: var(--_en-option-disabled-background, var(--_en-option-pressed-background, var(--_en-option-hover-background, var(--_en-option-active-background, var(--_en-option-selected-background, var(--_en-option-rest-background, ${e.restBackground}))))));
      color: var(--_en-option-disabled-color, var(--_en-option-pressed-color, var(--_en-option-hover-color, var(--_en-option-active-color, var(--_en-option-selected-color, var(--_en-option-rest-color, ${e.restColor}))))));
      font-weight: ${N(`--en-option-font-weight`,l`inherit`)};
    }
    ${e.selected?l`${e.selected} {
      --_en-option-selected-background: ${N(`--en-option-selected-background`,N(`--en-option-background`,M(`--en-color-selected`)))};
      --_en-option-selected-color: ${N(`--en-option-selected-color`,N(`--en-option-color`,e.selectedColor??e.restColor))};
      font-weight: ${N(`--en-option-selected-font-weight`,N(`--en-option-font-weight`,M(`--en-font-label-strong-weight`)))};
    }`:l``}
    @media (hover: hover) { ${e.hover} {
      --_en-option-hover-background: ${N(`--en-option-hover-background`,N(`--en-option-background`,e.hoverBackground))};
      /* With neither override set, the state slot is invalid and falls through
         to active/selected/rest paint, rather than resetting it. */
      --_en-option-hover-color: var(--en-option-hover-color, var(--en-option-color));
    } }
    ${e.focus?l`${e.focus} {
      --_en-option-hover-background: ${N(`--en-option-hover-background`,N(`--en-option-background`,e.hoverBackground))};
      --_en-option-hover-color: var(--en-option-hover-color, var(--en-option-color));
    }`:l``}
    ${e.active?l`${e.active} {
      --_en-option-active-background: var(--en-option-active-background, var(--en-option-background));
      --_en-option-active-color: var(--en-option-active-color, var(--en-option-color));
    }`:l``}
    ${e.pressed} {
      --_en-option-pressed-background: var(--en-option-pressed-background, var(--en-option-background, color-mix(in srgb, ${e.hoverBackground} 82%, currentColor)));
      --_en-option-pressed-color: var(--en-option-pressed-color, var(--en-option-color));
    }
    ${e.disabled} {
      --_en-option-disabled-background: var(--en-option-disabled-background, var(--en-option-background));
      --_en-option-disabled-color: ${N(`--en-option-disabled-color`,N(`--en-option-color`,M(`--en-color-text-muted`)))};
    }
  `}var br=l`
  block-size: ${M(`--en-size-range-track`)};
  border: 0;
  border-radius: ${M(`--en-radius-pill`)};
  background: ${M(`--en-color-boundary`)};
`,xr=l`
  box-sizing: border-box;
  inline-size: ${M(`--en-size-icon`)};
  block-size: ${M(`--en-size-icon`)};
  border: ${M(`--en-border-width`)} solid ${M(`--en-color-action`)};
  border-radius: ${M(`--en-radius-pill`)};
  background: ${M(`--en-color-action`)};
`,Sr=l`outline: ${M(`--en-focus-width`)} solid ${M(`--en-color-focus`)}; outline-offset: ${M(`--en-focus-offset`)};`,Cr=l`
  @supports selector(input::-webkit-slider-thumb) {
    .en-range { appearance: none; background: none; cursor: pointer; }
    .en-range::-webkit-slider-runnable-track { ${br} }
    .en-range::-webkit-slider-thumb { appearance: none; ${xr} margin-block-start: calc((${M(`--en-size-range-track`)} - ${M(`--en-size-icon`)}) / 2); }
    /* Exposed native thumbs own focus. A global halo must not reintroduce a
       rectangular range-host ring; native unsupported fallbacks keep that route. */
    .en-range, .en-range:focus-visible { box-shadow: none; }
    .en-range:focus-visible { outline: none; }
    .en-range:focus-visible::-webkit-slider-thumb { ${Sr} }
    .en-range:disabled::-webkit-slider-thumb { background: ${M(`--en-color-text-muted`)}; border-color: ${M(`--en-color-text-muted`)}; }
    @media (forced-colors: active) {
      .en-range::-webkit-slider-runnable-track { background: ButtonText; }
      .en-range::-webkit-slider-thumb { background: Highlight; border-color: Highlight; }
      .en-range:disabled::-webkit-slider-thumb { background: GrayText; border-color: GrayText; }
      .en-range:focus-visible::-webkit-slider-thumb { outline-color: CanvasText; }
    }
  }
  @supports selector(input::-moz-range-thumb) {
    .en-range { appearance: none; background: none; cursor: pointer; }
    .en-range::-moz-range-track { ${br} }
    .en-range::-moz-range-thumb { ${xr} }
    /* Exposed native thumbs own focus. A global halo must not reintroduce a
       rectangular range-host ring; native unsupported fallbacks keep that route. */
    .en-range, .en-range:focus-visible { box-shadow: none; }
    .en-range:focus-visible { outline: none; }
    .en-range:focus-visible::-moz-range-thumb { ${Sr} }
    .en-range:disabled::-moz-range-thumb { background: ${M(`--en-color-text-muted`)}; border-color: ${M(`--en-color-text-muted`)}; }
    @media (forced-colors: active) {
      .en-range::-moz-range-track { background: ButtonText; }
      .en-range::-moz-range-thumb { background: Highlight; border-color: Highlight; }
      .en-range:disabled::-moz-range-thumb { background: GrayText; border-color: GrayText; }
      .en-range:focus-visible::-moz-range-thumb { outline-color: CanvasText; }
    }
  }
  .en-range:disabled { cursor: default; }
`,wr=l`
  .en-link {
    color: ${M(`--en-color-link`)};
    text-decoration: underline;
    text-underline-offset: ${M(`--en-space-0-5`)};
    overflow-wrap: break-word;
  }
  .en-link:not([aria-disabled='true']):active { text-decoration-thickness: .2em; }
  .en-link:visited { color: ${M(`--en-color-link`)}; }
`,Tr=l`.en-link[aria-disabled='true'] { color: ${M(`--en-color-text-muted`)}; cursor: default; }`,Er=l`.en-link, .en-link:visited { color: LinkText; }`,Dr=l`max(0px, ${N(`--en-segmented-control-frame-inset`,M(`--en-space-1`))})`,Or=l`calc(${Dr} + ${M(`--en-border-width`)})`;function kr(e=!1,t=!1){let n=Y(e),r=M(`--en-space-control-block`),i=M(`--en-border-width`),a=l`calc(${M(`--en-space-1`)} + ${i})`,o=t?l`max(${a}, ${Or})`:a;return l`max(
    ${N(`--en-control-min-size`,M(`--en-size-control-min`))},
    calc(${n} + 2 * ${o}),
    calc(${M(`--en-font-input-size`)} * ${M(`--en-font-input-line-height`)} + 2 * ${r} + 2 * ${i}),
    calc(${M(`--en-font-ui-size`)} * ${M(`--en-font-ui-line-height`)} + 2 * max(${r}, ${o}) + 2 * ${i})
  )`}function Ar(e,t=!1){return l`${e} { --_en-text-control-block-size: ${kr(t)}; }`}function jr(e){return l`${e} {
    box-sizing: border-box;
    min-inline-size: 0;
    min-block-size: ${X()};
    max-inline-size: 100%;
    padding-block: ${M(`--en-space-control-block`)};
    padding-inline: ${N(`--en-control-inline-padding`,M(`--en-space-control-inline`))};
    border: ${M(`--en-border-width`)} solid ${N(`--en-control-border-color`,M(`--en-color-boundary`))};
    border-radius: ${N(`--en-control-radius`,M(`--en-radius-control`))};
    background: ${N(`--en-control-background`,M(`--en-color-surface`))};
    color: ${N(`--en-control-color`,M(`--en-color-text`))};
    font: inherit;
    text-align: start;
  }`}function Mr(e){return l`${e} { min-block-size: var(--_en-text-control-block-size); }`}function Nr(e){return l`${e} {
    color: ${M(`--en-color-text-muted`)};
    background: ${M(`--en-color-surface-subtle`)};
    border-color: ${M(`--en-color-boundary`)};
    cursor: default;
  }`}function Pr(e){return l`${e} { min-block-size: ${X(!0)}; }`}function Fr(e){return l`${e} { min-inline-size: ${X(!0)}; }`}function Ir(e){return l`${e} { transition: none; }`}function Lr(e){return l`${e} { color: CanvasText !important; background: Canvas !important; border-color: ButtonText !important; }`}function Rr(e){return l`${e} { color: GrayText !important; border-color: GrayText !important; }`}var zr=N(`--en-input-inline-padding`,N(`--en-control-inline-padding`,M(`--en-space-control-inline`))),Br=lr,Vr=l`max(0px, ${Br} - ${J})`,Hr=l`max(
  ${M(`--en-space-control-block`)},
  calc((var(--_en-text-control-block-size) - ${M(`--en-font-input-size`)} * ${M(`--en-font-input-line-height`)}) / 2 - ${J})
)`,Ur=L(l`
  /* Compute on each consumer so local token/part overrides retain their scope. */
  ${Ar(l`.en-button:not(.en-icon-button), .en-button[data-icon-only], .en-input, .en-textarea, .en-select, .en-number-input, .en-number-step, .en-color-control`)}
  ${jr(l`.en-control, .en-button, .en-input, .en-textarea, .en-select`)}
  ${Mr(l`.en-button:not(.en-icon-button), .en-input, .en-textarea, .en-select`)}
  /* Field tokens customize inputs without changing action and choice surfaces.
     Family refinements take precedence over shared control defaults. */
  .en-input, .en-textarea, .en-select {
    padding-inline: ${zr};
    background: ${N(`--en-input-background`,N(`--en-control-background`,M(`--en-color-surface`)))};
    color: ${N(`--en-input-color`,N(`--en-control-color`,M(`--en-color-text`)))};
  }
  ${dt}
  ${wr}
  ${Nr(l`:is(.en-button, .en-input, .en-textarea, .en-select, .en-control):is(:disabled, [aria-disabled='true'])`)}
  ${Tr}
  .en-input, .en-textarea, .en-select {
    inline-size: 100%;
    font: ${M(`--en-font-input-weight`)} ${M(`--en-font-input-size`)} / ${M(`--en-font-input-line-height`)} ${M(`--en-font-input-family`)}; font-style: ${M(`--en-font-input-style`)}; letter-spacing: ${M(`--en-font-input-tracking`)};
  }
  /* Apply after the font shorthand so editable numeric content retains equal
     digit widths. Input modes also cover text-based numeric editors. */
  .en-input:is(.en-time-input, [type='number'], [type='date'], [type='time'], [type='datetime-local'], [type='month'], [type='week'], [type='tel']),
  :is(.en-input, .en-textarea):is([inputmode='numeric'], [inputmode='decimal'], [inputmode='tel']) {
    font-variant-numeric: tabular-nums;
  }
  /* Use the shared text-field surface and target envelope around the native
     date editor. Keep its fields, separators and calendar-picker activation. */
  .en-input[type='date'] {
    -webkit-appearance: none;
    appearance: none;
    padding-block: ${Hr};
  }
  .en-input[type='date']::-webkit-datetime-edit { padding: 0; }
  .en-input[type='date']::-webkit-datetime-edit-fields-wrapper { padding-block: 0; }
  .en-input[type='date']::-webkit-datetime-edit-year-field,
  .en-input[type='date']::-webkit-datetime-edit-month-field,
  .en-input[type='date']::-webkit-datetime-edit-day-field { padding-block: 0; }
  .en-input[type='date']::-webkit-date-and-time-value {
    margin-block: 0;
    text-align: inherit;
  }
  .en-input::placeholder, .en-textarea::placeholder { color: ${M(`--en-color-text-muted`)}; opacity: 1; }
  .en-text-input, .en-textarea { padding-block: ${Hr}; }
  .en-textarea { resize: block; }
  .en-input[aria-invalid='true'], .en-textarea[aria-invalid='true'], .en-select[aria-invalid='true'], .en-control[data-invalid] {
    border-color: ${M(`--en-color-danger-text`)};
  }
  .en-input:user-invalid, .en-textarea:user-invalid, .en-select:user-invalid { border-color: ${M(`--en-color-danger-text`)}; }
  /* The text-field marker keeps stronger invalid geometry out of other native controls.
     Preserve border + padding on each edge, including scoped padding/base-border tokens. */
  .en-text-input:is([aria-invalid='true'], :user-invalid) {
    border-width: ${cr};
    padding-block: max(0px, calc(${Hr} + ${J} - ${cr}));
    padding-inline: max(0px, calc(${zr} + ${J} - ${cr}));
  }
  ${ur(l`:is(.en-input, .en-textarea, .en-select, .en-number-group)`,l`:is(.en-input, .en-textarea, .en-select)[aria-invalid='true'], :is(.en-input, .en-textarea, .en-select):user-invalid, .en-number-group[data-invalid]`)}
  .en-input-group { display: flex; align-items: stretch; gap: ${M(`--en-space-1`)}; min-inline-size: 0; }
  .en-input-group > .en-input { flex: 1 1 auto; inline-size: 0; min-inline-size: 0; }
  .en-number-group {
    gap: 0;
    padding: 0;
    border: ${J} solid ${N(`--en-input-border-color`,N(`--en-control-border-color`,M(`--en-color-boundary`)))};
    border-radius: ${Br};
    background: ${N(`--en-input-background`,N(`--en-control-background`,M(`--en-color-surface`)))};
  }
  .en-number-group[data-invalid] { border-color: ${N(`--en-input-invalid-border-color`,M(`--en-color-danger-text`))}; }
  .en-number-group > :is(.en-number-input, .en-number-step) { min-block-size: max(calc(var(--_en-text-control-block-size) - 2 * ${J}), ${M(`--en-size-target-min`)}); }
  .en-number-group > .en-number-input { border: 0; border-radius: 0; background: none; appearance: textfield; }
  .en-number-input::-webkit-inner-spin-button, .en-number-input::-webkit-outer-spin-button { appearance: none; margin: 0; }
  .en-number-step {
    flex: none;
    min-inline-size: ${X()};
    padding-inline: ${M(`--en-space-control-block`)};
    border: 0;
    border-inline-start: ${M(`--en-border-width`)} solid ${M(`--en-color-line`)};
    border-radius: 0;
    background: ${M(`--en-color-surface-subtle`)};
    color: ${M(`--en-color-text`)};
  }
  /* Match the frame's override as well as its token. Keep overflow visible so
     consumer-defined outward focus contours remain intact. */
  .en-number-step:not(:disabled):not([aria-disabled='true']):active { background: var(--en-button-pressed-background, ${M(`--en-color-accent-subtle`)}); }
  .en-number-step:last-child { border-start-end-radius: ${Vr}; border-end-end-radius: ${Vr}; }
  .en-number-step:first-child { border-inline-start: 0; border-inline-end: ${M(`--en-border-width`)} solid ${M(`--en-color-line`)}; border-start-start-radius: ${Vr}; border-end-start-radius: ${Vr}; }

  .en-color-control { cursor: pointer; padding: ${M(`--en-space-control-block`)}; block-size: var(--_en-text-control-block-size); }
  .en-color-control::-webkit-color-swatch-wrapper { padding: 0; }
  .en-color-control::-webkit-color-swatch { border: ${M(`--en-border-width`)} solid ${M(`--en-color-boundary`)}; border-radius: max(0px, ${M(`--en-radius-control`)} - ${M(`--en-space-control-block`)}); }
  .en-color-control::-moz-color-swatch { border: ${M(`--en-border-width`)} solid ${M(`--en-color-boundary`)}; border-radius: max(0px, ${M(`--en-radius-control`)} - ${M(`--en-space-control-block`)}); }
  ${vr}
  .en-checkbox, .en-switch {
    flex: none;
    inline-size: ${N(`--en-choice-size`,M(`--en-size-icon`))};
    block-size: ${N(`--en-choice-size`,M(`--en-size-icon`))};
    margin: 0;
    accent-color: ${M(`--en-color-action`)};
  }
  .en-checkbox {
    appearance: none;
    display: inline-grid;
    place-items: center;
    box-sizing: border-box;
    border: ${M(`--en-border-width`)} solid ${M(`--en-color-boundary`)};
    background: ${M(`--en-color-surface`)};
    cursor: pointer;
  }
  .en-checkbox { border-radius: ${M(`--en-radius-choice`)}; }
  .en-checkbox:checked, .en-checkbox:indeterminate { background: ${M(`--en-color-action`)}; border-color: ${M(`--en-color-action`)}; }
  .en-checkbox:checked::before {
    content: '';
    box-sizing: border-box;
    inline-size: ${M(`--en-size-choice-mark-inline`)};
    block-size: ${M(`--en-size-choice-mark-block`)};
    /* The check is directional artwork, not an inline-layout edge; never mirror it in RTL. */
    border-right: ${M(`--en-size-choice-mark-stroke`)} solid ${M(`--en-color-on-action`)};
    border-bottom: ${M(`--en-size-choice-mark-stroke`)} solid ${M(`--en-color-on-action`)};
    transform: rotate(45deg);
  }
  .en-checkbox:indeterminate::before { content: ''; inline-size: ${M(`--en-size-choice-mark-block`)}; block-size: 0; border: 0; border-block-end: ${M(`--en-size-choice-mark-stroke`)} solid ${M(`--en-color-on-action`)}; transform: none; }
  .en-checkbox:disabled { cursor: default; background: ${M(`--en-color-surface-subtle`)}; border-color: ${M(`--en-color-boundary`)}; }
  .en-checkbox:disabled::before { border-color: ${M(`--en-color-text-muted`)}; }
  .en-switch {
    position: relative;
    appearance: none;
    box-sizing: border-box;
    inline-size: ${N(`--en-switch-inline-size`,M(`--en-size-switch-inline`))};
    block-size: ${N(`--en-switch-block-size`,M(`--en-size-switch-block`))};
    border: ${M(`--en-border-width`)} solid ${M(`--en-color-boundary`)};
    border-radius: ${M(`--en-radius-pill`)};
    background: ${M(`--en-color-surface-subtle`)};
    cursor: pointer;
  }
  .en-switch::before {
    content: '';
    position: absolute;
    inset-block-start: ${M(`--en-space-switch-inset`)};
    inset-inline-start: ${M(`--en-space-switch-inset`)};
    inline-size: ${N(`--en-switch-thumb-size`,M(`--en-size-switch-thumb`))};
    block-size: ${N(`--en-switch-thumb-size`,M(`--en-size-switch-thumb`))};
    border-radius: ${M(`--en-radius-pill`)};
    background: ${M(`--en-color-text-muted`)};
    transition: inset-inline-start ${M(`--en-duration-fast`)} ${M(`--en-ease-standard`)};
  }
  .en-switch:checked { background: ${M(`--en-color-action`)}; border-color: ${M(`--en-color-action`)}; }
  .en-switch:checked::before { inset-inline-start: calc(100% - ${N(`--en-switch-thumb-size`,M(`--en-size-switch-thumb`))} - ${M(`--en-space-switch-inset`)}); background: ${M(`--en-color-on-action`)}; }
  .en-switch:disabled { cursor: default; border-color: ${M(`--en-color-boundary`)}; background: ${M(`--en-color-surface-subtle`)}; }
  :is(.en-checkbox, .en-switch):not(:disabled):active { border-color: ${M(`--en-color-action-pressed`)}; box-shadow: inset 0 0 0 1px currentColor; }
  .en-switch:disabled::before { background: ${M(`--en-color-text-muted`)}; }
  .en-range { inline-size: 100%; min-inline-size: ${M(`--en-size-target-min`)}; min-block-size: ${X()}; margin: 0; accent-color: ${M(`--en-color-action`)}; }
  .en-range-row { display: flex; align-items: center; gap: ${M(`--en-space-3`)}; min-inline-size: 0; }
  .en-range-row > .en-range { flex: 1 1 auto; inline-size: 0; }
  .en-range-row[data-editable] { flex-wrap: wrap; }
  .en-range-row > .en-range-editor {
    flex: 0 1 calc(3 * ${M(`--en-size-control-min`)});
    inline-size: calc(3 * ${M(`--en-size-control-min`)});
    min-inline-size: min(100%, ${M(`--en-size-target-min`)});
    font-variant-numeric: tabular-nums;
  }
  /* The value axis alone becomes vertical. Labels, output and number editing
     retain the surrounding writing direction and normal text layout. */
  .en-range-row[data-orientation='vertical'] { flex-direction: column; flex-wrap: nowrap; }
  .en-range-row[data-orientation='vertical'] > .en-range {
    writing-mode: vertical-lr;
    direction: rtl;
    flex: none;
    inline-size: ${N(`--en-slider-length`,M(`--en-size-range-length`))};
    min-inline-size: ${X()};
    block-size: ${X()};
  }
  .en-range-row[data-orientation='vertical'] > .en-range-editor {
    flex: none;
    inline-size: min(100%, calc(3 * ${M(`--en-size-control-min`)}));
  }
  .en-range-error[data-pending] { visibility: hidden; }
  .en-range-row > output { flex: none; font-variant-numeric: tabular-nums; color: ${M(`--en-color-text`)}; }
  ${ht}
  ${_t}
  ${I(l`.en-number-group > .en-number-input`,{family:`input`,inset:!0,halo:!1})}
  ${I(l`.en-number-group > .en-number-step`,{family:`button`,inset:!0,halo:!1})}
  ${Cr}
  @media (any-pointer: coarse) {
    ${Ar(l`.en-button:not(.en-icon-button), .en-button[data-icon-only], .en-input, .en-textarea, .en-select, .en-number-input, .en-number-step, .en-color-control`,!0)}
    ${Pr(l`.en-button, .en-control, .en-input, .en-textarea, .en-select, .en-range`)}
    .en-range-row[data-orientation='vertical'] > .en-range { min-inline-size: ${X(!0)}; }
    ${Mr(l`.en-button:not(.en-icon-button), .en-input, .en-textarea, .en-select`)}
    .en-color-control { block-size: var(--_en-text-control-block-size); }
    ${Fr(l`.en-icon-button, .en-number-step`)}
    .en-number-group > :is(.en-number-input, .en-number-step) { min-block-size: max(calc(var(--_en-text-control-block-size) - 2 * ${J}), ${Y(!0)}); }
  }
  @media (prefers-reduced-motion: reduce) { ${Ir(l`.en-button, .en-switch::before`)} }
  @media (forced-colors: active) {
    ${Lr(l`.en-button, .en-control, .en-input, .en-textarea, .en-select, .en-number-group`)}
    ${Er}
    ${Rr(l`:is(.en-button, .en-control, .en-input, .en-textarea, .en-select):is(:disabled, [aria-disabled='true']), .en-link[aria-disabled='true']`)}
    ${mt}
    .en-checkbox, .en-switch, .en-range { accent-color: auto; }
    .en-checkbox { background: Canvas; border-color: CanvasText; }
    .en-checkbox:checked, .en-checkbox:indeterminate { background: Canvas; border-color: CanvasText; }
    .en-checkbox::before { border-color: CanvasText; }
    .en-checkbox:disabled { background: Canvas; border-color: GrayText; }
    .en-checkbox:disabled::before { border-color: GrayText; }
    .en-checkbox:focus-visible, .en-switch:focus-visible { outline-color: CanvasText; }
    .en-switch { background: Canvas; border-color: ButtonText; }
    .en-switch::before { background: ButtonText; }
    .en-switch:checked { background: Highlight; border-color: Highlight; }
    .en-switch:checked::before { background: HighlightText; }
    .en-switch:disabled { background: Canvas; border-color: GrayText; }
    :is(.en-checkbox, .en-switch):not(:disabled):active { border-color: Highlight; box-shadow: none; }
  .en-switch:disabled::before { background: GrayText; }
  }
`),Wr=N(`--en-option-list-radius`,N(`--en-overlay-radius`,M(`--en-radius-container`))),Gr=l`max(${N(`--en-option-list-padding`,N(`--en-overlay-padding`,M(`--en-space-1`)))}, ${F({family:`option`,inset:!0})})`;L(l`
  .en-select { min-inline-size: 0; max-inline-size: 100%; white-space: nowrap; text-overflow: ellipsis; }
  .en-select > button { display: none; }
  /* Styling the closed control does not replace its OS picker. Keep this
     fallback outside base-select; ordinary select pseudos are not portable. */
  @supports selector(:has(> .en-select)) {
    @supports not ((appearance: base-select) and selector(::picker(select))) {
      .en-select {
        -webkit-appearance: none;
        appearance: none;
        padding-inline-end: calc(${zr} + ${M(`--en-size-icon`)} + ${M(`--en-space-icon-label`)});
        min-block-size: max(var(--_en-text-control-block-size), calc(${M(`--en-size-icon`)} + 2 * ${M(`--en-space-control-block`)} + 2 * ${M(`--en-border-width`)}));
      }
      .en-field-focus-frame:has(> .en-select)::before {
        content: '';
        position: absolute;
        z-index: 1;
        inset-inline-end: calc(${zr} + ${M(`--en-border-width`)});
        inset-block-start: 50%;
        translate: 0 -50%;
        inline-size: ${M(`--en-size-icon`)};
        block-size: ${M(`--en-size-icon`)};
        color: ${M(`--en-color-text-muted`)};
        background-color: currentColor;
        mask: ${dr} center / contain no-repeat;
        pointer-events: none;
      }
      @media (forced-colors: active) {
        .en-field-focus-frame:has(> .en-select)::before { forced-color-adjust: none; color: ButtonText; }
        .en-field-focus-frame:has(> .en-select:disabled)::before { color: GrayText; }
      }
    }
  }
  @supports (appearance: base-select) and selector(::picker(select)) {
    .en-select, .en-select::picker(select) { appearance: ${N(`--en-select-appearance`,l`base-select`)}; }
    .en-select { align-items: center; gap: ${M(`--en-space-icon-label`)}; }
    /* Give the browser-owned label a shrinkable box separate from the caret.
       The implicit select button's anonymous text cannot be truncated reliably. */
    .en-select > button { all: unset; display: block; flex: 1; min-inline-size: 0; }
    .en-select selectedcontent { display: block; min-inline-size: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .en-select::picker(select) {
      padding: ${Gr};
      border: ${M(`--en-border-width`)} solid ${N(`--en-option-list-border-color`,N(`--en-overlay-border-color`,M(`--en-color-boundary`)))};
      border-radius: ${Wr};
      background: ${N(`--en-option-list-background`,N(`--en-overlay-background`,M(`--en-color-surface-raised`)))};
      color: ${N(`--en-option-list-color`,N(`--en-overlay-color`,M(`--en-color-text`)))};
      box-shadow: ${N(`--en-option-list-shadow`,M(`--en-shadow-overlay`))};
      max-block-size: min(${N(`--en-option-list-max-block-size`,N(`--en-overlay-max-block-size`,M(`--en-layout-panel-preferred`)))}, calc(100dvh - ${M(`--en-space-8`)}));
      overflow: auto;
    }
    ${_r(l`.en-select`,l`.en-select:open`,l`.en-select:not(:open)`,`fade`,l`::picker(select)`)}
    .en-select option {
      white-space: normal; overflow-wrap: anywhere;
      position: relative;
      min-block-size: ${X()};
      padding: ${N(`--en-option-block-padding`,M(`--en-space-control-block`))} ${N(`--en-option-inline-padding`,M(`--en-space-control-inline`))};
      border-radius: ${N(`--en-option-radius`,l`max(0px, ${Wr} - ${Gr} - ${M(`--en-border-width`)})`)};
    }
    .en-select option + option { margin-block-start: ${N(`--en-option-list-gap`,l`0px`)}; }
    ${yr({base:l`.en-select option`,selected:l`.en-select option:checked`,hover:l`.en-select option:not(:disabled):hover`,focus:l`.en-select option:not(:disabled):focus-visible`,pressed:l`.en-select option:not(:disabled):active`,disabled:l`.en-select option:disabled`,restBackground:l`transparent`,restColor:N(`--en-option-list-color`,N(`--en-overlay-color`,l`inherit`)),selectedColor:N(`--en-option-list-color`,N(`--en-overlay-color`,M(`--en-color-action-text`))),hoverBackground:M(`--en-color-selected`)})}
    .en-select option:not(:disabled):focus-visible { z-index: 1; }
    @media (hover: hover) { .en-select option:not(:disabled):hover { z-index: 1; } }
    /* Native :active is pressed activation, not the combobox's keyboard candidate. */
    ${st(l`.en-select option:not(:disabled):focus-visible`,{family:`option`,inset:!0,restSelector:l`.en-select option`})}
    @media (hover: hover) { ${st(l`.en-select option:not(:disabled):hover`,{family:`option`,inset:!0,restSelector:l`.en-select option`})} }
    .en-select::picker-icon {
      content: '';
      inline-size: ${M(`--en-size-icon`)};
      block-size: ${M(`--en-size-icon`)};
      flex: none;
      color: ${M(`--en-color-text-muted`)};
      background-color: currentColor;
      mask: ${dr} center / contain no-repeat;
    }
    @media (any-pointer: coarse) { .en-select option { min-block-size: ${X(!0)}; } }
    @media (forced-colors: active) {
      .en-select::picker(select) { background: Canvas; color: CanvasText; border-color: ButtonText; box-shadow: none; }
      .en-select option { background: Canvas; color: CanvasText; }
      .en-select option:checked, .en-select option:not(:disabled):focus-visible { background: Highlight; color: HighlightText; outline-color: HighlightText; }
      @media (hover: hover) { .en-select option:not(:disabled):hover { background: Highlight; color: HighlightText; outline-color: HighlightText; } }
      .en-select option:disabled { color: GrayText; }
      /* Keep the decorative mask visible while using the user's system colors. */
      .en-select::picker-icon { forced-color-adjust: none; color: ButtonText; }
      .en-select:disabled::picker-icon { color: GrayText; }
    }
  }
`);var Kr=L(l`
  .en-field, .en-rating-field { --_en-field-gap: ${N(`--en-field-gap`,M(`--en-space-label-control`))}; }
  .en-field { display: flex; flex-direction: column; min-inline-size: 0; gap: 0; }
  .en-field > :not(:first-child):not(.en-description),
  .en-choice-content > :not(:first-child):not(.en-description) { margin-block-start: var(--_en-field-gap); }
  /* A fieldset legend already separates its first content through its margin. */
  .en-field > .en-legend + :not(.en-description) { margin-block-start: 0; }
  .en-label { display: block; color: ${M(`--en-color-text`)}; font-weight: ${M(`--en-font-label-strong-weight`)}; overflow-wrap: break-word; }
  .en-description, .en-error { margin: 0; font-size: ${M(`--en-font-ui-size`)}; line-height: ${M(`--en-font-body-line-height`)}; overflow-wrap: break-word; }
  /* No box or gap is created by the empty fallback. An assigned root remains
     present even when its light DOM is empty: it may render its own shadow. */
  .en-description { display: flow-root; color: ${M(`--en-color-text-muted`)}; }
  .en-description-fallback,
  .en-description > slot::slotted(:not([hidden])) { display: block; margin-block-start: var(--_en-field-gap); }
  .en-description-fallback:empty { display: none; }
  .en-error { color: ${M(`--en-color-danger-text`)}; }
  .en-choice { display: flex; align-items: center; gap: ${M(`--en-space-icon-label`)}; min-block-size: ${X()}; min-inline-size: ${M(`--en-size-target-min`)}; cursor: pointer; }
  .en-choice > :where(.en-label, .en-choice-content) { min-inline-size: 0; }
  .en-choice-content { --_en-field-gap: ${N(`--en-field-gap`,M(`--en-space-control-description`))}; display: flex; flex-direction: column; gap: 0; }
  .en-fieldset { margin: 0; padding: 0; min-inline-size: 0; border: 0; }
  .en-legend { padding: 0; margin-block-end: ${M(`--en-space-label-control`)}; font-weight: ${M(`--en-font-label-strong-weight`)}; }
  .en-form-stack { display: flex; flex-direction: column; gap: ${M(`--en-space-fields`)}; }
  .en-validation-summary { padding: ${M(`--en-space-panel`)}; border: ${M(`--en-border-width`)} solid ${M(`--en-color-danger-text`)}; border-radius: ${M(`--en-radius-container`)}; }
  .en-validation-summary :where(ul, ol) { padding-inline-start: ${M(`--en-space-6`)}; }
  @media (any-pointer: coarse) { .en-choice { min-block-size: ${X(!0)}; min-inline-size: ${Y(!0)}; } }
  @media (forced-colors: active) { .en-label, .en-description, .en-error { color: CanvasText; } .en-validation-summary { border-color: CanvasText; } }
`),qr=L(l`
  /* Recompute for both frame and item; descendant overrides stay effective. */
  .en-segmented-control, .en-segmented-item {
    --_en-text-control-block-size: ${kr(!1,!0)};
  }
  .en-option, .en-tab, .en-accordion-trigger {
    min-inline-size: ${M(`--en-size-target-min`)};
    min-block-size: ${X()};
    padding-block: ${M(`--en-space-control-block`)};
    padding-inline: ${M(`--en-space-control-inline`)};
    color: ${N(`--en-option-color`,M(`--en-color-text`))};
    font: inherit;
    text-align: start;
    overflow-wrap: break-word;
    cursor: pointer;
  }
  .en-option {
    display: flex;
    align-items: center;
    gap: ${M(`--en-space-icon-label`)};
    border-radius: ${N(`--en-option-radius`,M(`--en-radius-control`))};
    background: ${N(`--en-option-background`,M(`--en-color-surface`))};
  }
  ${yr({base:l`.en-option`,selected:l`.en-option[aria-selected='true'], .en-option[aria-checked='true'], .en-option[data-selected]`,hover:l`.en-option:not([aria-disabled='true']):hover`,active:l`.en-option[data-active]`,pressed:l`.en-option:not([aria-disabled='true']):active`,disabled:l`.en-option[aria-disabled='true']`,restBackground:M(`--en-color-surface`),restColor:M(`--en-color-text`),hoverBackground:M(`--en-color-surface-subtle`)})}
  /* Keep the native recipe's visible keyboard candidate fallback. */
  .en-option[data-active] { --_en-option-active-background: var(--en-option-active-background, var(--en-option-background, ${M(`--en-color-surface-subtle`)})); }
  .en-option[aria-disabled='true'] { cursor: default; }
  .en-listbox, .en-tree { display: flex; flex-direction: column; gap: ${M(`--en-space-1`)}; min-inline-size: 0; }
  .en-tree-group { padding-inline-start: ${M(`--en-space-4`)}; }
  .en-choice-group, .en-rating, .en-toolbar, .en-segmented { display: flex; align-items: center; flex-wrap: wrap; gap: ${M(`--en-space-actions`)}; min-inline-size: 0; }
  .en-choice-group[data-orientation='vertical'], .en-choice-group[aria-orientation='vertical'] { flex-direction: column; align-items: stretch; }
  .en-choice-group > slot, .en-rating > slot, .en-toolbar > slot, .en-segmented > slot { display: contents; }
  .en-rating-item, .en-rating-clear, .en-segmented-item {
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-inline-size: ${M(`--en-size-target-min`)};
    min-block-size: ${X()};
    border: ${M(`--en-border-width`)} solid transparent;
    border-radius: ${M(`--en-radius-control`)};
    color: ${M(`--en-color-text`)};
    cursor: pointer;
    overflow-wrap: break-word;
  }
  .en-rating-values {
    display: flex;
    flex-wrap: wrap;
    gap: ${M(`--en-space-0-5`)};
    min-inline-size: 0;
    max-inline-size: 100%;
  }
  /* Preserve each target instead of squeezing stars to keep a row on one line. */
  .en-rating-item {
    --_en-rating-target-min: ${M(`--en-size-target-min`)};
    --_en-rating-target-size: max(${X()}, var(--_en-rating-target-min), calc(${M(`--en-size-icon`)} + 2 * ${M(`--en-space-control-block`)} + 2 * ${M(`--en-border-width`)}));
    flex: 0 0 auto;
    inline-size: var(--_en-rating-target-size);
    block-size: var(--_en-rating-target-size);
    padding: ${M(`--en-space-control-block`)};
    border-radius: ${N(`--en-rating-star-radius`,M(`--en-radius-control`))};
  }
  .en-rating-clear { max-inline-size: 100%; }
  .en-rating-clear, .en-segmented-item { padding: ${M(`--en-space-control-block`)} ${M(`--en-space-control-inline`)}; }
  .en-rating-clear { color: ${M(`--en-color-text-muted`)}; }
  .en-rating-clear:has(:checked) { background: ${M(`--en-color-selected`)}; color: ${M(`--en-color-action-text`)}; border-color: ${M(`--en-color-accent-border`)}; }
  .en-rating-star { font-size: ${M(`--en-size-icon`)}; line-height: 1; color: ${M(`--en-color-text-muted`)}; }
  .en-rating-star[data-filled] { color: ${M(`--en-color-action-text`)}; }
  .en-rating-item:has(:disabled), .en-rating-clear:has(:disabled), .en-segmented-item[data-disabled] { cursor: default; color: ${M(`--en-color-text-muted`)}; }
  .en-rating-item:has(:disabled) .en-rating-star { color: ${M(`--en-color-text-muted`)}; }
  ${st(l`.en-rating-item:has(:focus-visible), .en-rating-clear:has(:focus-visible), .en-segmented-item:has(:focus-visible)`)}
  .en-segmented-control { display: flex; align-items: stretch; flex-wrap: wrap; gap: ${M(`--en-space-0-5`)}; min-inline-size: 0; min-block-size: var(--_en-text-control-block-size); padding: ${Dr}; border: ${M(`--en-border-width`)} solid ${M(`--en-color-line`)}; border-radius: ${N(`--en-control-radius`,M(`--en-radius-control`))}; background: ${M(`--en-color-surface-subtle`)}; }
  .en-segmented-item {
    flex: 1 1 auto;
    /* The shared control height includes the frame; each label keeps its target floor. */
    min-block-size: max(calc(var(--_en-text-control-block-size) - 2 * ${Or}), ${M(`--en-size-target-min`)});
    padding-block: max(0px, calc(${M(`--en-space-control-block`)} - ${Or}));
    border-radius: max(0px, ${N(`--en-control-radius`,M(`--en-radius-control`))} - ${Or});
    text-align: center;
  }
  .en-segmented-item[data-selected] { background: ${M(`--en-color-surface`)}; border-color: ${M(`--en-color-boundary`)}; color: ${M(`--en-color-action-text`)}; font-weight: ${M(`--en-font-label-strong-weight`)}; }
  @media (hover: hover) { .en-segmented-item:not([data-disabled]):hover { background: ${M(`--en-color-selected`)}; } }
  .en-segmented-item:not([data-disabled]):active, .en-rating-item:not(:has(:disabled)):active, .en-rating-clear:not(:has(:disabled)):active, .en-accordion-trigger:not(:disabled):not([aria-disabled='true']):active { background: ${M(`--en-color-accent-subtle`)}; }
  .en-segmented-item[data-disabled] { color: ${M(`--en-color-text-muted`)}; }
  .en-segmented-label { min-inline-size: 0; }
  .en-tabs { min-inline-size: 0; isolation: isolate; }
  .en-tab-list { position: relative; display: flex; flex-wrap: wrap; gap: ${M(`--en-space-1`)}; min-inline-size: 0; border-block-end: ${M(`--en-border-width`)} solid ${M(`--en-color-line`)}; }
  .en-tab-list > slot { display: contents; }
  /* Raise focus paint within the tabs, including over following rows and panels.
     Slotted hosts and native tabs are flex items; their z-index needs no positioning. */
  .en-tab-list:focus-within { z-index: 1; }
  .en-tab-list > slot::slotted(:focus-within), .en-tab-list > .en-tab:focus-within { z-index: 1; }
  .en-tab-list[aria-orientation='vertical'], .en-tab-list[data-orientation='vertical'] { flex-direction: column; border-block-end: 0; border-inline-end: ${M(`--en-border-width`)} solid ${M(`--en-color-line`)}; }
  .en-tab {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: ${M(`--en-space-icon-label`)};
    border: 0;
    border-block-end: ${M(`--en-size-tab-indicator`)} solid ${M(`--en-color-line`)};
    background: ${N(`--en-tab-background`,M(`--en-color-surface`))};
    color: ${N(`--en-tab-color`,M(`--en-color-text`))};
  }
  @media (hover: hover) { .en-tab:not([aria-disabled='true']):hover { background: ${N(`--en-tab-hover-background`,N(`--en-tab-background`,M(`--en-color-surface-subtle`)))}; color: ${N(`--en-tab-hover-color`,N(`--en-tab-color`,M(`--en-color-text`)))}; } }
  .en-tab[aria-selected='true'], :host([role='tab'][aria-selected='true']) .en-tab {
    color: ${N(`--en-tab-selected-color`,N(`--en-tab-color`,M(`--en-color-action-text`)))};
    border-block-end-color: ${N(`--en-tab-indicator-color`,M(`--en-color-action`))};
    background: ${N(`--en-tab-selected-background`,N(`--en-tab-background`,M(`--en-color-selected`)))};
    font-weight: ${M(`--en-font-label-strong-weight`)};
  }
  .en-tab:not([aria-disabled='true']):not(:host([aria-disabled='true']) *):active { background: ${N(`--en-tab-pressed-background`,M(`--en-color-accent-subtle`))}; }
  .en-tab[aria-disabled='true'], :host([role='tab'][aria-disabled='true']) .en-tab { color: ${M(`--en-color-text-muted`)}; cursor: default; }
  .en-tab-panel { min-inline-size: 0; padding-block: ${M(`--en-space-4`)}; }
  .en-accordion { display: flex; flex-direction: column; min-inline-size: 0; isolation: isolate; }
  .en-accordion > slot { display: contents; }
  /* Keep the focused item's outline above adjacent surfaces within this group.
     Slotted hosts are flex items, so no positioned containing block is needed. */
  .en-accordion > slot::slotted(:focus-within) { z-index: 1; }
  .en-accordion-item { border-block-end: ${M(`--en-border-width`)} solid ${M(`--en-color-line`)}; min-inline-size: 0; }
  .en-accordion-trigger { display: flex; align-items: center; justify-content: space-between; gap: ${M(`--en-space-icon-label`)}; inline-size: 100%; border: 0; background: ${M(`--en-color-surface`)}; font-weight: ${M(`--en-font-label-strong-weight`)}; }
  @media (hover: hover) { .en-accordion-trigger:hover { background: ${M(`--en-color-surface-subtle`)}; } }
  .en-accordion-trigger[aria-disabled='true'], .en-accordion-trigger:disabled { color: ${M(`--en-color-text-muted`)}; cursor: default; }
  .en-accordion-panel { padding-block: ${M(`--en-space-3`)} ${M(`--en-space-4`)}; padding-inline: ${M(`--en-space-control-inline`)}; }
  ${ht}
  @media (any-pointer: coarse) {
    .en-option, .en-tab, .en-accordion-trigger, .en-rating-item, .en-rating-clear { min-inline-size: ${Y(!0)}; min-block-size: ${X(!0)}; }
    .en-segmented-control, .en-segmented-item { --_en-text-control-block-size: ${kr(!0,!0)}; }
    .en-segmented-item { min-inline-size: ${Y(!0)}; min-block-size: max(calc(var(--_en-text-control-block-size) - 2 * ${Or}), ${Y(!0)}); }
    .en-rating-item { --_en-rating-target-min: ${Y(!0)}; min-inline-size: ${Y(!0)}; }
  }
  @media (forced-colors: active) {
    .en-option, .en-tab, .en-accordion-trigger { background: Canvas; color: CanvasText; }
    .en-option[aria-selected='true'], .en-option[aria-checked='true'], .en-option[data-selected], .en-tab[aria-selected='true'], :host([role='tab'][aria-selected='true']) .en-tab { background: Highlight; color: HighlightText; border-color: Highlight; }
    .en-option[aria-disabled='true'], .en-tab[aria-disabled='true'], :host([role='tab'][aria-disabled='true']) .en-tab { color: GrayText; }
    .en-segmented-control { background: Canvas; border-color: CanvasText; }
    .en-segmented-item { color: CanvasText; }
    .en-segmented-item[data-selected], .en-rating-clear:has(:checked) { background: Highlight; color: HighlightText; border-color: Highlight; }
    @media (hover: hover) { .en-segmented-item:not([data-disabled]):hover { background: Highlight; color: HighlightText; } }
    /* Chromium can draw an opaque text backplate even for explicit system colors.
       Only this text span avoids that second adjustment; its inherited foreground
       and the parent surface still come entirely from the user's system palette. */
    .en-segmented-label { forced-color-adjust: none; color: inherit; background: none; }
    .en-segmented-label[data-rich] { forced-color-adjust: auto; }
    .en-rating-star { color: CanvasText; }
    .en-rating-star[data-filled] { color: Highlight; }
    .en-segmented-item[data-disabled] { background: Canvas; color: GrayText; border-color: GrayText; }
    .en-rating-item:has(:disabled) .en-rating-star, .en-rating-clear:has(:disabled) { color: GrayText; }
    .en-rating-item:has(:focus-visible), .en-rating-clear:has(:focus-visible), .en-segmented-item:has(:focus-visible) { outline-color: Highlight; }
  }
`);function Jr(e,t=`description`){return w`<div id="description" part=${t} class="en-description"><slot name="description"><span class="en-description-fallback">${e||D}</span></slot></div>`}function Yr(e,t){return w`<div part="field" class="en-field">
    <label class="en-choice" part="label">
      <input part="control" class=${`en-${e.kind}`} type=${e.kind===`radio`?`radio`:`checkbox`}
        role=${e.kind===`switch`?`switch`:D}
        ?checked=${e.checked} aria-checked=${e.kind===`checkbox`&&e.indeterminate?`mixed`:D}
        .value=${e.value} ?disabled=${e.disabled} ?required=${e.required}
        tabindex=${e.tabIndex} aria-labelledby="label-text" aria-describedby=${e.error?`description error`:`description`} aria-invalid=${e.error?`true`:D}
        @change=${t}>
      <span class="en-label" id="label-text" part="label-text"><slot name="label"><slot>${e.label}</slot></slot></span>
    </label>
    ${Jr(e.description)}
    ${e.error?w`<div id="error" part="error" class="en-error">${e.error}</div>`:D}
  </div>`}var Xr=class extends j{static properties={error:{noAccessor:!0},validationText:{attribute:`validation-text`},checked:{type:Boolean,noAccessor:!0,attribute:!1},defaultChecked:{type:Boolean,attribute:`checked`,noAccessor:!0},disabled:{type:Boolean,reflect:!0},required:{type:Boolean,reflect:!0},name:{reflect:!0},value:{},label:{},description:{}};static styles=[R,ct,Ur,Kr,qr];static formAssociated=!0;checkedDefaults=new rr(this,`checked`,e=>e!==null,e=>e?``:null,e=>{this.checked=e});feedback=new nr(this,()=>{this.syncForm()},()=>this.validationMessage);get error(){return this.feedback.error}set error(e){this.feedback.error=e}get visibleError(){return this.feedback.visible}get defaultChecked(){return this.checkedDefaults.value}set defaultChecked(e){this.checkedDefaults.value=!!e}attributeChangedCallback(e,t,n){if(e===`checked`){this.checkedDefaults.attributeChanged();return}super.attributeChangedCallback(e,t,n)}checkedModel=ir(!1);signalController=new ar(this,()=>this.checkedModel.view.get());authorRevision=0;formDisabled=!1;internals=typeof this.attachInternals==`function`?this.attachInternals():void 0;formController=this.internals?new sr(this,{internals:this.internals,control:()=>this.nativeControl,value:()=>this.formValue,state:()=>this.checked?`checked`:`unchecked`,disabled:()=>this.effectiveDisabled,onReset:()=>{this.feedback.reset(),this.checkedDefaults.reset(),this.syncControl()},onRestore:e=>{typeof e==`string`&&(this.checked=e===`checked`),this.syncControl()},validate:()=>this.formValidation()}):void 0;constructor(){super(),this.disabled=!1,this.required=!1,this.name=``,this.value=`on`,this.validationText=``,this.label=``,this.description=``}get checked(){return this.checkedModel.value.get()}set checked(e){this.checkedDefaults.markDirty(),++this.authorRevision,this.setChecked(!!e)}setChecked(e){let t=this.checked;this.checkedModel.set(e),this.requestUpdate(`checked`,t),this.syncForm()}get mixed(){return!1}get effectiveDisabled(){return this.disabled||this.formDisabled}get controlTabIndex(){return 0}get nativeControl(){return this.renderRoot?.querySelector(`input`)??null}get formValue(){return this.checked?this.value:null}focus(e){this.nativeControl?.focus(e)}get form(){return this.internals?.form??null}get labels(){return this.internals?.labels}get willValidate(){return this.internals?.willValidate??!1}get validity(){return this.internals?.validity}get validationMessage(){return this.internals?.validationMessage??``}checkValidity(){return this.syncForm(),this.internals?.checkValidity?.()??!0}reportValidity(){return this.syncForm(),this.internals?.reportValidity?.()??!0}formDisabledCallback(e){this.formDisabled=e,this.requestUpdate(),this.formController?.formDisabled(e)}formResetCallback(){this.formController?.formReset()}formStateRestoreCallback(e,t=`restore`){this.formController?.formStateRestore(e,t)}formValidation(){let e=this.required&&!this.checked&&!this.effectiveDisabled;return tr({flags:e?{valueMissing:!0}:{},message:e?this.validationText||this.nativeControl?.validationMessage||`Please select this option.`:``,anchor:this.nativeControl??void 0},this.error)}syncForm(){this.formController?.sync()}syncControl(){this.nativeControl&&(this.nativeControl.checked=this.checked,this.nativeControl.indeterminate=this.mixed)}handleChange(e){if(this.effectiveDisabled){this.syncControl();return}this.checkedDefaults.markDirty();let t=this.nativeControl?.checked??!this.checked,n=this.isConnected;Zn(this,{previous:this.checked,proposed:t,reason:`toggle`,getRevision:()=>this.authorRevision,canCommit:()=>!this.effectiveDisabled&&(!n||this.isConnected),stage:e=>{this.setChecked(e),this.syncControl()},rollback:e=>{this.setChecked(e),this.syncControl()},commit:()=>{this.didCommit(),this.syncForm()}}),this.syncControl()}didCommit(){}updated(e){this.syncForm(),this.syncControl()}render(){return Yr({kind:this.kind,checked:this.checked,indeterminate:this.mixed,disabled:this.effectiveDisabled,required:this.required,value:this.value,label:this.label,description:this.description,error:this.visibleError,tabIndex:this.controlTabIndex},e=>this.handleChange(e))}},Zr={tagName:`en-checkbox`,elementClass:class extends Xr{static properties={...Xr.properties,indeterminate:{type:Boolean,noAccessor:!0}};mixedState=!1;get indeterminate(){return this.mixedState}set indeterminate(e){++this.authorRevision,this.setIndeterminate(!!e)}setIndeterminate(e){let t=this.mixedState;this.mixedState=e,this.requestUpdate(`indeterminate`,t),this.syncControl()}get kind(){return`checkbox`}get mixed(){return this.indeterminate}didCommit(){this.setIndeterminate(!1)}formResetCallback(){this.indeterminate=!1,super.formResetCallback()}}},Qr=L(l`
  ${Ar(l`.en-button:not(.en-icon-button), .en-button[data-icon-only]`)}
  ${jr(l`.en-button`)}
  ${Mr(l`.en-button:not(.en-icon-button)`)}
  ${dt}
  ${Nr(l`:is(.en-button):is(:disabled, [aria-disabled='true'])`)}
  ${pt}
  @media (any-pointer: coarse) {
    ${Ar(l`.en-button:not(.en-icon-button), .en-button[data-icon-only]`,!0)}
    ${Pr(l`.en-button`)}
    ${Mr(l`.en-button:not(.en-icon-button)`)}
    ${Fr(l`.en-icon-button`)}
  }
  @media (prefers-reduced-motion: reduce) { ${Ir(l`.en-button`)} }
  @media (forced-colors: active) {
    ${Lr(l`.en-button`)}
    ${Rr(l`:is(.en-button):is(:disabled, [aria-disabled='true'])`)}
    ${mt}
  }
`),$r=l`
	:host { display:block; min-inline-size:0; container:en-pagination / inline-size; }
	.en-pagination {
		display:grid; justify-items:stretch; min-inline-size:0;
		gap:var(--en-pagination-status-gap, ${M(`--en-space-1`)});
	}
	.en-pagination__actions {
		display:flex; align-items:center; gap:var(--en-pagination-gap, ${M(`--en-space-actions`)});
		inline-size:100%; justify-content:safe var(--en-pagination-align, center);
		max-inline-size:100%; min-inline-size:0; overflow:auto; box-sizing:border-box; padding:${at};
	}
	.en-pagination__actions > .en-button { flex:none; }
	.en-pagination__pages {
		display:grid; grid-auto-flow:column; grid-auto-columns:1fr; flex:none; align-items:stretch;
		gap:var(--en-pagination-gap, ${M(`--en-space-actions`)}); font-variant-numeric:tabular-nums;
		font-weight:${M(`--en-font-label-strong-weight`)};
	}
	.en-pagination__pages > :is(.en-button, .en-pagination__gap, .en-pagination__intermediate-gap) {
		box-sizing:border-box;
		inline-size:max(var(--en-pagination-page-min-inline-size, var(--en-control-min-size, ${M(`--en-size-control-min`)})), ${M(`--en-size-target-min`)}, calc(var(--_en-pagination-digits) + 2 * ${M(`--en-space-control-inline`)} + 2 * ${M(`--en-border-width`)}));
		padding-inline:0;
	}
	.en-pagination__status {
		margin:0; font-size:${M(`--en-font-data-size`)}; line-height:${M(`--en-font-data-line-height`)};
		color:${M(`--en-color-text-muted`)}; font-variant-numeric:tabular-nums;
	}
	.en-pagination__intermediate-gap { display:none; place-items:center; color:${M(`--en-color-text-muted`)}; }
	.en-pagination__intermediate-gap[data-wide-gap] { display:grid; }
	.en-pagination__gap-trigger { display:none; inline-size:100%; padding-inline:0; }
	.en-pagination__intermediate-gap[data-gap-action] > .en-pagination__gap-trigger { display:inline-flex; }
	.en-pagination__intermediate-gap[data-gap-action] > .en-pagination__gap-decoration { display:none; }
	/* A chooser remains a visible native invoker while its popover is open or
	   focus returns to it, even if the container crosses a layout boundary. */
	.en-pagination__intermediate-gap:has(.en-pagination__gap-trigger:is(:focus, [data-jump-invoker])) { display:grid; }
	.en-pagination__intermediate-gap > .en-pagination__gap-trigger:is(:focus, [data-jump-invoker]) { display:inline-flex; }
	.en-pagination__intermediate-gap:has(.en-pagination__gap-trigger:is(:focus, [data-jump-invoker])) > .en-pagination__gap-decoration { display:none; }
	.en-pagination__previous-icon, .en-pagination__next-icon { display:flex; }
	.en-pagination svg.en-icon { display:block; inline-size:var(--en-icon-size, ${M(`--en-size-icon`)}); block-size:var(--en-icon-size, ${M(`--en-size-icon`)}); stroke-width:${M(`--en-size-icon-stroke`)}; }
	.en-pagination__previous-icon { rotate:90deg; }
	.en-pagination__next-icon { rotate:-90deg; }
	.en-pagination__previous-icon:dir(rtl) { rotate:-90deg; }
	.en-pagination__next-icon:dir(rtl) { rotate:90deg; }
	.en-pagination__gap { display:grid; place-items:center; color:${M(`--en-color-text-muted`)}; }
	.en-pagination .en-button { position:relative; }
	.en-pagination .en-button:focus-visible { z-index:1; }
	.en-pagination__compact-status { display:none; }
	.en-pagination__wide-status { text-align:var(--en-pagination-align, center); }
	.en-pagination__middle { display:flex; align-items:center; gap:var(--en-pagination-gap, ${M(`--en-space-actions`)}); }
	.en-pagination__direct-trigger { padding-inline:0; min-inline-size:max(var(--en-control-min-size, ${M(`--en-size-control-min`)}), ${M(`--en-size-target-min`)}); }
	.en-pagination__direct {
		position:fixed; inset:auto; left:0; top:0; margin:0; row-gap:var(--en-pagination-gap, ${M(`--en-space-actions`)}); box-sizing:border-box;
		inline-size:min(20rem, calc(100vw - 1rem)); max-block-size:calc(100dvh - 1rem); overflow:auto;
		padding:${M(`--en-space-panel`)}; border:${M(`--en-border-width`)} solid ${M(`--en-color-boundary`)};
		border-radius:${M(`--en-radius-container`)}; background:${M(`--en-color-surface`)}; color:${M(`--en-color-text`)};
	}
	.en-pagination__direct:popover-open:not([data-positioned]) { visibility:hidden; }
	.en-pagination__jump {
		display:grid; grid-template-columns:minmax(0, 1fr) minmax(0, max-content); align-items:center;
		gap:var(--en-pagination-gap, ${M(`--en-space-actions`)});
	}
	.en-pagination__jump label { grid-column:1 / -1; }
	.en-pagination__jump input { inline-size:100%; grid-column:1 / -1; }
	${Ar(l`.en-pagination__jump input`)}
	${jr(l`.en-pagination__jump input`)}
	.en-pagination__jump input { font-variant-numeric: tabular-nums; }
	${Mr(l`.en-pagination__jump input`)}
	${Nr(l`.en-pagination__jump input:disabled`)}
	${I(l`.en-pagination__jump input`,{family:`input`})}
	@media (any-pointer:coarse) {
		.en-pagination__pages > :is(.en-button, .en-pagination__gap, .en-pagination__intermediate-gap) { min-inline-size:${X(!0)}; }
		${Pr(l`.en-pagination__jump input`)}
	}
	@container en-pagination (inline-size >= 44em) {
		.en-pagination__actions:has(.en-pagination__pages[data-omitted]) .en-pagination__middle:not(:has(:is(:focus, [data-jump-invoker]))) { display:none; }
	}
	@container en-pagination (inline-size < 44em) {
		/* Keep one set of numbered buttons. The five reserved cells keep the
		   endpoints stable while absent boundary/current duplicates stay absent. */
		.en-pagination__pages[data-intermediate]:not(:has([data-page]:not([data-intermediate-column]):focus)) {
			grid-template-columns:repeat(5, 1fr); grid-auto-flow:row;
		}
		.en-pagination__pages[data-intermediate]:not(:has([data-page]:not([data-intermediate-column]):focus)) > :is(.en-button:not([data-intermediate-column]), .en-pagination__gap) { display:none; }
		.en-pagination__pages[data-intermediate]:not(:has([data-page]:not([data-intermediate-column]):focus)) > [data-intermediate-column] { grid-row:1; }
		.en-pagination__pages[data-intermediate]:not(:has([data-page]:not([data-intermediate-column]):focus)) > [data-intermediate-column='1'] { grid-column:1; }
		.en-pagination__pages[data-intermediate]:not(:has([data-page]:not([data-intermediate-column]):focus)) > [data-intermediate-column='2'] { grid-column:2; }
		.en-pagination__pages[data-intermediate]:not(:has([data-page]:not([data-intermediate-column]):focus)) > [data-intermediate-column='3'] { grid-column:3; }
		.en-pagination__pages[data-intermediate]:not(:has([data-page]:not([data-intermediate-column]):focus)) > [data-intermediate-column='4'] { grid-column:4; }
		.en-pagination__pages[data-intermediate]:not(:has([data-page]:not([data-intermediate-column]):focus)) > [data-intermediate-column='5'] { grid-column:5; }
		.en-pagination__pages[data-intermediate]:not(:has([data-page]:not([data-intermediate-column]):focus)) > .en-pagination__intermediate-gap { display:grid; place-items:center; color:${M(`--en-color-text-muted`)}; }
	}
	@container en-pagination (28em <= inline-size < 44em) {
		.en-pagination__actions:has(.en-pagination__pages[data-intermediate]):not(:has([data-page]:not([data-intermediate-column]):focus)) .en-pagination__middle:not(:has(:is(:focus, [data-jump-invoker]))) { display:none; }
	}
	@container en-pagination (inline-size < 28em) {
		.en-pagination { justify-items:stretch; }
		.en-pagination__actions { display:grid; justify-content:normal; grid-template-columns:minmax(0, 1fr) minmax(0, max-content) minmax(0, 1fr); }
		.en-pagination__actions > .en-button { min-inline-size:0; max-inline-size:100%; align-self:stretch; overflow-wrap:anywhere; }
		.en-pagination__actions > [part~="previous"] { justify-self:start; }
		.en-pagination__actions > [part~="next"] { justify-self:end; }
		.en-pagination__pages, .en-pagination__wide-status { display:none; }
		.en-pagination__compact-status { display:block; }
		.en-pagination__middle { min-inline-size:0; }
		.en-pagination__compact-status { text-align:center; overflow-wrap:anywhere; align-self:center; max-inline-size:14ch; }
		/* A resize must not hide the keyboard's current location. Keep this one row
		   scrollable until native focus leaves the numbers, then use compact delivery. */
		.en-pagination__actions:has(.en-pagination__pages:focus-within, .en-pagination__pages [data-jump-invoker]) {
			display:flex; justify-content:safe var(--en-pagination-align, center); overflow:auto;
			padding:${at}; box-sizing:border-box;
		}
		.en-pagination__pages:is(:focus-within, :has([data-jump-invoker])) { display:grid; }
		.en-pagination__actions:has(.en-pagination__gap-trigger:is(:focus, [data-jump-invoker])) .en-pagination__middle { display:none; }
		.en-pagination__actions:has(.en-pagination__pages:focus-within, .en-pagination__pages [data-jump-invoker]) .en-pagination__compact-status { display:none; }
	.en-pagination__wide-status { text-align:var(--en-pagination-align, center); }
		.en-pagination:has(.en-pagination__pages:focus-within, .en-pagination__pages [data-jump-invoker]) .en-pagination__wide-status { display:block; }
	}
	@media (forced-colors:active) { .en-pagination [aria-current='page'] { outline:1px solid CanvasText; outline-offset:-3px; } }
`;function ei(e){let t=Number(e);return Number.isFinite(t)?Math.max(1,Math.min(2**53-1,Math.floor(t))):1}function ti(e){if(e==null||e===``)return 1;let t=Number(e);return Number.isFinite(t)&&t>=0?Math.min(2**53-1,Math.floor(t)):1}function ni(e,t){return t===0?ei(e):Math.min(ei(e),t)}function ri(e,t){if(!t)return[];let n=e=>({kind:`page`,page:e,key:`page-${e}`}),r=e=>({kind:`gap`,key:e});return t<=7?Array.from({length:t},(e,t)=>n(t+1)):e<=4?[1,2,3,4,5].map(n).concat(r(`end-gap`),n(t)):e>=t-3?[n(1),r(`start-gap`),...Array.from({length:5},(e,r)=>n(t-4+r))]:[n(1),r(`start-gap`),n(e-1),n(e),n(e+1),r(`end-gap`),n(t)]}function ii(e,t,n){return String(e??``).replaceAll(`{page}`,String(t)).replaceAll(`{pages}`,String(n))}var ai={bold:T`<path d="M7 4h6a4 4 0 0 1 0 8H7V4Zm0 8h7a4 4 0 0 1 0 8H7v-8Z" />`,italic:T`<path d="M10 4h9M5 20h9M15 4 9 20" />`,heading:T`<path d="M5 4v16M19 4v16M5 12h14" />`,paragraph:T`<path d="M13 4H9a5 5 0 0 0 0 10h4M13 4v16M18 4v16M9 4h12" />`,"bullet-list":T`<circle cx="4" cy="6" r="1" /><circle cx="4" cy="12" r="1" /><circle cx="4" cy="18" r="1" /><path d="M9 6h12M9 12h12M9 18h12" />`,"ordered-list":T`<path d="m3 4 1-1v6M3 9h3M3 15a1.5 1.5 0 0 1 3 0c0 1-3 3-3 4h3M10 6h11M10 12h11M10 18h11" />`,link:T`<path d="M10 13a4 4 0 0 0 6 0l4-4a4 4 0 0 0-6-6l-2 2M14 11a4 4 0 0 0-6 0l-4 4a4 4 0 0 0 6 6l2-2" />`,unlink:T`<path d="m12 5 2-2a4 4 0 0 1 6 6l-2 2M6 13l-2 2a4 4 0 0 0 6 6l2-2M3 3l18 18" />`,undo:T`<path d="M9 4 3 10l6 6M3 10h11a6 6 0 0 1 0 12" transform="translate(0 -2)" />`,redo:T`<path d="m15 4 6 6-6 6M21 10H10a6 6 0 0 0 0 12" transform="translate(0 -2)" />`,file:T`<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" /><path d="M14 2v6h6M8 13h8M8 17h5" />`,calendar:T`<rect x="3" y="5" width="18" height="16" rx="2"></rect><path d="M7 3v4m10-4v4M3 11h18"></path>`,check:T`<path d="m5 12 4 4L19 6" />`,plus:T`<path d="M12 5v14M5 12h14" />`,close:T`<path d="m6 6 12 12M18 6 6 18" />`,"chevron-left":T`<path d="m15 6-6 6 6 6" />`,"chevron-right":T`<path d="m9 6 6 6-6 6" />`,"chevron-down":T`<path d="m6 9 6 6 6-6" />`,"arrow-right":T`<path d="M4 12h16m-6-6 6 6-6 6" />`,search:T`<circle cx="10.5" cy="10.5" r="6.5" /><path d="m16 16 4 4" />`,info:T`<circle cx="12" cy="12" r="9" /><path d="M12 11v6m0-10v1" />`,warning:T`<path d="m12 3 10 18H2L12 3Zm0 6v5m0 3v1" />`,sparkles:T`<path d="m12 3 2.6 6.4L21 12l-6.4 2.6L12 21l-2.6-6.4L3 12l6.4-2.6L12 3ZM20 2v4m-2-2h4" />`},oi=(e,t)=>w`
  <svg
    class="en-icon"
    part="base"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-linecap="round"
    stroke-linejoin="round"
    focusable="false"
    role=${t?`img`:D}
    aria-label=${t||D}
    aria-hidden=${t?D:`true`}
  >${ai[e]??D}</svg>
`;function si(e,t,n,r,i,a){let o=e.windowPage??e.page,s=t=>e.pageCount<=5?void 0:t===1?`1`:t===e.pageCount?`5`:t===o?`3`:void 0,c=ri(o,e.pageCount),l=o>2&&o>=e.pageCount-3?`start`:`end`,u=t=>{if(e.pageCount<=5)return D;let r=t===`start`?o>2:o<e.pageCount-1,i=r&&t===l;return w`<span class="en-pagination__intermediate-gap" part="gap" ?data-wide-gap=${c.some(e=>e.kind===`gap`&&e.key===`${t}-gap`)} data-intermediate-column=${t===`start`?`2`:`4`} ?data-gap-action=${i}>
			<span class="en-pagination__gap-decoration" aria-hidden="true">${r?`…`:D}</span>
			<button class="en-button en-pagination__gap-trigger" part="control direct-summary" type="button"
				data-variant="secondary" popovertarget="page-jump" aria-haspopup="dialog" aria-label=${e.directLabel}
				?disabled=${e.disabled} @pointerdown=${n} @click=${n}><span aria-hidden="true">…</span></button>
		</span>`},d=ii(e.pageCount?e.statusLabel:e.unknownStatusLabel,e.page,e.pageCount),f=e=>{let n=e.currentTarget.closest(`.en-pagination__jump`)?.querySelector(`input`);n?.reportValidity()&&t(n.valueAsNumber,`page`)&&a()};return w`
		<nav class="en-pagination" part="base" aria-label=${e.label} tabindex="-1">
			<div class="en-pagination__actions" part="actions">
			<button class="en-button" part="control previous" data-variant="secondary" type="button"
				aria-label=${e.previousLabel} ?disabled=${e.disabled||e.page<=1} @click=${()=>t(e.page-1,`previous`)}><slot name="previous"><span class="en-pagination__previous-icon" aria-hidden="true">${oi(`chevron-down`,``)}</span></slot></button>
			${e.pageCount?w`<span class="en-pagination__pages" part="pages" ?data-intermediate=${e.pageCount>5} ?data-omitted=${e.pageCount>7} style=${Un({"--_en-pagination-digits":`${String(e.pageCount).length}ch`})}>
				${Bn(c,e=>e.key,n=>n.kind===`gap`?D:w`${n.page===e.pageCount?u(`end`):D}<button class="en-button" part="control page" data-page=${n.page} data-intermediate-column=${s(n.page)??D} data-variant=${n.page===e.page?`primary`:`ghost`}
						type="button" ?disabled=${e.disabled} aria-current=${n.page===e.page?`page`:D}
						aria-label=${ii(e.pageLabel,n.page,e.pageCount)} @click=${()=>t(n.page,`page`)}>${n.page}</button>${n.page===1?u(`start`):D}`)}
			</span>`:D}
			<span class="en-pagination__middle" part="middle">
				<span class="en-pagination__status en-pagination__compact-status" part="status compact-status">${d}</span>
				${e.pageCount?w`<button class="en-button en-pagination__direct-trigger" part="control direct-summary" type="button"
					data-variant="secondary" popovertarget="page-jump" aria-haspopup="dialog" aria-label=${e.directLabel}
					?disabled=${e.disabled} @pointerdown=${n} @click=${n}><span aria-hidden="true">…</span></button>`:D}
			</span>
			<button class="en-button" part="control next" data-variant="secondary" type="button"
				?disabled=${e.disabled||(e.pageCount?e.page>=e.pageCount:!e.hasNext)||e.page>=2**53-1}
				aria-label=${e.nextLabel} @click=${()=>t(e.page+1,`next`)}><slot name="next"><span class="en-pagination__next-icon" aria-hidden="true">${oi(`chevron-down`,``)}</span></slot></button>
			</div>
			<span class="en-pagination__status en-pagination__wide-status" part="status expanded-status">${d}</span>
			${e.pageCount?w`
				<div id="page-jump" class="en-pagination__direct" part="direct" popover="auto" role="dialog" aria-label=${e.directLabel} @toggle=${r} @keydown=${i}>
					<div class="en-pagination__jump" part="jump">
						<label for="page-number">${e.pageNumberLabel}</label>
						<input id="page-number" part="page-input" type="number" inputmode="numeric" min="1" max=${e.pageCount} step="1" required
							.value=${String(e.page)} ?disabled=${e.disabled} @keydown=${e=>{e.key===`Enter`&&(e.preventDefault(),f(e))}}>
						<button class="en-button" part="control cancel" data-variant="ghost" type="button" @click=${a}>${e.cancelLabel}</button>
						<button class="en-button" part="control go" data-variant="secondary" type="button" ?disabled=${e.disabled} @click=${f}>${e.goLabel}</button>
					</div>
				</div>
			`:D}
		</nav>
	`}var ci={tagName:`en-pagination`,elementClass:class extends j{static properties={page:{type:Number,noAccessor:!0},pageCount:{type:Number,attribute:`page-count`,noAccessor:!0},hasNext:{type:Boolean,attribute:`has-next`},disabled:{type:Boolean,reflect:!0},label:{useDefault:!0},previousLabel:{attribute:`previous-label`,useDefault:!0},nextLabel:{attribute:`next-label`,useDefault:!0},pageLabel:{attribute:`page-label`,useDefault:!0},statusLabel:{attribute:`status-label`,useDefault:!0},unknownStatusLabel:{attribute:`unknown-status-label`,useDefault:!0},directLabel:{attribute:`direct-label`,useDefault:!0},pageNumberLabel:{attribute:`page-number-label`,useDefault:!0},goLabel:{attribute:`go-label`,useDefault:!0},cancelLabel:{attribute:`cancel-label`,useDefault:!0}};static styles=[R,ct,Qr,$r];pageModel=ir(1);signalController=new ar(this,()=>this.pageModel.view.get());count=1;authorRevision=0;windowPage;focusFrame;jumpAbort;jumpObserver;jumpFrame;jumpOrigin;jumpTrigger;recoveryControl;get page(){return ni(this.pageModel.value.get(),this.count)}set page(e){++this.authorRevision,this.setPage(ei(e))}get pageCount(){return this.count}set pageCount(e){++this.authorRevision;let t=this.count;this.count=ti(e),this.requestUpdate(`pageCount`,t)}constructor(){super(),this.hasNext=!1,this.disabled=!1,this.label=`Pagination`,this.previousLabel=`Previous page`,this.nextLabel=`Next page`,this.pageLabel=`Page {page}`,this.statusLabel=`Page {page} of {pages}`,this.unknownStatusLabel=`Page {page}`,this.directLabel=`Choose a page`,this.pageNumberLabel=`Page number`,this.goLabel=`Go to page`,this.cancelLabel=`Cancel`,this.addEventListener(`focusin`,this.trackFocus),this.addEventListener(`focusout`,this.deferFocusTracking)}positionJump=()=>{let e=this.renderRoot.querySelector(`[popover]`),t=this.currentJumpTrigger(),n=this.ownerDocument.defaultView;if(!e?.matches(`:popover-open`)||!t||!n)return;let r=n.visualViewport,i=r?.offsetLeft??0,a=r?.offsetTop??0,o=r?.width??n.innerWidth,s=r?.height??n.innerHeight,c=t.getBoundingClientRect(),l=e.getBoundingClientRect(),u=n.getComputedStyle(e),d=parseFloat(u.left),f=parseFloat(u.top),p={x:Number.isFinite(d)?d-l.left:0,y:Number.isFinite(f)?f-l.top:0};(!this.jumpOrigin||Math.abs(p.x-this.jumpOrigin.x)>.5||Math.abs(p.y-this.jumpOrigin.y)>.5)&&(this.jumpOrigin=p);let m=this.jumpOrigin,h=parseFloat(u.rowGap)||0,ee=`${Math.max(0,o-2*h)}px`,te=`${Math.max(0,s-2*h)}px`;(e.style.maxWidth!==ee||e.style.maxHeight!==te)&&(e.style.maxWidth=ee,e.style.maxHeight=te,this.scheduleJump());let g=(u.direction===`rtl`?c.left:c.right-l.width)+m.x,_=c.bottom+m.y+h,ne=_+l.height<=a+s-h?_:c.top+m.y-l.height-h;e.style.left=`${Math.max(i+h,Math.min(g,i+o-l.width-h))}px`,e.style.top=`${Math.max(a+h,Math.min(ne,a+s-l.height-h))}px`};currentJumpTrigger(){return this.jumpTrigger?.isConnected&&this.jumpTrigger.getClientRects().length?this.jumpTrigger:Array.from(this.renderRoot.querySelectorAll(`[popovertarget]`)).find(e=>!e.disabled&&e.getClientRects().length>0)}toggleJump=e=>{if(e.type===`pointerdown`&&this.renderRoot.querySelector(`.en-pagination__gap-trigger:focus`)?.setAttribute(`data-jump-invoker`,``),e.type===`click`)for(let t of this.renderRoot.querySelectorAll(`[data-jump-invoker]`))t!==e.currentTarget&&t.removeAttribute(`data-jump-invoker`);this.jumpTrigger=e.currentTarget,this.jumpTrigger.setAttribute(`data-jump-invoker`,``);let t=this.renderRoot.querySelector(`[popover]`);t?.matches(`:popover-open`)||t?.removeAttribute(`data-positioned`)};dismissJump=e=>{e.key!==`Escape`||e.defaultPrevented||this.renderRoot.querySelector(`[popover]:popover-open`)&&(e.preventDefault(),e.stopPropagation(),this.closeJump())};closeJump=()=>{this.renderRoot.querySelector(`[popover]:popover-open`)?.hidePopover(),this.currentJumpTrigger()?.focus({preventScroll:!0})};scheduleJump=()=>{let e=this.ownerDocument.defaultView;e&&this.jumpFrame===void 0&&(this.jumpFrame=e.requestAnimationFrame(()=>{this.jumpFrame=void 0,this.positionJump()}))};observeJump=e=>{let t=e.newState===`open`,n=this.renderRoot.querySelector(`[popover]`),r=this.ownerDocument.defaultView;if(this.jumpAbort?.abort(),this.jumpAbort=void 0,this.jumpObserver?.disconnect(),this.jumpObserver=void 0,this.jumpFrame!==void 0&&r?.cancelAnimationFrame(this.jumpFrame),this.jumpFrame=void 0,this.jumpOrigin=void 0,!t||!r||!n){n?.removeAttribute(`data-positioned`),this.renderRoot.querySelectorAll(`[data-jump-invoker]`).forEach(e=>e.removeAttribute(`data-jump-invoker`));return}this.jumpAbort=new r.AbortController;let i={signal:this.jumpAbort.signal,passive:!0};r.addEventListener(`resize`,this.scheduleJump,i),r.addEventListener(`scroll`,this.scheduleJump,{...i,capture:!0});let a=n.getRootNode();for(;`host`in a;)a.addEventListener(`scroll`,this.scheduleJump,{...i,capture:!0}),a=a.host.getRootNode();r.visualViewport?.addEventListener(`resize`,this.scheduleJump,i),r.visualViewport?.addEventListener(`scroll`,this.scheduleJump,i),r.ResizeObserver&&(this.jumpObserver=new r.ResizeObserver(this.scheduleJump),this.jumpObserver.observe(n),this.jumpObserver.observe(this)),this.positionJump(),n.setAttribute(`data-positioned`,``),n.querySelector(`input`)?.focus({preventScroll:!0})};setPage(e){let t=this.page;this.pageModel.set(e),this.requestUpdate(`page`,t)}requestPage(e,t){if(!Number.isSafeInteger(e)||this.disabled||e<1||e>2**53-1||this.pageCount&&e>this.pageCount||t===`next`&&!this.pageCount&&!this.hasNext)return!1;let n=this.renderRoot.querySelector(`button:focus`),r=Zn(this,{previous:this.page,proposed:e,reason:t,getRevision:()=>this.authorRevision,stage:e=>this.setPage(e),rollback:e=>this.setPage(e),canCommit:e=>!this.disabled&&(!this.pageCount||e<=this.pageCount)&&(t!==`next`||!!this.pageCount||this.hasNext)});return n&&(this.recoveryControl=n),r===`committed`||r===`unchanged`}trackFocus=()=>{let e=(this.shadowRoot?.activeElement)?.hasAttribute(`data-page`)?this.windowPage??this.page:void 0;e!==this.windowPage&&(this.windowPage=e,this.requestUpdate())};deferFocusTracking=()=>{let e=this.ownerDocument.defaultView;e&&this.focusFrame===void 0&&(this.focusFrame=e.requestAnimationFrame(()=>{this.focusFrame=void 0,this.trackFocus()}))};willUpdate(e){let t=this.page;t!==this.pageModel.value.get()&&this.pageModel.set(t);let n=this.shadowRoot?.activeElement;if(n?.localName===`input`&&!this.pageCount&&(this.recoveryControl=n),n?.localName===`button`){let e=n;e.dataset.page&&(!this.pageCount||Number(e.dataset.page)>this.pageCount)&&(this.recoveryControl=e)}}updated(){(this.disabled||!this.pageCount)&&(this.renderRoot.querySelector(`[popover]:popover-open`)?.hidePopover(),this.observeJump({newState:`closed`})),this.positionJump();let e=this.recoveryControl;if(this.recoveryControl=void 0,!e||e.isConnected&&!e.disabled||this.disabled)return;let t=this.shadowRoot?.activeElement;if(t&&t!==e)return;let n=this.ownerDocument.activeElement;(n===this||n===this.ownerDocument.body||n===this.ownerDocument.documentElement)&&(this.renderRoot.querySelector(`button[aria-current="page"]`)??this.renderRoot.querySelector(`button:not(:disabled)`)??this.renderRoot.querySelector(`nav`))?.focus({preventScroll:!0})}disconnectedCallback(){this.observeJump({newState:`closed`}),this.focusFrame!==void 0&&this.ownerDocument.defaultView?.cancelAnimationFrame(this.focusFrame),this.focusFrame=void 0,this.windowPage=void 0,this.recoveryControl=void 0,this.jumpTrigger=void 0,super.disconnectedCallback()}render(){return si({page:this.page,pageCount:this.pageCount,hasNext:this.hasNext,disabled:this.disabled,label:this.label,previousLabel:this.previousLabel,nextLabel:this.nextLabel,pageLabel:this.pageLabel,statusLabel:this.statusLabel,unknownStatusLabel:this.unknownStatusLabel,windowPage:this.windowPage,directLabel:this.directLabel,pageNumberLabel:this.pageNumberLabel,goLabel:this.goLabel,cancelLabel:this.cancelLabel},(e,t)=>this.requestPage(e,t),this.toggleJump,this.observeJump,this.dismissJump,this.closeJump)}}},li=L(l`
  .en-spinner {
    display: inline-block;
    flex: none;
    inline-size: ${M(`--en-size-spinner`)};
    block-size: ${M(`--en-size-spinner`)};
    border: ${M(`--en-size-spinner-stroke`)} solid currentColor;
    border-inline-end-color: ${M(`--en-color-line`)};
    border-radius: ${M(`--en-radius-pill`)};
    animation: en-style-spin ${M(`--en-duration-spin`)} linear infinite;
  }
  @keyframes en-style-spin { to { transform: rotate(1turn); } }
  .en-skeleton { display: block; inline-size: 100%; block-size: ${N(`--en-skeleton-size`,M(`--en-size-skeleton-line`))}; background: ${N(`--en-skeleton-color`,M(`--en-color-surface-subtle`))}; border-radius: ${M(`--en-radius-control`)}; }
  .en-skeleton[data-shape='circle'] { inline-size: ${N(`--en-skeleton-size`,M(`--en-size-avatar`))}; block-size: ${N(`--en-skeleton-size`,M(`--en-size-avatar`))}; border-radius: ${M(`--en-radius-pill`)}; }
  .en-skeleton[data-shape='rectangle'] { block-size: ${N(`--en-skeleton-size`,M(`--en-space-16`))}; }
  @media (prefers-reduced-motion: reduce) { .en-spinner { animation: none; } }
  @media (forced-colors: active) { .en-spinner { border-color: CanvasText; border-inline-end-color: GrayText; } .en-skeleton { background: Canvas; border: ${M(`--en-border-width`)} solid GrayText; } }
`),ui=e=>w`
  <button
    class=${e.iconOnly?`en-button en-icon-button`:`en-button`}
    ?data-icon-only=${e.iconOnly}
    part="control"
    type="button"
    tabindex=${e.tabIndex??0}
    data-variant=${e.variant}
    data-size=${e.size}
    ?disabled=${e.disabled||e.loading}
    aria-busy=${e.loading?`true`:`false`}
    aria-haspopup=${q(e.popupRole??void 0)}
    aria-expanded=${q(e.popupExpanded??void 0)}
    aria-disabled=${q(e.ariaDisabled??void 0)}
  >
    ${e.loading?w`<span class="en-spinner" part="indicator" aria-hidden="true"></span>`:null}
    <slot class="en-button__prefix" name="prefix"></slot>
    <span class="en-button__label" part="label"><slot name="label"><slot></slot></slot></span>
    <slot class="en-button__suffix" name="suffix"></slot>
  </button>
`,di=new WeakMap;function fi(e,t){di.set(e,{write:t})}var pi={tagName:`en-button`,elementClass:class extends j{static properties={variant:{reflect:!0},disabled:{type:Boolean,reflect:!0},loading:{type:Boolean,reflect:!0},iconOnly:{type:Boolean,attribute:`icon-only`,reflect:!0},popupRole:{attribute:`aria-haspopup`},popupExpanded:{attribute:`aria-expanded`},disabledSemantics:{attribute:`aria-disabled`},descriptionIds:{attribute:`aria-describedby`,hasChanged:()=>!0}};static styles=[R,lt,Qr,li];tabStop=0;constructor(){super(),this.variant=`primary`,this.disabled=!1,this.loading=!1,this.iconOnly=!1,this.popupRole=null,this.popupExpanded=null,this.disabledSemantics=null,this.addEventListener(`click`,e=>{this.getAttribute(`aria-disabled`)===`true`&&(e.preventDefault(),e.stopImmediatePropagation())},{capture:!0}),this.descriptionIds=null,fi(this,e=>{if(this.tabStop===e)return;this.tabStop=e;let t=this.renderRoot?.querySelector(`button`);t&&(t.tabIndex=e),this.requestUpdate()})}connectedCallback(){super.connectedCallback(),this.requestUpdate()}focus(e){this.renderRoot.querySelector(`button`)?.focus(e)}render(){return ui({variant:this.variant,size:this.size,disabled:this.disabled,loading:this.loading,iconOnly:this.iconOnly,popupRole:this.popupRole,popupExpanded:this.popupExpanded,ariaDisabled:this.disabledSemantics,tabIndex:this.tabStop})}updated(){let e=this.renderRoot.querySelector(`button`);if(!e)return;for(let[t,n]of[[`aria-haspopup`,this.popupRole],[`aria-expanded`,this.popupExpanded],[`aria-disabled`,this.disabledSemantics]])n===null?e.hasAttribute(t)&&e.removeAttribute(t):e.getAttribute(t)!==n&&e.setAttribute(t,n);if(!(`ariaDescribedByElements`in e))return;let t=this.ariaDescribedByElements,n=e.ariaDescribedByElements;(n?.length!==t?.length||n?.some((e,n)=>e!==t?.[n]))&&(e.ariaDescribedByElements=t)}}},mi=L(l`
  .en-alert { display: flex; align-items: flex-start; gap: ${M(`--en-space-3`)}; min-inline-size: 0; padding: ${M(`--en-space-4`)}; border: ${M(`--en-border-width`)} solid ${N(`--en-alert-border-color`,M(`--en-color-accent-border`))}; border-radius: ${M(`--en-radius-container`)}; background: ${N(`--en-alert-background`,M(`--en-color-surface`))}; color: ${N(`--en-alert-color`,M(`--en-color-text`))}; }
  .en-alert__icon { flex: none; color: ${M(`--en-color-action`)}; }
  .en-alert__content { min-inline-size: 0; flex: 1 1 auto; overflow-wrap: break-word; }
  .en-alert__close { flex: none; margin-inline-start: auto; }
  .en-alert[data-variant='success'] { border-color: ${N(`--en-alert-border-color`,M(`--en-color-success-text`))}; }
  .en-alert[data-variant='warning'] { border-color: ${N(`--en-alert-border-color`,M(`--en-color-warning-text`))}; }
  .en-alert[data-variant='danger'] { border-color: ${N(`--en-alert-border-color`,M(`--en-color-danger-text`))}; }
  .en-alert[data-variant='success'] .en-alert__icon { color: ${M(`--en-color-success-text`)}; }
  .en-alert[data-variant='warning'] .en-alert__icon { color: ${M(`--en-color-warning-text`)}; }
  .en-alert[data-variant='danger'] .en-alert__icon { color: ${M(`--en-color-danger-text`)}; }
  .en-badge { display: inline-flex; align-items: center; gap: ${M(`--en-space-icon-label`)}; max-inline-size: 100%; padding-block: ${M(`--en-space-badge-block`)}; padding-inline: ${M(`--en-space-badge-inline`)}; border: ${M(`--en-border-width`)} solid ${M(`--en-color-line`)}; border-radius: ${N(`--en-badge-radius`,M(`--en-radius-control`))}; background: ${N(`--en-badge-background`,M(`--en-color-surface-subtle`))}; color: ${N(`--en-badge-color`,M(`--en-color-text`))}; font-size: ${M(`--en-font-metadata-size`)}; line-height: ${M(`--en-font-metadata-line-height`)}; overflow-wrap: break-word; }
  .en-badge__prefix { display: contents; }
  .en-badge__label { min-inline-size: 0; }
  .en-badge[data-variant='accent'] { background: ${N(`--en-badge-background`,M(`--en-color-accent-subtle`))}; color: ${N(`--en-badge-color`,M(`--en-color-action-text`))}; }
  .en-badge:is([data-variant='success'], [data-variant='warning'], [data-variant='danger']) { background: ${N(`--en-badge-background`,M(`--en-color-surface`))}; }
  .en-badge[data-variant='success'] { color: ${N(`--en-badge-color`,M(`--en-color-success-text`))}; }
  .en-badge[data-variant='warning'] { color: ${N(`--en-badge-color`,M(`--en-color-warning-text`))}; }
  .en-badge[data-variant='danger'] { color: ${N(`--en-badge-color`,M(`--en-color-danger-text`))}; }
  .en-progress, .en-progress-track { display: block; inline-size: 100%; block-size: ${N(`--en-progress-size`,M(`--en-size-progress`))}; overflow: hidden; border: 0; border-radius: ${M(`--en-radius-pill`)}; background: ${N(`--en-progress-track-color`,M(`--en-color-surface-subtle`))}; }
  .en-progress { appearance: none; accent-color: ${N(`--en-progress-color`,M(`--en-color-action`))}; }
  .en-progress-fill { display: block; inline-size: clamp(0%, var(--en-progress-value, 0%), 100%); block-size: 100%; border-radius: inherit; background: ${N(`--en-progress-color`,M(`--en-color-action`))}; }
  .en-progress::-webkit-progress-bar { background: ${N(`--en-progress-track-color`,M(`--en-color-surface-subtle`))}; border-radius: inherit; }
  .en-progress::-webkit-progress-value { background: ${N(`--en-progress-color`,M(`--en-color-action`))}; border-radius: inherit; }
  .en-progress::-moz-progress-bar { background: ${N(`--en-progress-color`,M(`--en-color-action`))}; border-radius: inherit; }
  ${li}
  @media (forced-colors: active) {
    .en-alert, .en-alert[data-variant], .en-badge, .en-badge[data-variant] { color: CanvasText; background: Canvas; border-color: CanvasText; }
    .en-alert__icon, .en-alert[data-variant] .en-alert__icon { color: CanvasText; }
    .en-progress, .en-progress-track { background: Canvas; border: ${M(`--en-border-width`)} solid CanvasText; }
    .en-progress-fill { background: Highlight; }
    .en-progress::-webkit-progress-bar { background: Canvas; }
    .en-progress::-webkit-progress-value { background: Highlight; }
    .en-progress::-moz-progress-bar { background: Highlight; }
  }
`),hi=L(l`
  .en-icon { display: inline-flex; align-items: center; justify-content: center; flex: none; inline-size: ${N(`--en-icon-size`,M(`--en-size-icon`))}; block-size: ${N(`--en-icon-size`,M(`--en-size-icon`))}; vertical-align: middle; color: inherit; }
  .en-icon > :where(svg, img), .en-icon ::slotted(svg), .en-icon ::slotted(img) { display: block; inline-size: 100%; block-size: 100%; }
  svg.en-icon, .en-icon > svg, .en-icon ::slotted(svg) { display: block; stroke-width: ${M(`--en-size-icon-stroke`)}; }
  .en-avatar { display: inline-grid; place-items: center; vertical-align: middle; flex: none; inline-size: ${N(`--en-avatar-size`,M(`--en-size-avatar`))}; block-size: ${N(`--en-avatar-size`,M(`--en-size-avatar`))}; overflow: hidden; border-radius: ${N(`--en-avatar-radius`,M(`--en-radius-pill`))}; background: ${M(`--en-color-surface-subtle`)}; color: ${M(`--en-color-text`)}; }
  .en-avatar__image { display: block; inline-size: 100%; block-size: 100%; object-fit: cover; }
  .en-avatar__fallback { font-weight: ${M(`--en-font-label-strong-weight`)}; }
  .en-media { display: block; max-inline-size: 100%; block-size: auto; border-radius: ${N(`--en-media-radius`,M(`--en-radius-container`))}; aspect-ratio: ${N(`--en-media-aspect-ratio`,l`auto`)}; }
  @media (forced-colors: active) { .en-avatar { color: CanvasText; background: Canvas; border: ${M(`--en-border-width`)} solid CanvasText; } }
`);L(l`
  :host { inline-size: max(${N(`--en-swatch-size`,M(`--en-size-swatch`))}, ${X(!1,M(`--en-size-target-min`))}); min-inline-size: ${X(!1,M(`--en-size-target-min`))}; }
  .en-swatch__sample { position: relative; display: block; appearance: none; inline-size: 100%; block-size: max(${N(`--en-swatch-size`,M(`--en-size-swatch`))}, ${X(!1,M(`--en-size-target-min`))}); min-inline-size: ${X(!1,M(`--en-size-target-min`))}; padding: 0; margin: 0; overflow: hidden; border: ${M(`--en-border-width`)} solid ${M(`--en-color-boundary`)}; border-radius: ${M(`--en-radius-control`)}; background: transparent; color: inherit; cursor: pointer; }
  @media (any-pointer: coarse) {
    :host { inline-size:max(${N(`--en-swatch-size`,M(`--en-size-swatch`))},${X(!0,M(`--en-size-target-min`))}); min-inline-size:${X(!0,M(`--en-size-target-min`))}; }
    .en-swatch__sample { min-inline-size:${X(!0,M(`--en-size-target-min`))}; min-block-size:${X(!0,M(`--en-size-target-min`))}; }
  }
  @media (hover: hover) { .en-swatch__sample:not(:disabled):hover { border-color: ${M(`--en-color-action`)}; } }
  .en-swatch__sample:not(:disabled):active { border-width: max(2px, ${M(`--en-border-width`)}); }
  .en-swatch__sample:disabled { cursor: default; }
  .en-swatch__color { display: block; inline-size: 100%; block-size: 100%; }
  ${ht}
  @media (forced-colors: active) {
    .en-swatch__sample { border-color: ButtonText; background: Canvas; }
  @media (hover: hover) { .en-swatch__sample:not(:disabled):hover { border-color: ButtonText; background: Canvas; } }
    .en-swatch__sample:disabled { border-color: GrayText; }
    .en-swatch__color { forced-color-adjust: none; }
  }
`),n(customElements,{tagName:`en-data-table`,elementClass:Qn,dependencies:[er,Zr,ci,pi,{tagName:`en-icon`,elementClass:class extends j{static properties={name:{type:String},label:{type:String}};static styles=[R,ut,hi];constructor(){super(),this.name=`info`,this.label=``}render(){return oi(this.name,this.label)}}}]});var gi=e=>w`
  <span class="en-badge" part="base" data-variant=${e}>
    <slot class="en-badge__prefix" name="prefix"></slot><span class="en-badge__label" part="label"><slot name="label"><slot></slot></slot></span>
  </span>
`;n(customElements,{tagName:`en-badge`,elementClass:class extends j{static properties={variant:{reflect:!0}};static styles=[R,lt,mi];constructor(){super(),this.variant=`neutral`}render(){return gi(this.variant)}}});var _i=class extends An{constructor(e){if(super(e),this.it=D,e.type!==On.CHILD)throw Error(this.constructor.directiveName+`() can only be used in child bindings`)}render(e){if(e===D||e==null)return this._t=void 0,this.it=e;if(e===E)return e;if(typeof e!=`string`)throw Error(this.constructor.directiveName+`() called with a non-string value`);if(e===this.it)return this._t;this.it=e;let t=[e];return t.raw=t,this._t={_$litType$:this.constructor.resultType,strings:t,values:[]}}};_i.directiveName=`unsafeHTML`,_i.resultType=1;var vi=kn(_i),yi=`th.implementation-column,td.implementation-column{z-index:1;background:var(--en-color-surface);box-shadow:1px 0 0 var(--en-color-line);position:sticky;inset-inline-start:0}thead th.implementation-column{background:var(--en-color-surface-subtle);z-index:3}@media print{th.implementation-column,td.implementation-column{box-shadow:none;position:static}}`;function bi(e){if(e===`—`||e===``)return null;let t=Number(e.replaceAll(`,`,``));return Number.isFinite(t)?t:null}function xi(e,t,n,r,i){if(!n){let n=e===`—`||e===``,a=t===`—`||t===``;return n||a?n===a?0:(n?1:-1)*(r===`descending`?-1:1):i.compare(e,t)}let a=bi(e),o=bi(t);return a===null||o===null?a===null&&o===null?0:(a===null?1:-1)*(r===`descending`?-1:1):a-o}function Si(e){return`"`+(/^[=+@\t\r-]/.test(e)&&!/^[-+]?\d[\d,]*(?:\.\d+)?$/.test(e)?`'`+e:e).replaceAll(`"`,`""`)+`"`}var Ci=document.getElementById(`chapter-routes`);if(Ci&&location.hash.length>1){let e=decodeURIComponent(location.hash.slice(1));if(!document.getElementById(e))try{let{base:t,sections:n}=JSON.parse(Ci.textContent||`{}`),r=n?.[e];if(r){let e=new URL(`${t}${r===`index.html`?``:r}`,location.origin);e.search=location.search,e.hash=location.hash,location.replace(e.href)}}catch{}}var wi=document.querySelector(`.nav-drawer`);if(wi&&window.matchMedia(`(max-width: 1050px)`).matches&&wi.removeAttribute(`open`),new URLSearchParams(location.search).has(`progress-report`)){for(let e of document.querySelectorAll(`a[data-chapter-link]`)){let t=new URL(e.href);t.searchParams.set(`progress-report`,``),e.href=t.href.replace(`progress-report=`,`progress-report`)}let e=document.createElement(`a`);e.className=`progress-return`,e.href=`http://127.0.0.1:4177`,e.textContent=`Progress Report`,document.body.append(e)}for(let e of[`click`,`auxclick`,`contextmenu`])document.addEventListener(e,e=>{let t=e.composedPath().find(e=>e instanceof HTMLAnchorElement);if(!t)return;let n=t.getAttribute(`href`),r=new URL(location.href),i=new URL(t.href),a=e=>e.endsWith(`/`)?e+`index.html`:e;(n?.startsWith(`#`)||i.hash&&i.origin===r.origin&&a(i.pathname)===a(r.pathname))&&(r.hash=n?.startsWith(`#`)?n:i.hash,t.href=r.href)},{capture:!0});var Ti=8,Ei=1400,Di=new Intl.Collator(`en`,{sensitivity:`base`}),Oi=new CSSStyleSheet;Oi.replaceSync(yi);var ki=document.getElementById(`content`)?.dataset.chapterData,Ai=new Map,Q=new Map,ji=new Set;function Mi(e,t){let n=e.rows.map((e,t)=>({id:String(t),cells:e}));if(t?.sort){let r=Number(t.sort.column),i=t.sort.direction;n.sort((t,n)=>xi(t.cells[r],n.cells[r],e.numeric[r],i,Di)*(i===`descending`?-1:1))}let r=[e.headers,...n.map(e=>e.cells)].map(e=>e.map(Si).join(`,`)).join(`\r
`),i=URL.createObjectURL(new Blob([`﻿`+r],{type:`text/csv;charset=utf-8`})),a=document.createElement(`a`);a.href=i,a.download=e.title.toLowerCase().replace(/[^a-z0-9]+/g,`-`)+`.csv`,a.hidden=!0,document.body.append(a),a.click(),a.remove(),setTimeout(()=>URL.revokeObjectURL(i),1e3)}function Ni(e){let t=Q.get(e);if(!t)return;let{wrapper:n,table:r}=t,i=n.querySelector(`.table-interactive`),a=n.querySelector(`.table-fallback`),o=n.querySelector(`.table-actions`);r.remove(),i&&(i.textContent=``,i.hidden=!0),a&&(a.hidden=!1),o&&(o.hidden=!0),Q.delete(e)}function Pi(){if(Q.size<=Ti)return;let e=window.innerHeight||844,t=[...Q.entries()].filter(([t,n])=>{if(t===`reference-comparison`||n.table.sort||n.wrapper.contains(document.activeElement))return!1;let r=n.wrapper.getBoundingClientRect();return r.bottom<-1400||r.top>e+Ei}).sort((e,t)=>e[1].lastTouched-t[1].lastTouched);for(let[e]of t){if(Q.size<=Ti)break;Ni(e)}}async function $(e){let t=e?.dataset?.tableId;if(!t||Q.has(t)||ji.has(t))return;let n=Ai.get(t);if(n){ji.add(t);try{let r=document.createElement(`en-data-table`);r.id=n.original?`results-table`:n.id+`-native`,r.label=n.title,r.caption=n.caption||n.title,r.mode=`all`,r.sticky=`header`;let i=n.headers.map((e,t)=>n.numeric[t]?Math.max(9,Math.ceil(Math.max(...e.split(/\s+/).map(e=>e.length))*.6+5)):t===0?15:20);r.style.setProperty(`--en-data-table-min-inline-size`,`${Math.max(48,i.reduce((e,t)=>e+t,0))}rem`),r.style.setProperty(`--en-data-table-viewport-size`,n.rows.length>16?`36rem`:`none`),r.items=n.rows.map((e,t)=>({id:String(t),cells:e,html:n.html[t]})),r.getKey=e=>e.id,r.columns=n.headers.map((e,t)=>({key:String(t),label:e,className:e===`Implementation`?`implementation-column`:void 0,rowHeader:t===0,width:e===`Implementation`?`clamp(9rem, 30vw, 15rem)`:`${i[t]}rem`,compare:(e,i)=>xi(e.cells[t],i.cells[t],n.numeric[t],r.sort?.direction,Di),renderCell:e=>vi(t===0&&e.cells[t]===`En Reve`?`<strong>`+e.html[t]+`</strong>`:e.html[t])}));let a=e.querySelector(`.table-interactive`);a.textContent=``,a.append(r),await r.updateComplete,r.shadowRoot.adoptedStyleSheets=[...r.shadowRoot.adoptedStyleSheets,Oi],e.querySelector(`.table-fallback`).hidden=!0,a.hidden=!1,e.querySelector(`.table-actions`).hidden=!1;let o=e.querySelector(`[role="status"]`);r.addEventListener(`en-sort`,async()=>{await r.updateComplete;let e=r.sort;e&&(o.textContent=`${n.headers[Number(e.column)]} · ${e.direction} · ${r.items.length} rows`)}),e.dataset.actionsBound||(e.dataset.actionsBound=`true`,e.querySelector(`.table-actions en-button`).addEventListener(`click`,()=>{let e=Q.get(t);e&&(e.table.sort=void 0,o.textContent=`Source order · ${e.table.items.length} rows`)}),e.querySelector(`.export-table`).addEventListener(`click`,()=>{Mi(n,Q.get(t)?.table)})),Q.set(t,{wrapper:e,table:r,lastTouched:performance.now()}),Pi()}finally{ji.delete(t)}}}async function Fi(){if(!ki)return;let e=await fetch(new URL(ki,location.origin));if(!e.ok)return;let t=await e.json();for(let e of t)Ai.set(e.id,e);let n=[...document.querySelectorAll(`.measurement-table`)];if(!n.length)return;let r=document.getElementById(`reference-comparison`);if(r&&await $(r),`IntersectionObserver`in window){let e=new IntersectionObserver(e=>{for(let t of e){let e=t.target,n=e.dataset.tableId;if(t.isIntersecting){let t=Q.get(n);t?t.lastTouched=performance.now():$(e)}}Pi()},{rootMargin:`350px 0px`});for(let t of n)e.observe(t)}else for(let e of n)await $(e);for(let e of n)e.addEventListener(`pointerenter`,()=>void $(e),{once:!0,passive:!0}),e.addEventListener(`focusin`,()=>void $(e))}Fi();