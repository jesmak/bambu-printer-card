/*! bambu-printer-card 1.0.0 | MIT License */
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __decorateClass = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc(target, key) : target;
  for (var i5 = decorators.length - 1, decorator; i5 >= 0; i5--)
    if (decorator = decorators[i5])
      result = (kind ? decorator(target, key, result) : decorator(result)) || result;
  if (kind && result) __defProp(target, key, result);
  return result;
};

// node_modules/@lit/reactive-element/css-tag.js
var t = globalThis;
var e = t.ShadowRoot && (void 0 === t.ShadyCSS || t.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype;
var s = /* @__PURE__ */ Symbol();
var o = /* @__PURE__ */ new WeakMap();
var n = class {
  constructor(t4, e5, o6) {
    if (this._$cssResult$ = true, o6 !== s) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = t4, this.t = e5;
  }
  get styleSheet() {
    let t4 = this.o;
    const s4 = this.t;
    if (e && void 0 === t4) {
      const e5 = void 0 !== s4 && 1 === s4.length;
      e5 && (t4 = o.get(s4)), void 0 === t4 && ((this.o = t4 = new CSSStyleSheet()).replaceSync(this.cssText), e5 && o.set(s4, t4));
    }
    return t4;
  }
  toString() {
    return this.cssText;
  }
};
var r = (t4) => new n("string" == typeof t4 ? t4 : t4 + "", void 0, s);
var i = (t4, ...e5) => {
  const o6 = 1 === t4.length ? t4[0] : e5.reduce((e6, s4, o7) => e6 + ((t5) => {
    if (true === t5._$cssResult$) return t5.cssText;
    if ("number" == typeof t5) return t5;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + t5 + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(s4) + t4[o7 + 1], t4[0]);
  return new n(o6, t4, s);
};
var S = (s4, o6) => {
  if (e) s4.adoptedStyleSheets = o6.map((t4) => t4 instanceof CSSStyleSheet ? t4 : t4.styleSheet);
  else for (const e5 of o6) {
    const o7 = document.createElement("style"), n5 = t.litNonce;
    void 0 !== n5 && o7.setAttribute("nonce", n5), o7.textContent = e5.cssText, s4.appendChild(o7);
  }
};
var c = e ? (t4) => t4 : (t4) => t4 instanceof CSSStyleSheet ? ((t5) => {
  let e5 = "";
  for (const s4 of t5.cssRules) e5 += s4.cssText;
  return r(e5);
})(t4) : t4;

// node_modules/@lit/reactive-element/reactive-element.js
var { is: i2, defineProperty: e2, getOwnPropertyDescriptor: h, getOwnPropertyNames: r2, getOwnPropertySymbols: o2, getPrototypeOf: n2 } = Object;
var a = globalThis;
var c2 = a.trustedTypes;
var l = c2 ? c2.emptyScript : "";
var p = a.reactiveElementPolyfillSupport;
var d = (t4, s4) => t4;
var u = { toAttribute(t4, s4) {
  switch (s4) {
    case Boolean:
      t4 = t4 ? l : null;
      break;
    case Object:
    case Array:
      t4 = null == t4 ? t4 : JSON.stringify(t4);
  }
  return t4;
}, fromAttribute(t4, s4) {
  let i5 = t4;
  switch (s4) {
    case Boolean:
      i5 = null !== t4;
      break;
    case Number:
      i5 = null === t4 ? null : Number(t4);
      break;
    case Object:
    case Array:
      try {
        i5 = JSON.parse(t4);
      } catch (t5) {
        i5 = null;
      }
  }
  return i5;
} };
var f = (t4, s4) => !i2(t4, s4);
var b = { attribute: true, type: String, converter: u, reflect: false, useDefault: false, hasChanged: f };
Symbol.metadata ?? (Symbol.metadata = /* @__PURE__ */ Symbol("metadata")), a.litPropertyMetadata ?? (a.litPropertyMetadata = /* @__PURE__ */ new WeakMap());
var y = class extends HTMLElement {
  static addInitializer(t4) {
    this._$Ei(), (this.l ?? (this.l = [])).push(t4);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(t4, s4 = b) {
    if (s4.state && (s4.attribute = false), this._$Ei(), this.prototype.hasOwnProperty(t4) && ((s4 = Object.create(s4)).wrapped = true), this.elementProperties.set(t4, s4), !s4.noAccessor) {
      const i5 = /* @__PURE__ */ Symbol(), h3 = this.getPropertyDescriptor(t4, i5, s4);
      void 0 !== h3 && e2(this.prototype, t4, h3);
    }
  }
  static getPropertyDescriptor(t4, s4, i5) {
    const { get: e5, set: r6 } = h(this.prototype, t4) ?? { get() {
      return this[s4];
    }, set(t5) {
      this[s4] = t5;
    } };
    return { get: e5, set(s5) {
      const h3 = e5?.call(this);
      r6?.call(this, s5), this.requestUpdate(t4, h3, i5);
    }, configurable: true, enumerable: true };
  }
  static getPropertyOptions(t4) {
    return this.elementProperties.get(t4) ?? b;
  }
  static _$Ei() {
    if (this.hasOwnProperty(d("elementProperties"))) return;
    const t4 = n2(this);
    t4.finalize(), void 0 !== t4.l && (this.l = [...t4.l]), this.elementProperties = new Map(t4.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(d("finalized"))) return;
    if (this.finalized = true, this._$Ei(), this.hasOwnProperty(d("properties"))) {
      const t5 = this.properties, s4 = [...r2(t5), ...o2(t5)];
      for (const i5 of s4) this.createProperty(i5, t5[i5]);
    }
    const t4 = this[Symbol.metadata];
    if (null !== t4) {
      const s4 = litPropertyMetadata.get(t4);
      if (void 0 !== s4) for (const [t5, i5] of s4) this.elementProperties.set(t5, i5);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [t5, s4] of this.elementProperties) {
      const i5 = this._$Eu(t5, s4);
      void 0 !== i5 && this._$Eh.set(i5, t5);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(s4) {
    const i5 = [];
    if (Array.isArray(s4)) {
      const e5 = new Set(s4.flat(1 / 0).reverse());
      for (const s5 of e5) i5.unshift(c(s5));
    } else void 0 !== s4 && i5.push(c(s4));
    return i5;
  }
  static _$Eu(t4, s4) {
    const i5 = s4.attribute;
    return false === i5 ? void 0 : "string" == typeof i5 ? i5 : "string" == typeof t4 ? t4.toLowerCase() : void 0;
  }
  constructor() {
    super(), this._$Ep = void 0, this.isUpdatePending = false, this.hasUpdated = false, this._$Em = null, this._$Ev();
  }
  _$Ev() {
    this._$ES = new Promise((t4) => this.enableUpdating = t4), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((t4) => t4(this));
  }
  addController(t4) {
    (this._$EO ?? (this._$EO = /* @__PURE__ */ new Set())).add(t4), void 0 !== this.renderRoot && this.isConnected && t4.hostConnected?.();
  }
  removeController(t4) {
    this._$EO?.delete(t4);
  }
  _$E_() {
    const t4 = /* @__PURE__ */ new Map(), s4 = this.constructor.elementProperties;
    for (const i5 of s4.keys()) this.hasOwnProperty(i5) && (t4.set(i5, this[i5]), delete this[i5]);
    t4.size > 0 && (this._$Ep = t4);
  }
  createRenderRoot() {
    const t4 = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return S(t4, this.constructor.elementStyles), t4;
  }
  connectedCallback() {
    this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this.enableUpdating(true), this._$EO?.forEach((t4) => t4.hostConnected?.());
  }
  enableUpdating(t4) {
  }
  disconnectedCallback() {
    this._$EO?.forEach((t4) => t4.hostDisconnected?.());
  }
  attributeChangedCallback(t4, s4, i5) {
    this._$AK(t4, i5);
  }
  _$ET(t4, s4) {
    const i5 = this.constructor.elementProperties.get(t4), e5 = this.constructor._$Eu(t4, i5);
    if (void 0 !== e5 && true === i5.reflect) {
      const h3 = (void 0 !== i5.converter?.toAttribute ? i5.converter : u).toAttribute(s4, i5.type);
      this._$Em = t4, null == h3 ? this.removeAttribute(e5) : this.setAttribute(e5, h3), this._$Em = null;
    }
  }
  _$AK(t4, s4) {
    const i5 = this.constructor, e5 = i5._$Eh.get(t4);
    if (void 0 !== e5 && this._$Em !== e5) {
      const t5 = i5.getPropertyOptions(e5), h3 = "function" == typeof t5.converter ? { fromAttribute: t5.converter } : void 0 !== t5.converter?.fromAttribute ? t5.converter : u;
      this._$Em = e5;
      const r6 = h3.fromAttribute(s4, t5.type);
      this[e5] = r6 ?? this._$Ej?.get(e5) ?? r6, this._$Em = null;
    }
  }
  requestUpdate(t4, s4, i5, e5 = false, h3) {
    if (void 0 !== t4) {
      const r6 = this.constructor;
      if (false === e5 && (h3 = this[t4]), i5 ?? (i5 = r6.getPropertyOptions(t4)), !((i5.hasChanged ?? f)(h3, s4) || i5.useDefault && i5.reflect && h3 === this._$Ej?.get(t4) && !this.hasAttribute(r6._$Eu(t4, i5)))) return;
      this.C(t4, s4, i5);
    }
    false === this.isUpdatePending && (this._$ES = this._$EP());
  }
  C(t4, s4, { useDefault: i5, reflect: e5, wrapped: h3 }, r6) {
    i5 && !(this._$Ej ?? (this._$Ej = /* @__PURE__ */ new Map())).has(t4) && (this._$Ej.set(t4, r6 ?? s4 ?? this[t4]), true !== h3 || void 0 !== r6) || (this._$AL.has(t4) || (this.hasUpdated || i5 || (s4 = void 0), this._$AL.set(t4, s4)), true === e5 && this._$Em !== t4 && (this._$Eq ?? (this._$Eq = /* @__PURE__ */ new Set())).add(t4));
  }
  async _$EP() {
    this.isUpdatePending = true;
    try {
      await this._$ES;
    } catch (t5) {
      Promise.reject(t5);
    }
    const t4 = this.scheduleUpdate();
    return null != t4 && await t4, !this.isUpdatePending;
  }
  scheduleUpdate() {
    return this.performUpdate();
  }
  performUpdate() {
    if (!this.isUpdatePending) return;
    if (!this.hasUpdated) {
      if (this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this._$Ep) {
        for (const [t6, s5] of this._$Ep) this[t6] = s5;
        this._$Ep = void 0;
      }
      const t5 = this.constructor.elementProperties;
      if (t5.size > 0) for (const [s5, i5] of t5) {
        const { wrapped: t6 } = i5, e5 = this[s5];
        true !== t6 || this._$AL.has(s5) || void 0 === e5 || this.C(s5, void 0, i5, e5);
      }
    }
    let t4 = false;
    const s4 = this._$AL;
    try {
      t4 = this.shouldUpdate(s4), t4 ? (this.willUpdate(s4), this._$EO?.forEach((t5) => t5.hostUpdate?.()), this.update(s4)) : this._$EM();
    } catch (s5) {
      throw t4 = false, this._$EM(), s5;
    }
    t4 && this._$AE(s4);
  }
  willUpdate(t4) {
  }
  _$AE(t4) {
    this._$EO?.forEach((t5) => t5.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = true, this.firstUpdated(t4)), this.updated(t4);
  }
  _$EM() {
    this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = false;
  }
  get updateComplete() {
    return this.getUpdateComplete();
  }
  getUpdateComplete() {
    return this._$ES;
  }
  shouldUpdate(t4) {
    return true;
  }
  update(t4) {
    this._$Eq && (this._$Eq = this._$Eq.forEach((t5) => this._$ET(t5, this[t5]))), this._$EM();
  }
  updated(t4) {
  }
  firstUpdated(t4) {
  }
};
y.elementStyles = [], y.shadowRootOptions = { mode: "open" }, y[d("elementProperties")] = /* @__PURE__ */ new Map(), y[d("finalized")] = /* @__PURE__ */ new Map(), p?.({ ReactiveElement: y }), (a.reactiveElementVersions ?? (a.reactiveElementVersions = [])).push("2.1.2");

// node_modules/lit-html/lit-html.js
var t2 = globalThis;
var i3 = (t4) => t4;
var s2 = t2.trustedTypes;
var e3 = s2 ? s2.createPolicy("lit-html", { createHTML: (t4) => t4 }) : void 0;
var h2 = "$lit$";
var o3 = `lit$${Math.random().toFixed(9).slice(2)}$`;
var n3 = "?" + o3;
var r3 = `<${n3}>`;
var l2 = document;
var c3 = () => l2.createComment("");
var a2 = (t4) => null === t4 || "object" != typeof t4 && "function" != typeof t4;
var u2 = Array.isArray;
var d2 = (t4) => u2(t4) || "function" == typeof t4?.[Symbol.iterator];
var f2 = "[ 	\n\f\r]";
var v = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g;
var _ = /-->/g;
var m = />/g;
var p2 = RegExp(`>|${f2}(?:([^\\s"'>=/]+)(${f2}*=${f2}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g");
var g = /'/g;
var $ = /"/g;
var y2 = /^(?:script|style|textarea|title)$/i;
var x = (t4) => (i5, ...s4) => ({ _$litType$: t4, strings: i5, values: s4 });
var b2 = x(1);
var w = x(2);
var T = x(3);
var E = /* @__PURE__ */ Symbol.for("lit-noChange");
var A = /* @__PURE__ */ Symbol.for("lit-nothing");
var C = /* @__PURE__ */ new WeakMap();
var P = l2.createTreeWalker(l2, 129);
function V(t4, i5) {
  if (!u2(t4) || !t4.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return void 0 !== e3 ? e3.createHTML(i5) : i5;
}
var N = (t4, i5) => {
  const s4 = t4.length - 1, e5 = [];
  let n5, l3 = 2 === i5 ? "<svg>" : 3 === i5 ? "<math>" : "", c4 = v;
  for (let i6 = 0; i6 < s4; i6++) {
    const s5 = t4[i6];
    let a3, u3, d3 = -1, f3 = 0;
    for (; f3 < s5.length && (c4.lastIndex = f3, u3 = c4.exec(s5), null !== u3); ) f3 = c4.lastIndex, c4 === v ? "!--" === u3[1] ? c4 = _ : void 0 !== u3[1] ? c4 = m : void 0 !== u3[2] ? (y2.test(u3[2]) && (n5 = RegExp("</" + u3[2], "g")), c4 = p2) : void 0 !== u3[3] && (c4 = p2) : c4 === p2 ? ">" === u3[0] ? (c4 = n5 ?? v, d3 = -1) : void 0 === u3[1] ? d3 = -2 : (d3 = c4.lastIndex - u3[2].length, a3 = u3[1], c4 = void 0 === u3[3] ? p2 : '"' === u3[3] ? $ : g) : c4 === $ || c4 === g ? c4 = p2 : c4 === _ || c4 === m ? c4 = v : (c4 = p2, n5 = void 0);
    const x2 = c4 === p2 && t4[i6 + 1].startsWith("/>") ? " " : "";
    l3 += c4 === v ? s5 + r3 : d3 >= 0 ? (e5.push(a3), s5.slice(0, d3) + h2 + s5.slice(d3) + o3 + x2) : s5 + o3 + (-2 === d3 ? i6 : x2);
  }
  return [V(t4, l3 + (t4[s4] || "<?>") + (2 === i5 ? "</svg>" : 3 === i5 ? "</math>" : "")), e5];
};
var S2 = class _S {
  constructor({ strings: t4, _$litType$: i5 }, e5) {
    let r6;
    this.parts = [];
    let l3 = 0, a3 = 0;
    const u3 = t4.length - 1, d3 = this.parts, [f3, v2] = N(t4, i5);
    if (this.el = _S.createElement(f3, e5), P.currentNode = this.el.content, 2 === i5 || 3 === i5) {
      const t5 = this.el.content.firstChild;
      t5.replaceWith(...t5.childNodes);
    }
    for (; null !== (r6 = P.nextNode()) && d3.length < u3; ) {
      if (1 === r6.nodeType) {
        if (r6.hasAttributes()) for (const t5 of r6.getAttributeNames()) if (t5.endsWith(h2)) {
          const i6 = v2[a3++], s4 = r6.getAttribute(t5).split(o3), e6 = /([.?@])?(.*)/.exec(i6);
          d3.push({ type: 1, index: l3, name: e6[2], strings: s4, ctor: "." === e6[1] ? I : "?" === e6[1] ? L : "@" === e6[1] ? z : H }), r6.removeAttribute(t5);
        } else t5.startsWith(o3) && (d3.push({ type: 6, index: l3 }), r6.removeAttribute(t5));
        if (y2.test(r6.tagName)) {
          const t5 = r6.textContent.split(o3), i6 = t5.length - 1;
          if (i6 > 0) {
            r6.textContent = s2 ? s2.emptyScript : "";
            for (let s4 = 0; s4 < i6; s4++) r6.append(t5[s4], c3()), P.nextNode(), d3.push({ type: 2, index: ++l3 });
            r6.append(t5[i6], c3());
          }
        }
      } else if (8 === r6.nodeType) if (r6.data === n3) d3.push({ type: 2, index: l3 });
      else {
        let t5 = -1;
        for (; -1 !== (t5 = r6.data.indexOf(o3, t5 + 1)); ) d3.push({ type: 7, index: l3 }), t5 += o3.length - 1;
      }
      l3++;
    }
  }
  static createElement(t4, i5) {
    const s4 = l2.createElement("template");
    return s4.innerHTML = t4, s4;
  }
};
function M(t4, i5, s4 = t4, e5) {
  if (i5 === E) return i5;
  let h3 = void 0 !== e5 ? s4._$Co?.[e5] : s4._$Cl;
  const o6 = a2(i5) ? void 0 : i5._$litDirective$;
  return h3?.constructor !== o6 && (h3?._$AO?.(false), void 0 === o6 ? h3 = void 0 : (h3 = new o6(t4), h3._$AT(t4, s4, e5)), void 0 !== e5 ? (s4._$Co ?? (s4._$Co = []))[e5] = h3 : s4._$Cl = h3), void 0 !== h3 && (i5 = M(t4, h3._$AS(t4, i5.values), h3, e5)), i5;
}
var R = class {
  constructor(t4, i5) {
    this._$AV = [], this._$AN = void 0, this._$AD = t4, this._$AM = i5;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(t4) {
    const { el: { content: i5 }, parts: s4 } = this._$AD, e5 = (t4?.creationScope ?? l2).importNode(i5, true);
    P.currentNode = e5;
    let h3 = P.nextNode(), o6 = 0, n5 = 0, r6 = s4[0];
    for (; void 0 !== r6; ) {
      if (o6 === r6.index) {
        let i6;
        2 === r6.type ? i6 = new k(h3, h3.nextSibling, this, t4) : 1 === r6.type ? i6 = new r6.ctor(h3, r6.name, r6.strings, this, t4) : 6 === r6.type && (i6 = new Z(h3, this, t4)), this._$AV.push(i6), r6 = s4[++n5];
      }
      o6 !== r6?.index && (h3 = P.nextNode(), o6++);
    }
    return P.currentNode = l2, e5;
  }
  p(t4) {
    let i5 = 0;
    for (const s4 of this._$AV) void 0 !== s4 && (void 0 !== s4.strings ? (s4._$AI(t4, s4, i5), i5 += s4.strings.length - 2) : s4._$AI(t4[i5])), i5++;
  }
};
var k = class _k {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(t4, i5, s4, e5) {
    this.type = 2, this._$AH = A, this._$AN = void 0, this._$AA = t4, this._$AB = i5, this._$AM = s4, this.options = e5, this._$Cv = e5?.isConnected ?? true;
  }
  get parentNode() {
    let t4 = this._$AA.parentNode;
    const i5 = this._$AM;
    return void 0 !== i5 && 11 === t4?.nodeType && (t4 = i5.parentNode), t4;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(t4, i5 = this) {
    t4 = M(this, t4, i5), a2(t4) ? t4 === A || null == t4 || "" === t4 ? (this._$AH !== A && this._$AR(), this._$AH = A) : t4 !== this._$AH && t4 !== E && this._(t4) : void 0 !== t4._$litType$ ? this.$(t4) : void 0 !== t4.nodeType ? this.T(t4) : d2(t4) ? this.k(t4) : this._(t4);
  }
  O(t4) {
    return this._$AA.parentNode.insertBefore(t4, this._$AB);
  }
  T(t4) {
    this._$AH !== t4 && (this._$AR(), this._$AH = this.O(t4));
  }
  _(t4) {
    this._$AH !== A && a2(this._$AH) ? this._$AA.nextSibling.data = t4 : this.T(l2.createTextNode(t4)), this._$AH = t4;
  }
  $(t4) {
    const { values: i5, _$litType$: s4 } = t4, e5 = "number" == typeof s4 ? this._$AC(t4) : (void 0 === s4.el && (s4.el = S2.createElement(V(s4.h, s4.h[0]), this.options)), s4);
    if (this._$AH?._$AD === e5) this._$AH.p(i5);
    else {
      const t5 = new R(e5, this), s5 = t5.u(this.options);
      t5.p(i5), this.T(s5), this._$AH = t5;
    }
  }
  _$AC(t4) {
    let i5 = C.get(t4.strings);
    return void 0 === i5 && C.set(t4.strings, i5 = new S2(t4)), i5;
  }
  k(t4) {
    u2(this._$AH) || (this._$AH = [], this._$AR());
    const i5 = this._$AH;
    let s4, e5 = 0;
    for (const h3 of t4) e5 === i5.length ? i5.push(s4 = new _k(this.O(c3()), this.O(c3()), this, this.options)) : s4 = i5[e5], s4._$AI(h3), e5++;
    e5 < i5.length && (this._$AR(s4 && s4._$AB.nextSibling, e5), i5.length = e5);
  }
  _$AR(t4 = this._$AA.nextSibling, s4) {
    for (this._$AP?.(false, true, s4); t4 !== this._$AB; ) {
      const s5 = i3(t4).nextSibling;
      i3(t4).remove(), t4 = s5;
    }
  }
  setConnected(t4) {
    void 0 === this._$AM && (this._$Cv = t4, this._$AP?.(t4));
  }
};
var H = class {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(t4, i5, s4, e5, h3) {
    this.type = 1, this._$AH = A, this._$AN = void 0, this.element = t4, this.name = i5, this._$AM = e5, this.options = h3, s4.length > 2 || "" !== s4[0] || "" !== s4[1] ? (this._$AH = Array(s4.length - 1).fill(new String()), this.strings = s4) : this._$AH = A;
  }
  _$AI(t4, i5 = this, s4, e5) {
    const h3 = this.strings;
    let o6 = false;
    if (void 0 === h3) t4 = M(this, t4, i5, 0), o6 = !a2(t4) || t4 !== this._$AH && t4 !== E, o6 && (this._$AH = t4);
    else {
      const e6 = t4;
      let n5, r6;
      for (t4 = h3[0], n5 = 0; n5 < h3.length - 1; n5++) r6 = M(this, e6[s4 + n5], i5, n5), r6 === E && (r6 = this._$AH[n5]), o6 || (o6 = !a2(r6) || r6 !== this._$AH[n5]), r6 === A ? t4 = A : t4 !== A && (t4 += (r6 ?? "") + h3[n5 + 1]), this._$AH[n5] = r6;
    }
    o6 && !e5 && this.j(t4);
  }
  j(t4) {
    t4 === A ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t4 ?? "");
  }
};
var I = class extends H {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(t4) {
    this.element[this.name] = t4 === A ? void 0 : t4;
  }
};
var L = class extends H {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(t4) {
    this.element.toggleAttribute(this.name, !!t4 && t4 !== A);
  }
};
var z = class extends H {
  constructor(t4, i5, s4, e5, h3) {
    super(t4, i5, s4, e5, h3), this.type = 5;
  }
  _$AI(t4, i5 = this) {
    if ((t4 = M(this, t4, i5, 0) ?? A) === E) return;
    const s4 = this._$AH, e5 = t4 === A && s4 !== A || t4.capture !== s4.capture || t4.once !== s4.once || t4.passive !== s4.passive, h3 = t4 !== A && (s4 === A || e5);
    e5 && this.element.removeEventListener(this.name, this, s4), h3 && this.element.addEventListener(this.name, this, t4), this._$AH = t4;
  }
  handleEvent(t4) {
    "function" == typeof this._$AH ? this._$AH.call(this.options?.host ?? this.element, t4) : this._$AH.handleEvent(t4);
  }
};
var Z = class {
  constructor(t4, i5, s4) {
    this.element = t4, this.type = 6, this._$AN = void 0, this._$AM = i5, this.options = s4;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(t4) {
    M(this, t4);
  }
};
var B = t2.litHtmlPolyfillSupport;
B?.(S2, k), (t2.litHtmlVersions ?? (t2.litHtmlVersions = [])).push("3.3.3");
var D = (t4, i5, s4) => {
  const e5 = s4?.renderBefore ?? i5;
  let h3 = e5._$litPart$;
  if (void 0 === h3) {
    const t5 = s4?.renderBefore ?? null;
    e5._$litPart$ = h3 = new k(i5.insertBefore(c3(), t5), t5, void 0, s4 ?? {});
  }
  return h3._$AI(t4), h3;
};

// node_modules/lit-element/lit-element.js
var s3 = globalThis;
var i4 = class extends y {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    var _a;
    const t4 = super.createRenderRoot();
    return (_a = this.renderOptions).renderBefore ?? (_a.renderBefore = t4.firstChild), t4;
  }
  update(t4) {
    const r6 = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t4), this._$Do = D(r6, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(true);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(false);
  }
  render() {
    return E;
  }
};
i4._$litElement$ = true, i4["finalized"] = true, s3.litElementHydrateSupport?.({ LitElement: i4 });
var o4 = s3.litElementPolyfillSupport;
o4?.({ LitElement: i4 });
(s3.litElementVersions ?? (s3.litElementVersions = [])).push("4.2.2");

// node_modules/@lit/reactive-element/decorators/custom-element.js
var t3 = (t4) => (e5, o6) => {
  void 0 !== o6 ? o6.addInitializer(() => {
    customElements.define(t4, e5);
  }) : customElements.define(t4, e5);
};

// node_modules/@lit/reactive-element/decorators/property.js
var o5 = { attribute: true, type: String, converter: u, reflect: false, hasChanged: f };
var r4 = (t4 = o5, e5, r6) => {
  const { kind: n5, metadata: i5 } = r6;
  let s4 = globalThis.litPropertyMetadata.get(i5);
  if (void 0 === s4 && globalThis.litPropertyMetadata.set(i5, s4 = /* @__PURE__ */ new Map()), "setter" === n5 && ((t4 = Object.create(t4)).wrapped = true), s4.set(r6.name, t4), "accessor" === n5) {
    const { name: o6 } = r6;
    return { set(r7) {
      const n6 = e5.get.call(this);
      e5.set.call(this, r7), this.requestUpdate(o6, n6, t4, true, r7);
    }, init(e6) {
      return void 0 !== e6 && this.C(o6, void 0, t4, e6), e6;
    } };
  }
  if ("setter" === n5) {
    const { name: o6 } = r6;
    return function(r7) {
      const n6 = this[o6];
      e5.call(this, r7), this.requestUpdate(o6, n6, t4, true, r7);
    };
  }
  throw Error("Unsupported decorator location: " + n5);
};
function n4(t4) {
  return (e5, o6) => "object" == typeof o6 ? r4(t4, e5, o6) : ((t5, e6, o7) => {
    const r6 = e6.hasOwnProperty(o7);
    return e6.constructor.createProperty(o7, t5), r6 ? Object.getOwnPropertyDescriptor(e6, o7) : void 0;
  })(t4, e5, o6);
}

// node_modules/@lit/reactive-element/decorators/state.js
function r5(r6) {
  return n4({ ...r6, state: true, attribute: false });
}

// src/const.ts
var CARD_VERSION = "1.0.0";
var PENDING_MS = 1e4;
var CAMERA_MS = 1e4;

// src/editor-parts.ts
function helperOf(text, name, title = "") {
  const key = `editor.${name}_helper`;
  const helper = text(key);
  return helper === key ? void 0 : helper.replace("{title}", () => title);
}
function dropdown(name, values, text) {
  return {
    name,
    required: true,
    selector: { select: { mode: "dropdown", options: values.map((value) => ({ value, label: text(`editor.${name}_${value}`) })) } }
  };
}
function shownField(offered, label) {
  return {
    name: "shown",
    selector: { select: { multiple: true, mode: "list", options: offered.map((value) => ({ value, label: label(value) })) } }
  };
}
function shownOf(offered, hidden) {
  return offered.filter((part) => !(hidden ?? []).includes(part));
}
function hiddenOf(all, offered, shown, hidden) {
  return all.filter((part) => offered.includes(part) ? !shown.includes(part) : (hidden ?? []).includes(part));
}
var TYPING_MS = 350;
function typedOnly(after, before, texts) {
  const a3 = after ?? {};
  const b3 = before ?? {};
  const changed = [.../* @__PURE__ */ new Set([...Object.keys(a3), ...Object.keys(b3)])].filter((key) => JSON.stringify(a3[key]) !== JSON.stringify(b3[key]));
  return changed.length > 0 && changed.every((key) => texts.includes(key));
}
var Typing = class {
  constructor(host, send) {
    this.send = send;
    host.addEventListener("focusout", () => {
      if (this.pending !== void 0) this.now();
    });
  }
  /** A change made: a typed one waits, any other goes now. */
  changed(typed) {
    window.clearTimeout(this.pending);
    if (typed) this.pending = window.setTimeout(() => this.now(), TYPING_MS);
    else this.now();
  }
  now() {
    window.clearTimeout(this.pending);
    this.pending = void 0;
    this.send();
  }
};

// src/localize/languages/en.json
var en_default = {
  common: {
    name: "Bambu printer card",
    description: "A Bambu Lab 3D printer's job, picture, controls, temperatures and filaments"
  },
  card: {
    choose: "Select a printer in the card's settings",
    missing: "Printer not found",
    wrong_kind: "The selected device is not a Bambu Lab printer",
    wrong_hide: "hide must be a list",
    wrong_picture: "Invalid first_picture {value}. It must be auto, model or camera.",
    nothing_shown: "Select the details shown in the card's settings",
    light_on: "Turn the chamber light on",
    light_off: "Turn the chamber light off",
    no_job: "No job",
    no_connection: "The printer can't be reached",
    progress: "The job's progress",
    layer: "Layer {layer} / {layers}",
    ready: "Done {time} ({left})",
    left: "{left} left",
    hours: "{hours} h {minutes} min",
    minutes: "{minutes} min",
    finished: "Finished {time}",
    model: "Model",
    camera: "Camera",
    enlarge: "Open larger",
    close: "Close",
    open_guide: "Open Bambu's guide",
    pause: "Pause",
    resume: "Resume",
    stop: "Stop",
    stop_ask: "Stop the job?",
    cancel: "Cancel",
    target: "target {target}",
    speed: "Printing speed",
    filaments: "Filaments",
    external: "External spool",
    external_spool: "external spool",
    slot: "slot {slot}",
    spool_left: "{left} left",
    humidity: "humidity {humidity}",
    empty: "Empty",
    unknown_filament: "Unknown",
    in_use: "in use",
    run_out: "run out"
  },
  phase: {
    offline: "No connection",
    idle: "Idle",
    prepare: "Preparing",
    running: "Printing",
    pause: "Paused",
    finish: "Finished",
    failed: "Stopped"
  },
  heater: {
    nozzle: "Nozzle",
    left_nozzle: "Left",
    right_nozzle: "Right",
    bed: "Bed",
    chamber: "Chamber"
  },
  speed: {
    silent: "Silent",
    standard: "Standard",
    sport: "Sport",
    ludicrous: "Ludicrous"
  },
  stage: {
    auto_bed_leveling: "Levelling the bed",
    heatbed_preheating: "Heating the bed",
    heatbed_stabilizing: "Evening out the bed's heat",
    sweeping_xy_mech_mode: "Measuring the XY axes' vibration",
    changing_filament: "Changing the filament",
    m400_pause: "The print file asked for a pause",
    paused_filament_runout: "The filament ran out",
    heating_hotend: "Heating the nozzle",
    calibrating_extrusion: "Calibrating the extrusion",
    scanning_bed_surface: "Scanning the bed's surface",
    inspecting_first_layer: "Inspecting the first layer",
    identifying_build_plate_type: "Identifying the build plate",
    calibrating_micro_lidar: "Calibrating the lidar",
    homing_toolhead: "Homing the toolhead",
    cleaning_nozzle_tip: "Cleaning the nozzle's tip",
    checking_extruder_temperature: "Checking the nozzle's temperature",
    paused_user: "Paused",
    paused_front_cover_falling: "The toolhead's front cover came off",
    calibrating_extrusion_flow: "Calibrating the flow",
    paused_nozzle_temperature_malfunction: "The nozzle's temperature has a fault",
    paused_heat_bed_temperature_malfunction: "The bed's temperature has a fault",
    filament_unloading: "Unloading the filament",
    paused_skipped_step: "A motor skipped steps",
    filament_loading: "Loading the filament",
    calibrating_motor_noise: "Calibrating the motors' noise",
    paused_ams_lost: "The connection to the AMS was lost",
    paused_low_fan_speed_heat_break: "The nozzle's cooling fan is too slow",
    paused_chamber_temperature_control_error: "The chamber's temperature control has a fault",
    cooling_chamber: "Cooling the chamber",
    paused_user_gcode: "The print file asked for a pause",
    motor_noise_showoff: "Showing off the motors' noise",
    paused_nozzle_filament_covered_detected: "Filament has built up around the nozzle",
    paused_cutter_error: "The filament cutter has a fault",
    paused_first_layer_error: "The first layer has a fault",
    paused_nozzle_clog: "The nozzle is clogged",
    check_absolute_accuracy_before_calibration: "Checking the accuracy before calibration",
    absolute_accuracy_calibration: "Calibrating the accuracy",
    check_absolute_accuracy_after_calibration: "Checking the accuracy after calibration",
    calibrate_nozzle_offset: "Calibrating the nozzles' offset",
    bed_level_high_temperature: "Levelling the hot bed",
    check_quick_release: "Checking the quick release",
    check_door_and_cover: "Checking the door and the cover",
    laser_calibration: "Calibrating the laser",
    check_plaform: "Checking the platform",
    check_birdeye_camera_position: "Checking the top camera's position",
    calibrate_birdeye_camera: "Calibrating the top camera",
    bed_level_phase_1: "Levelling the bed, phase 1",
    bed_level_phase_2: "Levelling the bed, phase 2",
    heating_chamber: "Heating the chamber",
    heated_bedcooling: "Cooling the bed",
    print_calibration_lines: "Printing calibration lines",
    check_material: "Checking the material",
    calibrating_live_view_camera: "Calibrating the camera",
    waiting_for_heatbed_temperature: "Waiting for the bed to heat",
    check_material_position: "Checking the material's position",
    calibrating_cutter_model_offset: "Calibrating the cutter's offset",
    measuring_surface: "Measuring the surface",
    thermal_preconditioning: "Evening out the temperatures",
    homing_blade_holder: "Homing the blade holder",
    calibrating_camera_offset: "Calibrating the camera's offset",
    calibrating_blade_holder_position: "Calibrating the blade holder's position",
    hotend_pick_place_test: "Testing the hotend change",
    waiting_chamber_temperature_equalize: "Waiting for the chamber's heat to even out",
    preparing_hotend: "Preparing the hotend",
    calibrating_detection_nozzle_clumping: "Calibrating the detection of buildup on the nozzle",
    purifying_chamber_air: "Purifying the chamber's air",
    measuring_rotary_attachment: "Measuring the rotary attachment",
    moving_toolhead_above_purge_chute: "Moving the toolhead to the purge chute",
    cooling_nozzle: "Cooling the nozzle",
    moving_toolhead_to_center_of_heatbed: "Moving the toolhead to the bed's centre",
    active_arc_fitting: "Fitting arcs",
    hotend_type_detection: "Identifying the hotend",
    build_plate_alignment_detection: "Checking the build plate's alignment",
    heatbed_surface_foreign_object_detection: "Looking for objects on the bed",
    heatbed_underside_foreign_object_detection: "Looking for objects under the bed",
    pre_extrusion_before_printing: "Extruding before printing",
    preparing_ams: "Preparing the AMS"
  },
  editor: {
    title: "Title",
    title_helper: "Left empty, the title shown is the printer's name. If a space is set as its content, the title is hidden. The whole header is hidden once its icon, state and light are gone too.",
    icon: "Icon",
    icon_helper: "Left empty, no icon is shown",
    icon_color: "Colour the icon by state",
    device: "Printer",
    shown: "Details shown",
    shown_helper: "They can also be split between two cards by hiding different parts on each",
    part_state: "The printer's state",
    part_light: "Chamber light",
    part_picture: "Picture of the model or from the camera",
    part_job: "The job and its progress",
    part_controls: "Pause and stop",
    part_temperatures: "Temperatures",
    part_speed: "Printing speed",
    part_filaments: "Filaments",
    part_external_spool: "External spool",
    part_ams_climate: "The AMS unit's temperature and humidity",
    first_picture: "Picture shown first",
    first_picture_helper: "Automatic shows the camera during a job and the model at other times",
    first_picture_auto: "Automatic",
    first_picture_model: "Model",
    first_picture_camera: "Camera"
  }
};

// src/localize/languages/fi.json
var fi_default = {
  common: {
    name: "Bambu-tulostinkortti",
    description: "Bambu Labin 3D-tulostimen ty\xF6, kuva, ohjaus, l\xE4mp\xF6tilat ja filamentit"
  },
  card: {
    choose: "Valitse tulostin kortin asetuksista",
    missing: "Tulostinta ei l\xF6ydy",
    wrong_kind: "Valittu laite ei ole Bambu Labin tulostin",
    wrong_hide: "Asetuksen hide on oltava lista",
    wrong_picture: "Virheellinen first_picture {value}. Sen on oltava auto, model tai camera.",
    nothing_shown: "Valitse n\xE4ytett\xE4v\xE4t tiedot kortin asetuksista",
    light_on: "Sytyt\xE4 kammion valo",
    light_off: "Sammuta kammion valo",
    no_job: "Ei ty\xF6t\xE4",
    no_connection: "Tulostimeen ei saada yhteytt\xE4",
    progress: "Ty\xF6n edistyminen",
    layer: "Kerros {layer} / {layers}",
    ready: "Valmis {time} ({left})",
    left: "{left} j\xE4ljell\xE4",
    hours: "{hours} t {minutes} min",
    minutes: "{minutes} min",
    finished: "Valmistui {time}",
    model: "Malli",
    camera: "Kamera",
    enlarge: "Avaa suurempana",
    close: "Sulje",
    open_guide: "Avaa Bambun ohje",
    pause: "Tauko",
    resume: "Jatka",
    stop: "Keskeyt\xE4",
    stop_ask: "Keskeytet\xE4\xE4nk\xF6 ty\xF6?",
    cancel: "Peru",
    target: "tavoite {target}",
    speed: "Tulostusnopeus",
    filaments: "Filamentit",
    external: "Ulkoinen kela",
    external_spool: "ulkoinen kela",
    slot: "lokero {slot}",
    spool_left: "j\xE4ljell\xE4 {left}",
    humidity: "kosteus {humidity}",
    empty: "Tyhj\xE4",
    unknown_filament: "Tuntematon",
    in_use: "k\xE4yt\xF6ss\xE4",
    run_out: "loppu"
  },
  phase: {
    offline: "Ei yhteytt\xE4",
    idle: "Vapaa",
    prepare: "Valmistelee",
    running: "Tulostaa",
    pause: "Tauolla",
    finish: "Valmis",
    failed: "Keskeytyi"
  },
  heater: {
    nozzle: "Suutin",
    left_nozzle: "Vasen",
    right_nozzle: "Oikea",
    bed: "Alusta",
    chamber: "Kammio"
  },
  speed: {
    silent: "Hiljainen",
    standard: "Normaali",
    sport: "Sport",
    ludicrous: "Hurja"
  },
  stage: {
    auto_bed_leveling: "Tasaa tulostusalustaa",
    heatbed_preheating: "L\xE4mmitt\xE4\xE4 alustaa",
    heatbed_stabilizing: "Tasaa alustan l\xE4mp\xF6\xE4",
    sweeping_xy_mech_mode: "Mittaa XY-akselien v\xE4r\xE4htely\xE4",
    changing_filament: "Vaihtaa filamenttia",
    m400_pause: "Tulostustiedosto pyysi tauon",
    paused_filament_runout: "Filamentti loppui",
    heating_hotend: "L\xE4mmitt\xE4\xE4 suutinta",
    calibrating_extrusion: "Kalibroi pursotusta",
    scanning_bed_surface: "Tutkii alustan pintaa",
    inspecting_first_layer: "Tarkastaa ensimm\xE4ist\xE4 kerrosta",
    identifying_build_plate_type: "Tunnistaa tulostusalustaa",
    calibrating_micro_lidar: "Kalibroi lidaria",
    homing_toolhead: "Ajaa tulostusp\xE4\xE4n kotiasentoon",
    cleaning_nozzle_tip: "Puhdistaa suuttimen k\xE4rke\xE4",
    checking_extruder_temperature: "Tarkistaa suuttimen l\xE4mp\xF6tilaa",
    paused_user: "Tauolla",
    paused_front_cover_falling: "Tulostusp\xE4\xE4n etukansi irtosi",
    calibrating_extrusion_flow: "Kalibroi virtausta",
    paused_nozzle_temperature_malfunction: "Suuttimen l\xE4mp\xF6tilassa on vika",
    paused_heat_bed_temperature_malfunction: "Alustan l\xE4mp\xF6tilassa on vika",
    filament_unloading: "Poistaa filamenttia",
    paused_skipped_step: "Moottori hukkasi askelia",
    filament_loading: "Sy\xF6tt\xE4\xE4 filamenttia",
    calibrating_motor_noise: "Kalibroi moottorien \xE4\xE4nt\xE4",
    paused_ams_lost: "Yhteys AMS-yksikk\xF6\xF6n katkesi",
    paused_low_fan_speed_heat_break: "Suuttimen j\xE4\xE4hdytystuuletin py\xF6rii liian hitaasti",
    paused_chamber_temperature_control_error: "Kammion l\xE4mp\xF6tilan s\xE4\xE4d\xF6ss\xE4 on vika",
    cooling_chamber: "J\xE4\xE4hdytt\xE4\xE4 kammiota",
    paused_user_gcode: "Tulostustiedosto pyysi tauon",
    motor_noise_showoff: "Esittelee moottorien \xE4\xE4nt\xE4",
    paused_nozzle_filament_covered_detected: "Suuttimen ymp\xE4rille on kertynyt filamenttia",
    paused_cutter_error: "Filamentin leikkurissa on vika",
    paused_first_layer_error: "Ensimm\xE4isess\xE4 kerroksessa on vika",
    paused_nozzle_clog: "Suutin on tukossa",
    check_absolute_accuracy_before_calibration: "Tarkistaa tarkkuutta ennen kalibrointia",
    absolute_accuracy_calibration: "Kalibroi tarkkuutta",
    check_absolute_accuracy_after_calibration: "Tarkistaa tarkkuutta kalibroinnin j\xE4lkeen",
    calibrate_nozzle_offset: "Kalibroi suuttimien et\xE4isyytt\xE4",
    bed_level_high_temperature: "Tasaa kuumaa tulostusalustaa",
    check_quick_release: "Tarkistaa pikalukitusta",
    check_door_and_cover: "Tarkistaa ovea ja kantta",
    laser_calibration: "Kalibroi laseria",
    check_plaform: "Tarkistaa alustaa",
    check_birdeye_camera_position: "Tarkistaa yl\xE4kameran asentoa",
    calibrate_birdeye_camera: "Kalibroi yl\xE4kameraa",
    bed_level_phase_1: "Tasaa tulostusalustaa, vaihe 1",
    bed_level_phase_2: "Tasaa tulostusalustaa, vaihe 2",
    heating_chamber: "L\xE4mmitt\xE4\xE4 kammiota",
    heated_bedcooling: "J\xE4\xE4hdytt\xE4\xE4 alustaa",
    print_calibration_lines: "Tulostaa kalibrointiviivoja",
    check_material: "Tarkistaa materiaalia",
    calibrating_live_view_camera: "Kalibroi kameraa",
    waiting_for_heatbed_temperature: "Odottaa alustan l\xE4mpenemist\xE4",
    check_material_position: "Tarkistaa materiaalin paikkaa",
    calibrating_cutter_model_offset: "Kalibroi leikkurin paikkaa",
    measuring_surface: "Mittaa pintaa",
    thermal_preconditioning: "Tasaa l\xE4mp\xF6tiloja",
    homing_blade_holder: "Ajaa ter\xE4npitimen kotiasentoon",
    calibrating_camera_offset: "Kalibroi kameran paikkaa",
    calibrating_blade_holder_position: "Kalibroi ter\xE4npitimen paikkaa",
    hotend_pick_place_test: "Testaa suuttimen vaihtoa",
    waiting_chamber_temperature_equalize: "Odottaa kammion l\xE4mm\xF6n tasaantumista",
    preparing_hotend: "Valmistelee suutinta",
    calibrating_detection_nozzle_clumping: "Kalibroi suuttimen kertymien tunnistusta",
    purifying_chamber_air: "Puhdistaa kammion ilmaa",
    measuring_rotary_attachment: "Mittaa py\xF6rityslaitetta",
    moving_toolhead_above_purge_chute: "Siirt\xE4\xE4 tulostusp\xE4\xE4t\xE4 j\xE4teaukolle",
    cooling_nozzle: "J\xE4\xE4hdytt\xE4\xE4 suutinta",
    moving_toolhead_to_center_of_heatbed: "Siirt\xE4\xE4 tulostusp\xE4\xE4t\xE4 alustan keskelle",
    active_arc_fitting: "Sovittaa kaaria",
    hotend_type_detection: "Tunnistaa suutinta",
    build_plate_alignment_detection: "Tarkistaa alustan asentoa",
    heatbed_surface_foreign_object_detection: "Etsii esineit\xE4 alustan p\xE4\xE4lt\xE4",
    heatbed_underside_foreign_object_detection: "Etsii esineit\xE4 alustan alta",
    pre_extrusion_before_printing: "Pursottaa filamenttia ennen tulostusta",
    preparing_ams: "Valmistelee AMS-yksikk\xF6\xE4"
  },
  editor: {
    title: "Otsikko",
    title_helper: "Tyhj\xE4ksi j\xE4tettyn\xE4 otsikkona n\xE4ytet\xE4\xE4n tulostimen nimi. Jos sis\xE4ll\xF6ksi asetetaan v\xE4lily\xF6nti, otsikko piilotetaan. Koko otsikkorivi piilotetaan, kun silt\xE4 on poistettu my\xF6s kuvake, tila ja valo.",
    icon: "Kuvake",
    icon_helper: "Tyhj\xE4ksi j\xE4tettyn\xE4 kuvaketta ei n\xE4ytet\xE4",
    icon_color: "V\xE4rit\xE4 kuvake tilan mukaan",
    device: "Tulostin",
    shown: "N\xE4ytett\xE4v\xE4t tiedot",
    shown_helper: "Tiedot voi my\xF6s jakaa kahdelle kortille piilottamalla kummastakin eri osat",
    part_state: "Tulostimen tila",
    part_light: "Kammion valo",
    part_picture: "Kuva mallista tai kamerasta",
    part_job: "Ty\xF6 ja sen edistyminen",
    part_controls: "Tauko ja keskeytys",
    part_temperatures: "L\xE4mp\xF6tilat",
    part_speed: "Tulostusnopeus",
    part_filaments: "Filamentit",
    part_external_spool: "Ulkoinen kela",
    part_ams_climate: "AMS-yksik\xF6n l\xE4mp\xF6tila ja kosteus",
    first_picture: "Kuvassa aluksi",
    first_picture_helper: "Automaattinen n\xE4ytt\xE4\xE4 kameran ty\xF6n aikana ja mallin muulloin",
    first_picture_auto: "Automaattinen",
    first_picture_model: "Malli",
    first_picture_camera: "Kamera"
  }
};

// src/localize/localize.ts
var FILES = { "./languages/en.json": en_default, "./languages/fi.json": fi_default };
var LANGUAGES = Object.fromEntries(
  Object.entries(FILES).map(([path, table]) => [path.replace(/^.*\/|\.json$/g, "").toLowerCase(), table])
);
var LANGUAGE_CODES = Object.keys(LANGUAGES).sort();
function translate(language, key) {
  for (const code of languageCodes(language)) {
    const text = read(LANGUAGES[code], key);
    if (text !== void 0) {
      return text;
    }
  }
  return read(LANGUAGES.en, key) ?? key;
}
function languageCodes(language) {
  const tag = (language ?? "en").trim().toLowerCase().replace(/_/g, "-");
  const base = tag.split("-")[0];
  return tag === base ? [base] : [tag, base];
}
function read(table, key) {
  let value = table;
  for (const part of key.split(".")) {
    if (value === null || typeof value !== "object") {
      return void 0;
    }
    value = value[part];
  }
  return typeof value === "string" ? value : void 0;
}
function browserLanguage() {
  return document.documentElement.lang || navigator.language || "en";
}

// src/printer.ts
var PLATFORM = "bambu_lab";
var SLOTS = {
  status: ["sensor.print_status"],
  stage: ["sensor.stage"],
  progress: ["sensor.print_progress"],
  remaining: ["sensor.remaining_time"],
  end: ["sensor.end_time"],
  layer: ["sensor.current_layer"],
  layers: ["sensor.total_layers"],
  job: ["sensor.subtask_name"],
  weight: ["sensor.print_weight"],
  name: ["sensor.printer_name"],
  nozzle: ["sensor.nozzle_temp"],
  nozzle_target: ["sensor.target_nozzle_temp"],
  left_nozzle: ["sensor.left_nozzle_temp"],
  left_nozzle_target: ["sensor.left_target_nozzle_temp"],
  right_nozzle: ["sensor.right_nozzle_temp"],
  right_nozzle_target: ["sensor.right_target_nozzle_temp"],
  bed: ["sensor.bed_temp"],
  bed_target: ["sensor.target_bed_temp"],
  chamber: ["sensor.chamber_temp"],
  chamber_target: ["sensor.target_chamber_temp"],
  profile: ["sensor.speed_profile"],
  online: ["binary_sensor.online"],
  hms: ["binary_sensor.hms_errors"],
  error: ["binary_sensor.print_error"],
  pause: ["button.pause"],
  resume: ["button.resume"],
  stop: ["button.stop"],
  speed: ["select.printing_speed"],
  light: ["light.chamber_light", "light.camera_light"],
  model: ["image.cover_image"],
  // The integration can be set to give the camera as an image instead.
  camera: ["camera.camera", "image.p1p_camera"]
};
var keyOf = (entry) => `${entry.entity_id.split(".")[0]}.${entry.translation_key}`;
var byNumbers = new Intl.Collator("en", { numeric: true }).compare;
var FIRST_HT = 128;
function unitName(device, index) {
  const id = /_AMS_(\w+)$/.exec(device.name ?? "")?.[1] ?? String(index + 1);
  const number = Number(id);
  return number >= FIRST_HT ? `AMS HT ${number - FIRST_HT + 1}` : `AMS ${id}`;
}
var onDevices = /* @__PURE__ */ new WeakMap();
function entriesByDevice(entities) {
  const known = onDevices.get(entities);
  if (known) return known;
  const byDevice = /* @__PURE__ */ new Map();
  for (const entry of Object.values(entities)) {
    if (!entry?.device_id || entry.platform !== PLATFORM) continue;
    const entries = byDevice.get(entry.device_id);
    if (entries) entries.push(entry);
    else byDevice.set(entry.device_id, [entry]);
  }
  onDevices.set(entities, byDevice);
  return byDevice;
}
function printerOf(hass, deviceId) {
  if (!hass.entities) return void 0;
  const byDevice = entriesByDevice(hass.entities);
  const isPrinter = (id2) => byDevice.get(id2)?.some((entry) => keyOf(entry) === "sensor.print_status") ?? false;
  const id = [deviceId, hass.devices?.[deviceId ?? ""]?.via_device_id].find((one) => one && isPrinter(one));
  const device = id ? hass.devices?.[id] : void 0;
  if (!device) return void 0;
  const own = new Map(byDevice.get(device.id).map((entry) => [keyOf(entry), entry.entity_id]));
  const slots = {};
  for (const [slot, keys] of Object.entries(SLOTS)) {
    const key = keys.find((one) => own.has(one));
    if (key) slots[slot] = own.get(key);
  }
  const parts = Object.values(hass.devices ?? {}).filter((one) => one?.via_device_id === device.id).sort((a3, b3) => byNumbers(a3.name ?? "", b3.name ?? "")).map((one) => ({ device: one, entries: byDevice.get(one.id) ?? [] }));
  const all = (entries, key) => entries.filter((entry) => keyOf(entry) === key).map((entry) => entry.entity_id);
  const slotOf = (entity, index) => Number(hass.states[entity]?.attributes.slot ?? index + 1);
  const units = parts.filter(({ entries }) => all(entries, "sensor.tray").length > 0).map(({ device: unit, entries }, index) => {
    const name = unitName(unit, index);
    const trays = all(entries, "sensor.tray").sort(byNumbers);
    const single = name.startsWith("AMS HT");
    return {
      name,
      trays: trays.map((entity, at) => ({ entity, slot: slotOf(entity, at) })).sort((a3, b3) => a3.slot - b3.slot).map(({ entity, slot }) => single ? { entity, weight: name } : { entity, slot, weight: `${name} Tray ${slot}` }),
      temperature: all(entries, "sensor.ams_temp")[0],
      humidity: all(entries, "sensor.humidity")[0]
    };
  });
  const isMain = ({ name }) => /_ExternalSpool2$/.test(name ?? "");
  const two = parts.some(({ device: one }) => isMain(one));
  const spools = parts.flatMap(
    ({ device: one, entries }) => all(entries, "sensor.external_spool").map((entity) => ({
      entity,
      weight: two && !isMain(one) ? "External Spool 2" : "External Spool"
    }))
  );
  return { device, slots, units, spools };
}
function picturesOf({ slots }) {
  return ["model", "camera"].filter((picture) => slots[picture]);
}
function heatersOf({ slots }) {
  const nozzles = slots.left_nozzle && slots.right_nozzle ? ["left_nozzle", "right_nozzle"] : ["nozzle"];
  return [...nozzles, "bed", "chamber"].filter((heater) => slots[heater]);
}
function filamentGroups({ units, spools }, external) {
  const outside = external ? spools : [];
  const groups = units.length > 1 ? [...units.map((unit) => ({ unit, trays: unit.trays, external: false })), { trays: outside, external: true }] : [{ unit: units[0], trays: [...units[0]?.trays ?? [], ...outside], external: false }];
  return groups.filter(({ trays }) => trays.length > 0);
}
function hasPart(printer, part) {
  const { slots, units, spools } = printer;
  switch (part) {
    case "light":
      return !!slots.light;
    case "picture":
      return !!(slots.model || slots.camera);
    case "controls":
      return !!(slots.pause || slots.resume || slots.stop);
    case "temperatures":
      return heatersOf(printer).length > 0;
    case "speed":
      return !!slots.speed;
    case "filaments":
      return units.length + spools.length > 0;
    case "external_spool":
      return spools.length > 0;
    case "ams_climate":
      return units.some((unit) => unit.temperature || unit.humidity);
    default:
      return true;
  }
}

// src/types.ts
var PARTS = [
  "state",
  "light",
  "picture",
  "job",
  "controls",
  "temperatures",
  "speed",
  "filaments",
  "external_spool",
  "ams_climate"
];
var FIRST_PICTURES = ["auto", "model", "camera"];
var DEFAULT_ICON = "mdi:printer-3d-nozzle";

// src/editor.ts
var OF_FILAMENTS = ["external_spool", "ams_climate"];
function partsOffered(printer, hide) {
  return PARTS.filter((part) => (!printer || hasPart(printer, part)) && !(OF_FILAMENTS.includes(part) && hide?.includes("filaments")));
}
function tidyConfig(value) {
  const config = { ...value };
  if (config.icon === DEFAULT_ICON) delete config.icon;
  else config.icon ?? (config.icon = "");
  if (config.icon_color !== false) delete config.icon_color;
  if (config.first_picture === FIRST_PICTURES[0]) delete config.first_picture;
  if (!config.hide?.length) delete config.hide;
  if (!config.device) delete config.device;
  if (config.title === void 0 || config.title === null) delete config.title;
  return config;
}
var BambuPrinterCardEditor = class extends i4 {
  constructor() {
    super(...arguments);
    this.config = { type: "custom:bambu-printer-card" };
    this.typing = new Typing(this, () => this.send());
    this.text = (key) => translate(this.hass?.locale?.language ?? this.hass?.language ?? browserLanguage(), key);
  }
  setConfig(config) {
    this.config = { ...config };
  }
  render() {
    if (!this.hass) return A;
    const { config } = this;
    const printer = printerOf(this.hass, config.device);
    const offered = partsOffered(printer, config.hide);
    const choosesPicture = !printer || picturesOf(printer).length > 1;
    const shown = shownOf(offered, config.hide);
    const icon = config.icon ?? DEFAULT_ICON;
    const schema = [
      { name: "title", selector: { text: {} } },
      { name: "icon", selector: { icon: {} } },
      ...icon ? [{ name: "icon_color", selector: { boolean: {} } }] : [],
      {
        name: "device",
        required: true,
        // Every printer has its cover image, and its AMS units and spools have no image. The buttons are missing from
        // a printer that takes only signed commands.
        selector: { device: { filter: { integration: "bambu_lab" }, entity: { domain: "image" } } }
      },
      shownField(offered, (part) => this.text(`editor.part_${part}`)),
      ...shown.includes("picture") && choosesPicture ? [dropdown("first_picture", FIRST_PICTURES, this.text)] : []
    ];
    return b2`<ha-form
            .hass=${this.hass}
            .data=${{
      ...config,
      icon,
      icon_color: config.icon_color ?? true,
      first_picture: config.first_picture ?? FIRST_PICTURES[0],
      shown
    }}
            .schema=${schema}
            .computeLabel=${(entry) => this.text(`editor.${entry.name}`)}
            .computeHelper=${(entry) => helperOf(this.text, entry.name)}
            @value-changed=${(event) => {
      event.stopPropagation();
      this.changed(event.detail.value, offered);
    }}
        ></ha-form>`;
  }
  changed(value, offered) {
    const { shown, ...rest } = value;
    const next = tidyConfig({ ...rest, hide: hiddenOf(PARTS, offered, shown ?? offered, this.config.hide) });
    const typed = typedOnly(next, this.config, ["title"]);
    this.config = next;
    this.typing.changed(typed);
  }
  send() {
    this.dispatchEvent(new CustomEvent("config-changed", { bubbles: true, composed: true, detail: { config: this.config } }));
  }
};
__decorateClass([
  n4({ attribute: false })
], BambuPrinterCardEditor.prototype, "hass", 2);
__decorateClass([
  r5()
], BambuPrinterCardEditor.prototype, "config", 2);
BambuPrinterCardEditor = __decorateClass([
  t3("bambu-printer-card-editor")
], BambuPrinterCardEditor);

// src/format.ts
var DAY_MS = 864e5;
function languageOf(hass) {
  return hass.locale?.language ?? hass.language;
}
function timeZoneOf(hass) {
  return hass.locale?.time_zone === "server" ? hass.config?.time_zone : void 0;
}
function percent(hass, value) {
  return new Intl.NumberFormat(languageOf(hass), { style: "percent", maximumFractionDigits: 0 }).format(value / 100);
}
function whole(hass, value, fine = false) {
  return new Intl.NumberFormat(languageOf(hass), { maximumFractionDigits: fine && value < 10 ? 1 : 0 }).format(value);
}
function clock(hass, time) {
  const format = hass.locale?.time_format;
  const cycle = format === "12" ? { hour12: true } : format === "24" ? { hourCycle: "h23" } : {};
  return new Intl.DateTimeFormat(format === "system" ? void 0 : languageOf(hass), {
    hour: "numeric",
    minute: "2-digit",
    timeZone: timeZoneOf(hass),
    ...cycle
  }).format(time);
}
function dayNumber(hass, time) {
  const day = new Intl.DateTimeFormat("en-CA", { timeZone: timeZoneOf(hass), dateStyle: "short" }).format(time);
  return Math.round(Date.parse(`${day}T00:00:00Z`) / DAY_MS);
}
function moment(hass, time, now) {
  const days = dayNumber(hass, time) - dayNumber(hass, now);
  if (days === 0) return clock(hass, time);
  const language = languageOf(hass);
  const timeZone = timeZoneOf(hass);
  const day = Math.abs(days) === 1 ? new Intl.RelativeTimeFormat(language, { numeric: "auto" }).format(days, "day") : new Intl.DateTimeFormat(
    language,
    Math.abs(days) < 7 ? { weekday: "short", timeZone } : { day: "numeric", month: "numeric", timeZone }
  ).format(time);
  return `${day} ${clock(hass, time)}`;
}

// src/job.ts
var PHASES = {
  init: "idle",
  idle: "idle",
  slicing: "prepare",
  prepare: "prepare",
  running: "running",
  pause: "pause",
  finish: "finish",
  failed: "failed"
};
function stateOf(hass, printer, slot) {
  return hass.states[printer.slots[slot] ?? ""];
}
var usable = (entity) => !!entity && entity.state !== "unavailable" && entity.state !== "unknown";
function numberOf(value) {
  if (value === null || value === void 0 || value === "") return void 0;
  const number = Number(value);
  return Number.isFinite(number) ? number : void 0;
}
function phaseOf(hass, printer) {
  if (stateOf(hass, printer, "online")?.state === "off") return "offline";
  return PHASES[stateOf(hass, printer, "status")?.state ?? ""] ?? "offline";
}
var busy = (phase) => phase === "prepare" || phase === "running" || phase === "pause";
function stageOf(hass, printer) {
  const stage = stateOf(hass, printer, "stage");
  return usable(stage) && !["printing", "idle", "offline"].includes(stage.state) ? stage.state : void 0;
}
var TONES = { fatal: "error", serious: "error", info: "info" };
function problemsOf(hass, printer) {
  const phase = phaseOf(hass, printer);
  if (phase === "offline") return [];
  const problems = [];
  const error = stateOf(hass, printer, "error");
  if (error?.state === "on" && busy(phase) && error.attributes.error) {
    problems.push({ text: String(error.attributes.error), tone: "error" });
  }
  const hms = stateOf(hass, printer, "hms");
  if (hms?.state === "on") {
    for (let index = 1; hms.attributes[`${index}-Error`]; index++) {
      const wiki = String(hms.attributes[`${index}-Wiki`] ?? "");
      problems.push({
        text: String(hms.attributes[`${index}-Error`]),
        tone: TONES[String(hms.attributes[`${index}-Severity`])] ?? "warning",
        ...wiki.startsWith("https://") ? { wiki } : {}
      });
    }
  }
  const order = ["error", "warning", "info"];
  return problems.sort((a3, b3) => order.indexOf(a3.tone) - order.indexOf(b3.tone));
}
var MINUTES = { s: 1 / 60, min: 1, h: 60, d: 1440 };
function minutesLeft(hass, printer) {
  const left = stateOf(hass, printer, "remaining");
  const value = numberOf(left?.state);
  return value === void 0 ? void 0 : Math.round(value * (MINUTES[String(left.attributes.unit_of_measurement)] ?? 1));
}
function endOf(hass, printer) {
  const time = Date.parse(stateOf(hass, printer, "end")?.state ?? "");
  return Number.isNaN(time) ? void 0 : new Date(time);
}
function jobName(hass, printer) {
  const job = stateOf(hass, printer, "job");
  return usable(job) ? job.state.replace(/(\.(gcode|3mf|stl|step|stp|obj))+$/i, "") : "";
}
function gramsOf(hass, printer, tray) {
  const phase = phaseOf(hass, printer);
  return busy(phase) || phase === "finish" ? numberOf(stateOf(hass, printer, "weight")?.attributes[tray.weight]) : void 0;
}
var COLOR = /^#([0-9a-f]{6}|[0-9a-f]{8})$/i;
function filamentOf(entity) {
  if (!usable(entity)) return void 0;
  const { color, cols, type, name, empty, unknown, active, remain, remain_enabled } = entity.attributes;
  const colors = (Array.isArray(cols) && cols.length > 1 ? cols : [color]).map(String).filter((one) => COLOR.test(one));
  const left = numberOf(remain);
  return {
    colors,
    type: unknown || !type || type === "unknown" ? "" : String(type),
    name: unknown ? "" : String(name ?? ""),
    empty: empty === true,
    active: active === true,
    ...remain_enabled && left !== void 0 && left >= 0 ? { left } : {}
  };
}

// src/look.ts
var lookHeader = /* @__PURE__ */ (() => i`
    .look-header {
        flex: none;
        display: flex;
        align-items: center;
        gap: 8px;
        height: 32px;
        min-width: 0;
    }

    .look-title {
        flex: 1 1 auto;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        font-size: 20px;
        line-height: 24px;
        font-weight: 400;
        color: var(--primary-text-color);
    }

    /* Flex boxes without a line height: an inline icon's line box sits it below the disc's centre. */
    .look-disc {
        flex: none;
        display: flex;
        align-items: center;
        justify-content: center;
        line-height: 0;
        width: 32px;
        height: 32px;
        border-radius: 50%;
        background: color-mix(in srgb, var(--look-state, var(--secondary-text-color)) 16%, transparent);
        color: var(--look-state, var(--state-icon-color, var(--secondary-text-color)));
        --mdc-icon-size: 20px;
    }

    .look-disc ha-icon {
        display: flex;
    }

    /* The title's 24 px line ends 4 px above the row's end, so this line starts 2 px under it. */
    .look-sub {
        flex: none;
        min-width: 0;
        margin-top: -2px;
        font-size: 12px;
        line-height: 16px;
        color: var(--secondary-text-color);
    }

    /* Indented to the title: the disc and the gap. */
    .look-header:has(.look-disc) + .look-sub {
        padding-inline-start: 40px;
    }
`)();
var lookScroll = /* @__PURE__ */ (() => i`
    .look-scroll {
        overflow-y: auto;
        scrollbar-gutter: stable;
        scrollbar-color: auto;
        --look-before-bar: max(4px, (var(--look-pad, 16px) - var(--look-bar, 0px)) / 2);
        margin-inline-end: calc(-1 * (var(--look-before-bar) + var(--look-bar, 0px)));
        padding-inline-end: var(--look-before-bar);
    }

    .look-scroll::-webkit-scrollbar {
        width: 4px;
    }

    .look-scroll::-webkit-scrollbar-thumb {
        border-radius: 999px;
        background: color-mix(in srgb, var(--secondary-text-color) 45%, transparent);
    }

    .look-scroll::-webkit-scrollbar-thumb:hover {
        background: var(--secondary-text-color);
    }

    /* While a fold slides, set by the card on an ancestor, the thumb would change size on every frame. */
    .look-sliding .look-scroll::-webkit-scrollbar-thumb {
        background: transparent;
    }

    @supports not selector(::-webkit-scrollbar) {
        .look-scroll {
            scrollbar-width: thin;
            scrollbar-color: color-mix(in srgb, var(--secondary-text-color) 45%, transparent) transparent;
        }
    }
`)();
function markBar(host, scroller) {
  host.style.setProperty("--look-bar", `${scroller ? scroller.offsetWidth - scroller.clientWidth : 0}px`);
}
var lookSegments = /* @__PURE__ */ (() => i`
    .look-segments {
        flex: none;
        display: flex;
        box-sizing: border-box;
        height: 28px;
        border: 1px solid var(--divider-color);
        border-radius: 14px;
        overflow: hidden;
    }

    .look-segment {
        flex: 1 1 0;
        min-width: 0;
        position: relative;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 4px;
        padding: 0 4px;
        border: 0;
        background: none;
        font: inherit;
        font-size: 12px;
        line-height: 16px;
        white-space: nowrap;
        color: var(--secondary-text-color);
        cursor: pointer;
        --mdc-icon-size: 16px;
    }

    .look-segment ha-icon {
        flex: none;
        display: flex;
    }

    .look-segment-count {
        flex: none;
        font-weight: 600;
        color: var(--primary-text-color);
    }

    .look-segment.on,
    .look-segment.on .look-segment-count {
        color: var(--primary-color);
    }

    .look-segment.on {
        font-weight: 500;
        background: color-mix(in srgb, var(--primary-color) 14%, transparent);
    }

    .look-segment .look-segment-count.look-warns {
        color: var(--warning-color, #ffa600);
    }

    .look-segments.look-names ha-icon {
        display: none;
    }

    /* Out of the way but laid out, so it can still be measured. */
    .look-segments.look-icons .look-segment-name {
        position: absolute;
        visibility: hidden;
    }

    .look-segment:focus-visible {
        outline: 2px solid var(--primary-color);
        outline-offset: -2px;
        border-radius: 14px;
    }

    @media (hover: hover) {
        .look-segment:not(.on):hover {
            color: var(--primary-text-color);
        }
    }
`)();
function segments(choices, chosen, pick) {
  return b2`<div class="look-segments" role="group">
        ${choices.map(
    ({ value, name, icon, count, warns }) => b2`<button
                    type="button"
                    class="look-segment ${value === chosen ? "on" : ""}"
                    aria-pressed=${value === chosen ? "true" : "false"}
                    aria-label=${count === void 0 ? name : `${name} ${count}`}
                    @click=${() => pick(value)}
                >
                    <ha-icon icon=${icon}></ha-icon>
                    <span class="look-segment-name">${name}</span>
                    ${count === void 0 ? A : b2`<b class="look-segment-count ${warns ? "look-warns" : ""}">${count}</b>`}
                </button>`
  )}
    </div>`;
}
var SEGMENT = { gap: 4, icon: 20, padding: 12, bold: 1.04 };
function fitSegments(root) {
  for (const control of root.querySelectorAll(".look-segments")) {
    const all = [...control.querySelectorAll(".look-segment")];
    if (!all.length || !control.clientWidth) continue;
    const name = (segment) => segment.querySelector(".look-segment-name");
    const widest = Math.max(
      ...all.map((segment) => {
        const count = segment.querySelector(".look-segment-count");
        return name(segment).scrollWidth * SEGMENT.bold + (count ? count.offsetWidth + SEGMENT.gap : 0);
      })
    );
    const room = control.clientWidth / all.length - SEGMENT.padding;
    const icons = widest > room;
    control.classList.toggle("look-icons", icons);
    control.classList.toggle("look-names", !icons && widest + SEGMENT.icon > room);
    for (const segment of all) segment.title = icons ? name(segment).textContent : "";
  }
}
var PROBLEM_ICONS = {
  /** Nothing has been chosen in the card's settings yet. */
  setup: "mdi:cog-outline",
  /** What is chosen doesn't exist, or the card can't draw it. */
  missing: "mdi:help-circle-outline",
  /** It exists, but has no data right now. */
  unavailable: "mdi:cloud-off-outline"
};
var IDS_GAP_PX = 6;
var IDS_EDGE_PX = 8;
var lookMessage = /* @__PURE__ */ (() => i`
    .look-message {
        flex: none;
        display: flex;
        align-items: center;
        gap: 8px;
        min-width: 0;
        font-size: 13px;
        line-height: 18px;
        color: var(--secondary-text-color);
        --mdc-icon-size: 20px;
    }

    .look-message > ha-icon {
        flex: none;
        display: flex;
    }

    .look-message-text {
        min-width: 0;
        overflow-wrap: anywhere;
    }

    .look-header + .look-message:not(.look-middle) {
        margin-top: 8px;
    }

    .look-message.look-middle {
        flex: 1 1 auto;
        box-sizing: border-box;
        justify-content: center;
        text-align: center;
    }

    .look-message.look-middle:not(.look-beside) {
        flex-direction: column;
        gap: 6px;
        --mdc-icon-size: 24px;
    }

    .look-plot > .look-message.look-middle {
        position: absolute;
        inset: 0;
        padding: 0 12px;
    }

    /* Beside its icon the text has one line, and the button after it stays whole. */
    .look-message.look-beside .look-message-text {
        display: flex;
        align-items: center;
        gap: 4px;
    }

    .look-message.look-beside .look-message-words {
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }

    /* A 24 px target that leaves the line 18 px high. */
    .look-ids-button {
        flex: none;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        box-sizing: border-box;
        width: 24px;
        height: 24px;
        margin: -3px 0;
        padding: 0;
        border: 0;
        border-radius: 50%;
        vertical-align: middle;
        line-height: 0;
        background: none;
        color: inherit;
        cursor: pointer;
        --mdc-icon-size: 16px;
    }

    .look-ids-button ha-icon {
        display: flex;
    }

    .look-ids-button.look-pinned {
        background: color-mix(in srgb, var(--secondary-text-color) 16%, transparent);
    }

    .look-ids-button:focus-visible {
        outline: 2px solid var(--primary-color);
    }

    @media (hover: hover) {
        .look-ids-button:hover {
            background: color-mix(in srgb, var(--secondary-text-color) 16%, transparent);
        }
    }

    /* The tooltip's box, in the top layer, where no card clips it. */
    .look-ids {
        position: fixed;
        inset: auto;
        margin: 0;
        box-sizing: border-box;
        max-width: calc(100vw - 16px);
        padding: 6px 8px;
        border-radius: 8px;
        border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.25));
        background: var(--card-background-color, #fff);
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
        color: var(--primary-text-color);
        font-size: 11px;
        line-height: 15px;
        text-align: start;
        overflow-wrap: anywhere;
        user-select: text;
    }
`)();
var shownIds;
function hideIds() {
  shownIds?.togglePopover(false);
}
function showIds(button) {
  const popup = button.nextElementSibling;
  popup.togglePopover(true);
  const at = button.getBoundingClientRect();
  const { offsetWidth: width, offsetHeight: height } = popup;
  const left = Math.min(at.left + at.width / 2 - width / 2, window.innerWidth - width - IDS_EDGE_PX);
  const above = at.top - IDS_GAP_PX - height;
  popup.style.left = `${Math.max(left, IDS_EDGE_PX)}px`;
  popup.style.top = `${above >= IDS_EDGE_PX ? above : at.bottom + IDS_GAP_PX}px`;
  shownIds = popup;
  window.addEventListener("scroll", hideIds, true);
}
function enterIds(event) {
  const button = event.currentTarget;
  button.popoverTargetElement = button.nextElementSibling;
  if (event.pointerType === "mouse" && !button.classList.contains("look-pinned")) showIds(button);
}
function leaveIds(event) {
  const button = event.currentTarget;
  if (event.pointerType === "mouse" && !button.classList.contains("look-pinned")) {
    button.nextElementSibling.togglePopover(false);
  }
}
function pinIds(event) {
  event.preventDefault();
  event.stopPropagation();
  const button = event.currentTarget;
  if (button.classList.toggle("look-pinned")) showIds(button);
  else button.nextElementSibling.togglePopover(false);
}
function closingIds(event) {
  if (event.newState !== "closed") return;
  const popup = event.currentTarget;
  popup.previousElementSibling?.classList.remove("look-pinned");
  if (shownIds === popup) {
    shownIds = void 0;
    window.removeEventListener("scroll", hideIds, true);
  }
}
function idsInfo(ids) {
  return b2`<button
            class="look-ids-button"
            type="button"
            aria-label=${ids.join(", ")}
            @pointerenter=${enterIds}
            @pointerleave=${leaveIds}
            @click=${pinIds}
        >
            <ha-icon icon="mdi:information-outline"></ha-icon>
        </button>
        <div class="look-ids" popover="auto" @beforetoggle=${closingIds} @click=${(event) => event.stopPropagation()}>
            ${ids.map((id) => b2`<div>${id}</div>`)}
        </div>`;
}
function message(classes, icon, text, ids) {
  return b2`<div class="look-message ${classes}">
        <ha-icon icon=${icon}></ha-icon>
        <div class="look-message-text">
            <span class="look-message-words" title=${classes.includes("look-beside") ? text : A}>${text}</span>
            ${ids.length ? idsInfo(ids) : A}
        </div>
    </div>`;
}
function problem(kind, text, { ids = [], beside = false } = {}) {
  return message(beside ? "look-middle look-beside" : "look-middle", PROBLEM_ICONS[kind], text, ids);
}
var DIALOG_MIN_PX = 320;
var DIALOG_EDGE_PX = 8;
var lookDialog = /* @__PURE__ */ (() => i`
    .look-dialog {
        position: fixed;
        inset: auto;
        margin: 0;
        box-sizing: border-box;
        flex-direction: column;
        /* The browser's own limit leaves a dialog narrower than its card in a narrow window. */
        max-width: none;
        max-height: min(70vh, 480px);
        border: 1px solid var(--ha-card-border-color, var(--divider-color, #e0e0e0));
        border-radius: var(--ha-card-border-radius, 12px);
        background:
            linear-gradient(
                var(--ha-card-background, var(--card-background-color, #fff)),
                var(--ha-card-background, var(--card-background-color, #fff))
            ),
            var(--primary-background-color, #fff);
        color: var(--primary-text-color);
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
        animation: look-dialog-in var(--ha-animation-duration-normal, 250ms) ease;
    }

    .look-dialog[open] {
        display: flex;
    }

    .look-dialog::backdrop {
        background: rgba(0, 0, 0, 0.2);
    }

    /* A dialog over a whole card dims that card alone. The backdrop stays, clear, as it takes the clicks beside it. */
    .look-dims {
        position: relative;
    }

    .look-dims dialog::backdrop {
        background: none;
    }

    .look-dims:has(dialog:modal)::after {
        content: "";
        position: absolute;
        inset: 0;
        z-index: 10;
        border-radius: inherit;
        background: rgba(0, 0, 0, 0.6);
        animation: look-dim-in var(--ha-animation-duration-normal, 250ms) ease;
    }

    @keyframes look-dim-in {
        from {
            opacity: 0;
        }
    }

    @keyframes look-dialog-in {
        from {
            opacity: 0;
            transform: scale(0.97);
        }
    }

    @media (prefers-reduced-motion: reduce) {
        .look-dialog,
        .look-dims:has(dialog:modal)::after {
            animation: none;
        }
    }
`)();
function placeDialog(dialog, line) {
  const box = line.getBoundingClientRect();
  const width = Math.min(Math.max(box.width, DIALOG_MIN_PX), window.innerWidth - 2 * DIALOG_EDGE_PX);
  dialog.style.width = `${width}px`;
  dialog.style.left = `${Math.min(Math.max(box.left, DIALOG_EDGE_PX), window.innerWidth - width - DIALOG_EDGE_PX)}px`;
  const height = dialog.offsetHeight;
  const top = box.top + height <= window.innerHeight - DIALOG_EDGE_PX ? box.top : box.bottom - height;
  dialog.style.top = `${Math.max(top, DIALOG_EDGE_PX)}px`;
}
var pressedBeside = /* @__PURE__ */ new WeakSet();
function closeBeside(event) {
  const dialog = event.currentTarget;
  const { clientX: x2, clientY: y3 } = event;
  const box = dialog.getBoundingClientRect();
  const beside = event.target === dialog && (x2 < box.left || x2 > box.right || y3 < box.top || y3 > box.bottom);
  if (event.type === "pointerdown") {
    pressedBeside[beside ? "add" : "delete"](dialog);
  } else if (beside && pressedBeside.has(dialog)) {
    dialog.close();
  }
}

// src/size.ts
var ROW_PX = 56;
var ROW_GAP_PX = 8;
var FRAME_PX = 2 * (1 + 16);
var HEADER_PX = 32;
var JOB_PX = 104;
var PICTURE_PX = 200;
var PROGRESS_PX = 4;
var CONTROLS_PX = 32;
var SPEED_PX = 42;
var TILE = { height: 62, gap: 8, inLine: 3 };
var GROUP = { frame: 35, row: 32 };
var GAP_PX = { least: 10, most: 22 };
function heightOf(rows) {
  return rows * (ROW_PX + ROW_GAP_PX) - ROW_GAP_PX;
}
function tilesInLine(count) {
  return count > TILE.inLine ? 2 : count;
}
function heights(parts) {
  const lines = parts.temperatures ? Math.ceil(parts.temperatures / tilesInLine(parts.temperatures)) : 0;
  return [
    parts.header ? HEADER_PX : 0,
    // The picture is beside the job, or alone as wide as the card.
    parts.job ? JOB_PX : parts.picture ? PICTURE_PX : 0,
    parts.job ? PROGRESS_PX : 0,
    parts.controls ? CONTROLS_PX : 0,
    lines ? lines * TILE.height + (lines - 1) * TILE.gap : 0,
    parts.speed ? SPEED_PX : 0,
    ...parts.groups.map((rows) => GROUP.frame + rows * GROUP.row)
  ].filter((height) => height > 0);
}
function sizeOf(parts) {
  const all = heights(parts);
  const gaps = Math.max(all.length - 1, 0);
  const content = FRAME_PX + all.reduce((sum, height) => sum + height, 0);
  const rows = Math.max(2, Math.ceil((content + gaps * GAP_PX.least + ROW_GAP_PX) / (ROW_PX + ROW_GAP_PX)));
  const gap = gaps ? Math.min(GAP_PX.most, (heightOf(rows) - content) / gaps) : 0;
  return { rows, gap };
}

// src/styles.ts
var styles = [
  lookHeader,
  lookMessage,
  lookScroll,
  lookSegments,
  lookDialog,
  i`
        :host {
            display: block;
            height: 100%;
            --tint: color-mix(in srgb, var(--secondary-text-color) 6%, transparent);
            --lit: color-mix(in srgb, var(--secondary-text-color) 12%, transparent);
            --error: var(--error-color, #db4437);
            --warning: var(--warning-color, #ffa600);
            --info: var(--info-color, #039be5);
        }

        ha-card {
            box-sizing: border-box;
            display: flex;
            flex-direction: column;
            padding: 16px;
            transition: none;
            --look-pad: 16px;
        }

        :host(.narrow) ha-card {
            padding-inline: 12px;
            --look-pad: 12px;
        }

        button {
            font: inherit;
            color: inherit;
            border: 0;
            background: none;
            padding: 0;
            cursor: pointer;
        }

        button:disabled {
            cursor: default;
        }

        ha-icon {
            flex: none;
            display: flex;
            line-height: 0;
        }

        :is(button, a):focus-visible {
            outline: 2px solid var(--primary-color);
            outline-offset: 1px;
        }

        .cut {
            min-width: 0;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
        }

        .small {
            font-size: 12px;
            line-height: 16px;
            color: var(--secondary-text-color);
        }

        /* What whole rows leave over is in the gaps, which size.ts gives, and the rest above and below the parts. */
        .body {
            flex: 1 1 0;
            min-height: 0;
            display: flex;
            flex-direction: column;
            justify-content: center;
            gap: var(--gap);
        }

        .look-header + .body {
            padding-top: var(--gap);
        }

        .body > * {
            flex: none;
        }

        /* The header */

        .name {
            flex: 1 1 auto;
            min-width: 0;
            display: flex;
            align-items: center;
            gap: 8px;
        }

        .pill {
            flex: none;
            max-width: 50%;
            box-sizing: border-box;
            padding: 0 8px;
            border-radius: 999px;
            font-size: 12px;
            line-height: 18px;
            color: var(--tone);
            background: color-mix(in srgb, var(--tone) 15%, transparent);
        }

        .round {
            flex: none;
            width: 32px;
            height: 32px;
            display: grid;
            place-items: center;
            border-radius: 50%;
            color: var(--secondary-text-color);
            --mdc-icon-size: 20px;
        }

        .round.on {
            color: var(--state-light-active-color, #ffc107);
        }

        .round:disabled {
            opacity: 0.4;
        }

        /* The job and its picture */

        .job {
            height: 104px;
            display: flex;
            align-items: center;
            gap: 14px;
        }

        .job .text {
            flex: 1 1 0;
            min-width: 0;
        }

        .job .title {
            font-size: 14px;
            line-height: 20px;
        }

        .job .percent {
            font-size: 40px;
            line-height: 44px;
            letter-spacing: -0.02em;
        }

        :host(.narrow) .job .percent {
            font-size: 32px;
        }

        .job .word.percent {
            font-size: 24px;
            letter-spacing: 0;
        }

        :host(.narrow) .job .word.percent {
            font-size: 22px;
        }

        .job .small {
            height: 16px;
        }

        .notice {
            width: 100%;
            height: 32px;
            display: flex;
            align-items: flex-start;
            gap: 6px;
            text-align: start;
            font-size: 12px;
            line-height: 16px;
            --mdc-icon-size: 16px;
        }

        .notice ha-icon {
            color: var(--tone);
        }

        .notice span {
            display: -webkit-box;
            -webkit-box-orient: vertical;
            -webkit-line-clamp: 2;
            overflow: hidden;
            overflow-wrap: anywhere;
        }

        .picture {
            position: relative;
            flex: none;
            width: 104px;
            height: 104px;
        }

        .picture.wide {
            width: 100%;
            height: 200px;
        }

        .view {
            width: 100%;
            height: 100%;
            display: grid;
            place-items: center;
            border-radius: 12px;
            overflow: hidden;
            background: var(--lit);
            color: var(--secondary-text-color);
            --mdc-icon-size: 32px;
        }

        .view img {
            display: block;
            width: 100%;
            height: 100%;
            min-height: 0;
            object-fit: contain;
        }

        .picture .view img.camera {
            object-fit: cover;
        }

        .picture .view:has(+ .pick) :is(img.model, ha-icon) {
            box-sizing: border-box;
            padding: 6px 6px 30px;
        }

        .view img.failed,
        .view img:not(.failed) + ha-icon {
            display: none;
        }

        .picture .view {
            position: relative;
        }

        /* The hover's ring lies over the picture, which covers the ground. */
        .picture .view::after {
            content: "";
            position: absolute;
            inset: 0;
            border-radius: 12px;
        }

        .picture .view:focus-visible {
            outline-offset: -2px;
        }

        .pick {
            position: absolute;
            bottom: 5px;
            left: 50%;
            transform: translateX(-50%);
            display: flex;
            box-sizing: border-box;
            height: 26px;
            border: 1px solid var(--divider-color);
            border-radius: 999px;
            background: color-mix(in srgb, var(--primary-background-color, #fff) 85%, transparent);
            --mdc-icon-size: 16px;
        }

        .pick button {
            width: 34px;
            display: grid;
            place-items: center;
            border-radius: 999px;
            color: var(--secondary-text-color);
        }

        .pick .on {
            color: var(--primary-color);
            background: color-mix(in srgb, var(--primary-color) 14%, transparent);
        }

        .progress {
            height: 4px;
            border-radius: 2px;
            overflow: hidden;
            background: color-mix(in srgb, var(--secondary-text-color) 14%, transparent);
        }

        .progress div {
            height: 100%;
            border-radius: 2px;
            background-color: var(--tone);
            transition:
                width 0.6s ease-out,
                background-color 0.6s ease-out;
        }

        /* The controls */

        .controls {
            height: 32px;
            display: flex;
            align-items: center;
            gap: 8px;
        }

        .controls .cut {
            flex: 1 1 0;
        }

        .action {
            position: relative;
            flex: none;
            height: 32px;
            display: flex;
            align-items: center;
            gap: 6px;
            padding: 0 14px 0 10px;
            border-radius: 999px;
            font-size: 13px;
            white-space: nowrap;
            background: var(--lit);
            --mdc-icon-size: 18px;
        }

        /* A press just outside a button counts too, to the middle of the gap. */
        .action::after {
            content: "";
            position: absolute;
            inset: -4px;
        }

        .action.plain {
            padding-inline: 14px;
        }

        .action.main {
            font-weight: 500;
            color: var(--text-primary-color, #fff);
            background: var(--primary-color);
        }

        .action.stop {
            background: color-mix(in srgb, var(--error) 15%, transparent);
        }

        .action:disabled,
        .tray button:disabled {
            opacity: 0.45;
        }

        /* The temperatures */

        .tiles {
            display: grid;
            gap: 8px;
        }

        .tile {
            box-sizing: border-box;
            height: 62px;
            min-width: 0;
            padding: 8px 10px;
            border-radius: 12px;
            text-align: start;
            background: var(--tint);
        }

        .tile .small {
            display: flex;
            justify-content: space-between;
            gap: 6px;
        }

        .target {
            flex: none;
            display: flex;
            align-items: center;
            gap: 3px;
        }

        /* An arrow of 0.8em: the icon's drawing is two thirds of its box, whose empty sides are clipped. */
        .arrow {
            display: flex;
            justify-content: center;
            width: 10px;
            height: 14px;
            overflow: hidden;
            --mdc-icon-size: 14px;
        }

        .tile .value {
            font-size: 24px;
            line-height: 30px;
        }

        :host(.narrow) .tiles.many .tile {
            padding-inline: 8px;
        }

        :host(.narrow) .tiles.many .small {
            gap: 3px;
            font-size: 11px;
        }

        :host(.narrow) .tiles.many .target {
            gap: 1px;
        }

        :host(.narrow) .tiles.many .value {
            font-size: 20px;
        }

        /* The speed */

        .tray {
            box-sizing: border-box;
            height: 42px;
            display: grid;
            grid-auto-flow: column;
            grid-auto-columns: minmax(0, 1fr);
            gap: 3px;
            padding: 3px;
            border-radius: 10px;
            background: var(--tint);
        }

        .tray button {
            min-width: 0;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 5px;
            padding: 0 4px;
            border-radius: 8px;
            font-size: 12px;
            color: var(--secondary-text-color);
            --mdc-icon-size: 18px;
        }

        :host(.narrow) .tray ha-icon {
            display: none;
        }

        .tray .on {
            font-weight: 500;
            color: var(--primary-color);
            background: color-mix(in srgb, var(--primary-color) 14%, transparent);
        }

        /* The filaments */

        .group {
            padding: 8px 8px 2px;
            border-radius: 10px;
            background: var(--tint);
        }

        .group-head {
            display: flex;
            align-items: baseline;
            justify-content: space-between;
            gap: 12px;
            height: 20px;
            margin-bottom: 5px;
            font-size: 14px;
            line-height: 20px;
        }

        .group-head b {
            flex: none;
            font-weight: 600;
        }

        /* The row reaches 6 px past its text, for the lit area's 4 and the focus ring's 2. */
        .filament {
            position: relative;
            box-sizing: border-box;
            width: calc(100% + 12px);
            height: 32px;
            margin-inline: -6px;
            padding: 1px 6px 0;
            border-radius: 10px;
            display: flex;
            align-items: center;
            gap: 10px;
            text-align: start;
            font-size: 14px;
            line-height: 20px;
        }

        .filament + .filament::after {
            content: "";
            position: absolute;
            inset: 0 6px auto;
            height: 1px;
            background: var(--divider-color);
        }

        .filament::before {
            content: "";
            position: absolute;
            inset: 3px 2px 2px;
            border-radius: 8px;
        }

        .filament > * {
            position: relative;
        }

        .filament .what {
            flex: 1 1 0;
        }

        .filament:focus-visible {
            outline-offset: -2px;
        }

        .grams {
            flex: none;
            font-size: 13px;
        }

        .spool {
            flex: none;
            width: 20px;
            height: 20px;
            border-radius: 50%;
            -webkit-mask: radial-gradient(circle, transparent 0 26%, #000 calc(26% + 0.5px));
            mask: radial-gradient(circle, transparent 0 26%, #000 calc(26% + 0.5px));
            box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--primary-text-color) 28%, transparent);
        }

        /* The hole's edge, so a white spool shows on a white card. */
        .spool::after {
            content: "";
            display: block;
            height: 100%;
            background: radial-gradient(
                circle,
                color-mix(in srgb, var(--primary-text-color) 28%, transparent) 0 calc(26% + 1px),
                transparent calc(26% + 1.5px)
            );
        }

        .tag {
            flex: none;
            padding: 0 8px;
            border-radius: 999px;
            font-size: 12px;
            line-height: 18px;
            color: var(--tone);
            background: color-mix(in srgb, var(--tone) 15%, transparent);
        }

        .off {
            opacity: 0.45;
        }

        /* The dialog */

        .look-dialog {
            padding: 0;
        }

        .dialog-head {
            flex: none;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 8px;
            height: 40px;
            padding: 8px 8px 0 16px;
            font-size: 14px;
            font-weight: 500;
        }

        .dialog-head .look-segments {
            flex: 0 1 240px;
        }

        .close {
            flex: none;
            width: 40px;
            height: 40px;
            display: grid;
            place-items: center;
            border-radius: 50%;
            color: var(--secondary-text-color);
            --mdc-icon-size: 20px;
        }

        .large {
            flex: 0 1 auto;
            min-height: 0;
            box-sizing: border-box;
            padding: 8px 16px 16px;
        }

        .large .view {
            aspect-ratio: 16 / 9;
            height: auto;
        }

        .large hui-image {
            width: 100%;
        }

        .problems {
            --look-pad: 16px;
            margin: 4px 0 16px 16px;
            margin-inline-end: calc(16px - var(--look-before-bar) - var(--look-bar, 0px));
            display: flex;
            flex-direction: column;
            gap: 12px;
            font-size: 13px;
            line-height: 18px;
        }

        .problem {
            flex: none;
            display: flex;
            gap: 10px;
            overflow-wrap: anywhere;
            --mdc-icon-size: 18px;
        }

        .problem ha-icon {
            color: var(--tone);
        }

        .problem a {
            display: inline-block;
            margin-top: 2px;
            color: var(--primary-color);
            text-decoration: none;
        }

        @media (hover: hover) {
            .round:not(:disabled):hover,
            .close:hover {
                background: var(--lit);
            }

            .round:not(:disabled, .on):hover,
            .close:hover,
            .pick button:not(.on):hover,
            .tray button:not(.on, :disabled):hover {
                color: var(--primary-text-color);
            }

            .picture .view:hover::after {
                box-shadow: inset 0 0 0 2px var(--primary-text-color);
            }

            .action:not(:disabled, .main, .stop):hover {
                background: color-mix(in srgb, var(--secondary-text-color) 24%, transparent);
            }

            .action.main:hover {
                filter: brightness(1.1);
            }

            .action.stop:not(:disabled):hover {
                background: color-mix(in srgb, var(--error) 26%, transparent);
            }

            .tile:hover,
            .filament:hover::before {
                background: var(--lit);
            }

            .notice:hover span,
            .problem a:hover {
                text-decoration: underline;
            }
        }

        @media (prefers-reduced-motion: reduce) {
            .progress div {
                transition: none;
            }
        }
    `
];

// src/bambu-printer-card.ts
console.info(
  `%c  BAMBU-PRINTER-CARD 
%c  ${CARD_VERSION}     `,
  "color: orange; font-weight: bold; background: black",
  "color: white; font-weight: bold; background: dimgray"
);
var registry = window;
registry.customCards = registry.customCards ?? [];
registry.customCards.push({
  type: "bambu-printer-card",
  name: translate(browserLanguage(), "common.name"),
  description: translate(browserLanguage(), "common.description"),
  documentationURL: "https://github.com/jesmak/bambu-printer-card",
  preview: true
});
var TONES2 = {
  offline: "var(--secondary-text-color)",
  idle: "var(--state-icon-color, var(--secondary-text-color))",
  failed: "var(--state-icon-color, var(--secondary-text-color))",
  prepare: "var(--info)",
  running: "var(--info)",
  pause: "var(--warning)",
  finish: "var(--success-color, #43a047)"
};
var PROBLEM_LOOKS = {
  error: { icon: "mdi:alert-circle", color: "var(--error)" },
  warning: { icon: "mdi:alert", color: "var(--warning)" },
  info: { icon: "mdi:information", color: "var(--info)" }
};
var PICTURE_ICONS = { model: "mdi:cube-outline", camera: "mdi:cctv" };
var SPEED_ICONS = {
  silent: "mdi:volume-low",
  standard: "mdi:speedometer-medium",
  sport: "mdi:speedometer",
  ludicrous: "mdi:rocket-launch"
};
var OWN_PAUSE = "paused_user";
var RUNOUT = "paused_filament_runout";
var GUESS = { temperatures: 2, trays: 4 };
var DAY_MIN = 1440;
var NARROW_PX = 400;
var BambuPrinterCard = class extends i4 {
  constructor() {
    super(...arguments);
    this.asking = false;
    this.frame = Date.now();
    this.live = false;
    /** Changes shown as made until the printer reports them, by entity. */
    this.pending = /* @__PURE__ */ new Map();
    this.resizes = new ResizeObserver(() => this.fit());
    this.inView = true;
    this.views = new IntersectionObserver((entries) => {
      const before = this.inView;
      this.inView = entries[entries.length - 1].isIntersecting;
      if (this.inView && !before) this.nextFrame();
    });
    this.closed = () => {
      this.stopFollowing();
      this.dialogShows = void 0;
    };
    this.place = () => {
      const dialog = this.dialog();
      const card = this.renderRoot.querySelector("ha-card");
      if (!dialog?.open || !card) return;
      placeDialog(dialog, card);
      fitSegments(dialog);
    };
    this.dialogResizes = new ResizeObserver(this.place);
    this.enlarge = () => {
      this.dialogShows = "picture";
      if (this.printer?.slots.camera?.startsWith("camera.")) void this.loadLive();
    };
  }
  static getStubConfig(hass) {
    const ids = Object.keys(hass?.devices ?? {});
    return { device: (hass && ids.find((id) => printerOf(hass, id)?.device.id === id)) ?? "" };
  }
  static getConfigElement() {
    return document.createElement("bambu-printer-card-editor");
  }
  setConfig(config) {
    if (config.hide && !Array.isArray(config.hide)) throw new Error(this.text("card.wrong_hide"));
    if (config.first_picture && !FIRST_PICTURES.includes(config.first_picture)) {
      throw new Error(this.text("card.wrong_picture", { value: String(config.first_picture) }));
    }
    this.config = typeof config.title === "number" ? { ...config, title: String(config.title) } : config;
    this.picked = void 0;
    this.asking = false;
    this.dialogShows = void 0;
  }
  getCardSize() {
    return this.size().rows;
  }
  getGridOptions() {
    const { rows } = this.size();
    return { columns: 12, min_columns: 12, max_columns: 12, rows, min_rows: rows, max_rows: rows };
  }
  connectedCallback() {
    super.connectedCallback();
    this.resizes.observe(this);
    this.views.observe(this);
    this.frames = window.setInterval(() => this.nextFrame(), CAMERA_MS);
  }
  disconnectedCallback() {
    super.disconnectedCallback();
    this.resizes.disconnect();
    this.views.disconnect();
    window.clearInterval(this.frames);
    this.stopFollowing();
    this.dialog()?.close();
    this.asking = false;
  }
  /* What is shown */
  text(key, values = {}) {
    const text = translate(this.hass?.locale?.language ?? this.hass?.language ?? browserLanguage(), key);
    return Object.entries(values).reduce((all, [name, value]) => all.replace(`{${name}}`, () => value), text);
  }
  findPrinter() {
    return this.hass ? printerOf(this.hass, this.config?.device) : void 0;
  }
  /** A part the config shows and the printer has. A printer not known yet has them all. */
  shows(part, printer = this.printer) {
    return !this.config?.hide?.includes(part) && (!printer || hasPart(printer, part));
  }
  heading() {
    const own = this.config?.title;
    if (typeof own === "string") return own.trim();
    const device = this.printer?.device;
    const name = this.printer && this.hass ? stateOf(this.hass, this.printer, "name") : void 0;
    return device?.name_by_user || usable(name) && name.state || device?.name || "";
  }
  icon() {
    return this.config?.icon ?? DEFAULT_ICON;
  }
  groups(printer) {
    return this.shows("filaments", printer) ? filamentGroups(printer, this.shows("external_spool", printer)) : [];
  }
  size() {
    const printer = this.printer ?? this.findPrinter();
    const titled = typeof this.config?.title !== "string" || this.config.title.trim() !== "";
    return sizeOf({
      header: titled || !!this.icon() || this.shows("state", printer) || this.shows("light", printer),
      picture: this.shows("picture", printer),
      job: this.shows("job", printer),
      controls: this.shows("controls", printer),
      temperatures: !this.shows("temperatures", printer) ? 0 : printer ? heatersOf(printer).length : GUESS.temperatures,
      speed: this.shows("speed", printer),
      groups: printer ? this.groups(printer).map(({ trays }) => trays.length) : this.shows("filaments") ? [GUESS.trays + (this.shows("external_spool") ? 1 : 0)] : []
    });
  }
  entity(slot) {
    return this.hass && this.printer ? stateOf(this.hass, this.printer, slot) : void 0;
  }
  phase() {
    return this.hass && this.printer ? phaseOf(this.hass, this.printer) : "offline";
  }
  /** The pictures the printer has, in the order they are offered. */
  pictures() {
    return this.printer ? picturesOf(this.printer) : [];
  }
  /** Fetches the camera's picture anew, while it is on the card and the card is seen. */
  nextFrame() {
    if (!this.inView || document.visibilityState !== "visible") return;
    if (this.shows("picture") && this.picture() === "camera") this.frame = Date.now();
  }
  /** The picture shown: the one picked, or the one the config starts with, or the only one there is. */
  picture() {
    const has = this.pictures();
    const first = this.config?.first_picture ?? "auto";
    const wanted = this.picked ?? (first === "auto" ? busy(this.phase()) ? "camera" : "model" : first);
    return has.includes(wanted) ? wanted : has[0];
  }
  /** The reason the job is paused, when it isn't the user. */
  pauseReason() {
    const stage = this.hass && this.printer && this.phase() === "pause" ? stageOf(this.hass, this.printer) : void 0;
    return stage && stage !== OWN_PAUSE && (stage.startsWith("paused_") || stage === "m400_pause") ? stage : void 0;
  }
  /** The errors, the reason of the pause and the warnings, in that order, and last what is only told in the dialog. */
  problems() {
    const problems = this.hass && this.printer ? problemsOf(this.hass, this.printer) : [];
    const reason = this.pauseReason();
    if (!reason) return problems;
    const isError = ({ tone }) => tone === "error";
    return [
      ...problems.filter(isError),
      { text: this.stageName(reason), tone: "warning" },
      ...problems.filter((problem2) => !isError(problem2))
    ];
  }
  stageName(stage) {
    const key = `stage.${stage}`;
    const name = this.text(key);
    const entity = this.entity("stage");
    return name !== key ? name : (entity && this.hass?.formatEntityState?.(entity, stage)) ?? stage;
  }
  /* Changing things */
  shownState(entity) {
    return entity && (this.pending.get(entity.entity_id)?.value ?? entity.state);
  }
  /** Shows a change as made until its entity says anything new, the call fails or the time runs out. */
  hold(entity, value) {
    this.drop(entity.entity_id);
    const timer = window.setTimeout(() => this.drop(entity.entity_id), PENDING_MS);
    this.pending.set(entity.entity_id, { value, before: entity.state, timer });
    this.requestUpdate();
  }
  drop(id) {
    window.clearTimeout(this.pending.get(id)?.timer);
    if (this.pending.delete(id)) this.requestUpdate();
  }
  /** Home Assistant tells the user itself when a call fails. The card only takes back what it showed. */
  call(domain, service, data, held) {
    this.hass.callService(domain, service, data).catch(() => this.drop(held.entity_id));
  }
  toggleLight(light) {
    const value = this.shownState(light) === "on" ? "off" : "on";
    this.hold(light, value);
    this.call("light", `turn_${value}`, { entity_id: light.entity_id }, light);
  }
  setSpeed(speed, option) {
    if (this.shownState(speed) === option) return;
    this.hold(speed, option);
    this.call("select", "select_option", { entity_id: speed.entity_id, option }, speed);
  }
  /** Pauses, resumes or stops the job. The controls wait until the printer's status changes. */
  control(action) {
    const status = this.entity("status");
    const button = this.printer?.slots[action];
    this.asking = false;
    if (!status || !button) return;
    this.hold(status, action);
    this.call("button", "press", { entity_id: button }, status);
  }
  async ask(asking) {
    this.asking = asking;
    await this.updateComplete;
    this.renderRoot.querySelector(asking ? ".controls .plain:not(.stop)" : ".controls .stop")?.focus();
  }
  moreInfo(entityId) {
    this.dispatchEvent(new CustomEvent("hass-more-info", { bubbles: true, composed: true, detail: { entityId } }));
  }
  /* The dialog */
  dialog() {
    return this.renderRoot?.querySelector("dialog") ?? null;
  }
  follow(dialog) {
    this.dialogResizes.observe(dialog);
    window.addEventListener("resize", this.place);
    window.addEventListener("scroll", this.place, true);
  }
  stopFollowing() {
    this.dialogResizes.disconnect();
    window.removeEventListener("resize", this.place);
    window.removeEventListener("scroll", this.place, true);
  }
  /**
   * Loads Home Assistant's picture element, which plays every kind of camera. It comes with the picture cards, which are
   * loaded once one is made.
   */
  async loadLive() {
    if (!customElements.get("hui-image")) {
      const load = window.loadCardHelpers;
      if (!load) return;
      (await load()).createCardElement({ type: "picture-entity", entity: this.printer?.slots.camera });
      await customElements.whenDefined("hui-image");
    }
    this.live = true;
  }
  /* Updating */
  shouldUpdate(changed) {
    if (changed.size !== 1 || !changed.has("hass") || !this.printer) return true;
    const before = changed.get("hass");
    if (!before || before.locale !== this.hass?.locale || before.formatEntityState !== this.hass?.formatEntityState) return true;
    if (before.entities !== this.hass?.entities || before.devices !== this.hass?.devices) return true;
    return this.watched(this.printer).some((id) => before.states[id] !== this.hass?.states[id]);
  }
  watched({ slots, units, spools }) {
    const ofUnits = units.flatMap(({ trays, temperature, humidity }) => [...trays.map(({ entity }) => entity), temperature, humidity]);
    return [...Object.values(slots), ...ofUnits, ...spools.map(({ entity }) => entity)].filter((id) => !!id);
  }
  willUpdate(changed) {
    const before = changed.get("hass");
    const registries = before?.entities !== this.hass?.entities || before?.devices !== this.hass?.devices;
    if (changed.has("config") || changed.has("hass") && registries) {
      this.printer = this.findPrinter();
    }
    for (const [id, { before: state }] of this.pending) {
      if (this.hass?.states[id]?.state !== state) this.drop(id);
    }
    const jobIsOn = this.phase() === "offline" ? this.jobIsOn : busy(this.phase());
    if (jobIsOn !== this.jobIsOn) {
      this.jobIsOn = jobIsOn;
      this.picked = void 0;
    }
    if (this.asking && !this.canPress("stop")) this.asking = false;
    if (this.dialogShows === "problems" && !this.problems().length) this.dialogShows = void 0;
  }
  updated() {
    const dialog = this.dialog();
    if (dialog && this.dialogShows && !dialog.open) {
      dialog.showModal();
      this.follow(dialog);
    } else if (dialog?.open && !this.dialogShows) {
      dialog.close();
    }
    if (dialog?.open) {
      markBar(this, dialog.querySelector(".look-scroll"));
      this.place();
    }
    this.fit();
  }
  fit() {
    this.classList.toggle("narrow", this.offsetWidth > 0 && this.offsetWidth < NARROW_PX);
  }
  /* Drawing */
  render() {
    const { config, hass, printer } = this;
    if (!config || !hass) return A;
    const { rows, gap } = this.size();
    const style = `height: ${heightOf(rows)}px; --gap: ${gap}px; --tone: ${TONES2[this.phase()]}`;
    const header = this.header();
    if (!printer) {
      const known = config.device && hass.devices?.[config.device];
      const [kind, key] = !config.device ? ["setup", "choose"] : ["missing", known ? "wrong_kind" : "missing"];
      return b2`<ha-card style=${style}>${header} ${problem(kind, this.text(`card.${key}`))}</ha-card>`;
    }
    const parts = [
      this.shows("job") ? this.job(hass, printer) : this.shows("picture") ? this.pictureView(true) : A,
      this.shows("job") ? this.progress() : A,
      this.shows("controls") ? this.controls() : A,
      this.shows("temperatures") ? this.temperatures(hass, printer) : A,
      this.shows("speed") ? this.speeds() : A,
      ...this.groups(printer).map((group) => this.filaments(hass, printer, group))
    ].filter((part) => part !== A);
    return b2`<ha-card class="look-dims" style=${style}>
            ${header}
            ${parts.length ? b2`<div class="body">${parts}</div>` : header === A ? problem("setup", this.text("card.nothing_shown")) : A}
            <dialog
                class="look-dialog"
                aria-label=${this.dialogTitle()}
                @close=${this.closed}
                @pointerdown=${closeBeside}
                @click=${closeBeside}
            >
                ${this.dialogShows === "picture" ? this.largePicture(hass) : this.dialogShows ? this.problemList() : A}
            </dialog>
        </ha-card>`;
  }
  phaseName() {
    return this.text(`phase.${this.phase()}`);
  }
  header() {
    const title = this.heading();
    const icon = this.icon();
    const known = !!this.printer;
    const light = known && this.shows("light") ? this.entity("light") : void 0;
    const pill = known && this.shows("state");
    if (!title && !icon && !light && !pill) return A;
    const on = this.shownState(light) === "on";
    const lightName = this.text(on ? "card.light_off" : "card.light_on");
    const color = known && this.config?.icon_color !== false ? "--look-state: var(--tone)" : "";
    return b2`<div class="look-header">
            <div class="name">
                ${icon ? b2`<span class="look-disc" style=${color}><ha-icon icon=${icon}></ha-icon></span>` : A}
                ${title ? b2`<span class="look-title" title=${title}>${title}</span>` : A}
            </div>
            ${pill ? b2`<span class="pill cut" title=${this.phaseName()}>${this.phaseName()}</span>` : A}
            ${light ? b2`<button
                          class="round light ${on ? "on" : ""}"
                          title=${lightName}
                          aria-label=${lightName}
                          ?disabled=${this.phase() === "offline" || !usable(light)}
                          @click=${() => this.toggleLight(light)}
                      >
                          <ha-icon icon=${on ? "mdi:lightbulb" : "mdi:lightbulb-outline"}></ha-icon>
                      </button>` : A}
        </div>`;
  }
  /* The job and its picture */
  job(hass, printer) {
    const phase = this.phase();
    const on = busy(phase);
    const name = phase === "offline" ? "" : jobName(hass, printer) || this.text("card.no_job");
    const progress = numberOf(this.entity("progress")?.state) ?? 0;
    const first = this.problems().find(({ tone }) => tone !== "info");
    const [line, time] = first ? ["", ""] : this.jobLines(hass, printer);
    return b2`<div class="job">
            ${this.shows("picture") ? this.pictureView(false) : A}
            <div class="text">
                <div class="title cut" title=${name || A}>${name}</div>
                <div class="percent cut ${on ? "" : "word"}">${on ? percent(hass, progress) : this.phaseName()}</div>
                ${first ? b2`<button
                              class="notice"
                              style="--tone: ${PROBLEM_LOOKS[first.tone].color}"
                              aria-haspopup="dialog"
                              title=${first.text}
                              @click=${() => this.dialogShows = "problems"}
                          >
                              <ha-icon icon=${PROBLEM_LOOKS[first.tone].icon}></ha-icon><span>${first.text}</span>
                          </button>` : b2`<div class="small cut" title=${line || A}>${line}</div>
                              <div class="small cut" title=${time || A}>${time}</div>`}
            </div>
        </div>`;
  }
  /** The two lines under the percentage: where the job is, and when it is done. */
  jobLines(hass, printer) {
    const phase = this.phase();
    const now = /* @__PURE__ */ new Date();
    const end = endOf(hass, printer);
    if (phase === "offline") return [this.text("card.no_connection"), ""];
    if (phase === "finish") return [end && end <= now ? this.text("card.finished", { time: moment(hass, end, now) }) : "", ""];
    if (!busy(phase)) return ["", ""];
    const stage = stageOf(hass, printer);
    const layers = [this.entity("layer"), this.entity("layers")].map((entity) => numberOf(entity?.state));
    const line = stage && stage !== OWN_PAUSE ? this.stageName(stage) : layers[1] && phase !== "prepare" ? this.text("card.layer", { layer: String(layers[0] ?? 0), layers: String(layers[1]) }) : "";
    const minutes = minutesLeft(hass, printer);
    if (!minutes) return [line, ""];
    const left = this.text(minutes < 60 ? "card.minutes" : "card.hours", {
      hours: String(Math.floor(minutes / 60)),
      minutes: String(minutes % 60)
    });
    return [
      line,
      phase === "pause" || !end || end < now ? this.text("card.left", { left }) : this.text("card.ready", { time: minutes < DAY_MIN ? clock(hass, end) : moment(hass, end, now), left })
    ];
  }
  progress() {
    const phase = this.phase();
    const value = phase === "finish" ? 100 : busy(phase) ? numberOf(this.entity("progress")?.state) ?? 0 : 0;
    return b2`<div
            class="progress"
            role="progressbar"
            aria-label=${this.text("card.progress")}
            aria-valuemin="0"
            aria-valuemax="100"
            aria-valuenow=${value}
        >
            <div style="width: ${Math.min(Math.max(value, 0), 100)}%"></div>
        </div>`;
  }
  pictureName(picture) {
    return this.text(`card.${picture}`);
  }
  /** A picture as an image, over the icon shown in its place when there is none. */
  image(picture) {
    const entity = picture && this.entity(picture);
    const path = usable(entity) && this.phase() !== "offline" ? String(entity.attributes.entity_picture ?? "") : "";
    const icon = picture === "camera" ? "mdi:video-off-outline" : "mdi:cube-outline";
    if (!path || !entity) return b2`<ha-icon icon=${icon}></ha-icon>`;
    const stamp = picture === "camera" ? this.frame : entity.state;
    const url = `${path}${path.includes("?") ? "&" : "?"}state=${encodeURIComponent(stamp)}`;
    const failed = (event, value) => event.currentTarget.classList.toggle("failed", value);
    return b2`<img
                class=${picture}
                src=${this.hass?.hassUrl?.(url) ?? url}
                alt=${this.pictureName(picture)}
                @load=${(event) => failed(event, false)}
                @error=${(event) => failed(event, true)}
            /><ha-icon icon=${icon}></ha-icon>`;
  }
  /** The picture on the card, with its two buttons, beside the job or alone as wide as the card. */
  pictureView(wide) {
    const shown = this.picture();
    const has = this.pictures();
    const name = this.text("card.enlarge");
    return b2`<div class="picture ${wide ? "wide" : ""}">
            <button class="view" aria-haspopup="dialog" title=${name} aria-label=${name} @click=${this.enlarge}>
                ${this.image(shown)}
            </button>
            ${has.length > 1 ? b2`<div class="pick" role="group">
                          ${has.map(
      (picture) => b2`<button
                                      class=${picture === shown ? "on" : ""}
                                      title=${this.pictureName(picture)}
                                      aria-label=${this.pictureName(picture)}
                                      aria-pressed=${picture === shown ? "true" : "false"}
                                      @click=${() => this.pick(picture)}
                                  >
                                      <ha-icon icon=${PICTURE_ICONS[picture]}></ha-icon>
                                  </button>`
    )}
                      </div>` : A}
        </div>`;
  }
  pick(picture) {
    this.picked = picture;
    if (picture === "camera") this.frame = Date.now();
  }
  dialogTitle() {
    return this.dialogShows === "problems" ? this.phaseName() : this.pictureName(this.picture() ?? "model");
  }
  closeButton() {
    const name = this.text("card.close");
    return b2`<button class="close" title=${name} aria-label=${name} @click=${() => this.dialogShows = void 0}>
            <ha-icon icon="mdi:close"></ha-icon>
        </button>`;
  }
  largePicture(hass) {
    const shown = this.picture();
    const has = this.pictures();
    const camera = this.entity("camera");
    const live = shown === "camera" && this.live && usable(camera) && camera.entity_id.startsWith("camera.");
    return b2`<div class="dialog-head">
                ${has.length > 1 ? segments(
      has.map((value) => ({ value, name: this.pictureName(value), icon: PICTURE_ICONS[value] })),
      shown,
      (picture) => this.pick(picture)
    ) : b2`<span class="cut">${this.dialogTitle()}</span>`}
                ${this.closeButton()}
            </div>
            <div class="large">
                <div class="view">
                    ${live ? b2`<hui-image .hass=${hass} .cameraImage=${camera.entity_id} .cameraView=${"live"}></hui-image>` : this.image(shown)}
                </div>
            </div>`;
  }
  problemList() {
    return b2`<div class="dialog-head"><span class="cut">${this.dialogTitle()}</span>${this.closeButton()}</div>
            <div class="problems look-scroll">
                ${this.problems().map(
      ({ text, tone, wiki }) => b2`<div class="problem" style="--tone: ${PROBLEM_LOOKS[tone].color}">
                            <ha-icon icon=${PROBLEM_LOOKS[tone].icon}></ha-icon>
                            <div>
                                <div>${text}</div>
                                ${wiki ? b2`<a href=${wiki} target="_blank" rel="noreferrer">${this.text("card.open_guide")}</a>` : A}
                            </div>
                        </div>`
    )}
            </div>`;
  }
  /* The controls */
  /** The integration keeps its buttons available when the connection is lost, and a press then does nothing. */
  canPress(slot) {
    return this.phase() !== "offline" && usableButton(this.entity(slot));
  }
  controls() {
    if (this.asking) {
      return b2`<div class="controls">
                <span class="cut" title=${this.text("card.stop_ask")}>${this.text("card.stop_ask")}</span>
                <button class="action stop plain" @click=${() => this.control("stop")}>${this.text("card.stop")}</button>
                <button class="action plain" @click=${() => void this.ask(false)}>${this.text("card.cancel")}</button>
            </div>`;
    }
    const status = this.entity("status");
    const waits = !!status && this.pending.has(status.entity_id);
    const paused = this.phase() === "pause";
    const action = paused ? "resume" : "pause";
    return b2`<div class="controls">
            <button
                class="action ${paused ? "main" : ""}"
                ?disabled=${waits || !this.canPress(action)}
                @click=${() => this.control(action)}
            >
                <ha-icon icon=${paused ? "mdi:play" : "mdi:pause"}></ha-icon>${this.text(`card.${action}`)}
            </button>
            <button class="action stop" ?disabled=${waits || !this.canPress("stop")} @click=${() => void this.ask(true)}>
                <ha-icon icon="mdi:stop"></ha-icon>${this.text("card.stop")}
            </button>
        </div>`;
  }
  /* The temperatures */
  temperatures(hass, printer) {
    const heaters = heatersOf(printer);
    const columns = tilesInLine(heaters.length);
    return b2`<div class="tiles ${columns > 2 ? "many" : ""}" style="grid-template-columns: repeat(${columns}, minmax(0, 1fr))">
            ${heaters.map((heater) => this.temperature(hass, printer, heater))}
        </div>`;
  }
  temperature(hass, printer, heater) {
    const entity = this.entity(heater);
    const degrees = (one) => this.phase() === "offline" || !usable(one) ? void 0 : numberOf(one.state);
    const now = degrees(entity);
    const target = degrees(this.entity(`${heater}_target`));
    const unit = String(entity?.attributes.unit_of_measurement ?? "\xB0C");
    const name = this.text(`heater.${heater}`);
    const aim = target ? this.text("card.target", { target: `${whole(hass, target)} ${unit}` }) : "";
    return b2`<button class="tile" title=${aim ? `${name}, ${aim}` : name} @click=${() => this.moreInfo(printer.slots[heater])}>
            <span class="small"
                ><span class="cut">${name}</span>${target ? b2`<span class="target" aria-label=${aim}
                              ><span class="arrow"><ha-icon icon="mdi:arrow-right"></ha-icon></span>${whole(hass, target)}</span
                          >` : A}</span
            >
            <div class="value cut">${now === void 0 ? "\u2013" : `${whole(hass, now)} ${unit}`}</div>
        </button>`;
  }
  /* The speed */
  speeds() {
    const speed = this.entity("speed");
    const has = speed?.attributes.options;
    const options = Array.isArray(has) && has.length ? has.map(String) : Object.keys(SPEED_ICONS);
    const now = usable(speed) ? this.shownState(speed) : this.entity("profile")?.state;
    return b2`<div class="tray" role="group" aria-label=${this.text("card.speed")}>
            ${options.map((option) => {
      const key = `speed.${option}`;
      const text = this.text(key);
      const name = text === key ? option : text;
      return b2`<button
                    class=${option === now ? "on" : ""}
                    title=${name}
                    aria-pressed=${option === now ? "true" : "false"}
                    ?disabled=${this.phase() === "offline" || !usable(speed)}
                    @click=${() => this.setSpeed(speed, option)}
                >
                    <ha-icon icon=${SPEED_ICONS[option] ?? "mdi:speedometer"}></ha-icon><span class="cut">${name}</span>
                </button>`;
    })}
        </div>`;
  }
  /* The filaments */
  filaments(hass, printer, { unit, trays, external }) {
    const several = printer.units.length > 1;
    const heading = external ? this.text("card.external") : several && unit ? unit.name : this.text("card.filaments");
    const climate = unit && this.shows("ams_climate") ? this.climate(hass, unit, !several) : "";
    const off = this.phase() === "offline";
    return b2`<div class="group ${off ? "off" : ""}">
            <div class="group-head"><b>${heading}</b><span class="small cut" title=${climate || A}>${climate}</span></div>
            ${trays.map((tray) => this.filament(hass, printer, tray, external ? "" : this.placeOf(printer, tray)))}
        </div>`;
  }
  /** Where a spool is: its slot or outside, or nothing in a unit of one spool. */
  placeOf({ spools }, tray) {
    if (spools.includes(tray)) return this.text("card.external_spool");
    return tray.slot === void 0 ? "" : this.text("card.slot", { slot: String(tray.slot) });
  }
  climate(hass, unit, named) {
    const [temperature, humidity] = [unit.temperature, unit.humidity].map((id) => hass.states[id ?? ""]);
    const parts = [
      usable(temperature) ? `${named ? `${unit.name.startsWith("AMS HT") ? unit.name : "AMS"} ` : ""}${whole(hass, Number(temperature.state))} ${temperature.attributes.unit_of_measurement ?? "\xB0C"}` : "",
      usable(humidity) ? this.text("card.humidity", { humidity: percent(hass, Number(humidity.state)) }) : ""
    ];
    return parts.filter(Boolean).join(", ");
  }
  filament(hass, printer, tray, place) {
    const filament = filamentOf(hass.states[tray.entity]);
    const grams = gramsOf(hass, printer, tray);
    const type = !filament ? "\u2013" : filament.empty ? this.text("card.empty") : filament.type || this.text("card.unknown_filament");
    const left = filament?.left === void 0 || filament.empty ? "" : this.text("card.spool_left", { left: percent(hass, filament.left) });
    const about = [place, left].filter(Boolean).join(", ");
    const colors = filament && !filament.empty ? filament.colors : [];
    const share = 100 / Math.max(colors.length, 1);
    const ground = colors.length ? `background: conic-gradient(${colors.map((color, at) => `${color} ${at * share}% ${(at + 1) * share}%`).join(", ")})` : "";
    const used = filament?.active && busy(this.phase());
    const out = used && this.pauseReason() === RUNOUT;
    return b2`<button
            class="filament"
            title=${[filament?.name || type, about].filter(Boolean).join(", ")}
            @click=${() => this.moreInfo(tray.entity)}
        >
            <span class="spool" style=${ground}></span>
            <span class="what cut">${type} <span class="small">${about}</span></span>
            ${used ? b2`<span class="tag" style="--tone: ${out ? "var(--warning)" : "var(--info)"}"
                          >${this.text(out ? "card.run_out" : "card.in_use")}</span
                      >` : A}
            ${grams ? b2`<span class="grams">${whole(hass, grams, true)} g</span>` : A}
        </button>`;
  }
};
BambuPrinterCard.styles = styles;
__decorateClass([
  n4({ attribute: false })
], BambuPrinterCard.prototype, "hass", 2);
__decorateClass([
  r5()
], BambuPrinterCard.prototype, "config", 2);
__decorateClass([
  r5()
], BambuPrinterCard.prototype, "printer", 2);
__decorateClass([
  r5()
], BambuPrinterCard.prototype, "picked", 2);
__decorateClass([
  r5()
], BambuPrinterCard.prototype, "dialogShows", 2);
__decorateClass([
  r5()
], BambuPrinterCard.prototype, "asking", 2);
__decorateClass([
  r5()
], BambuPrinterCard.prototype, "frame", 2);
__decorateClass([
  r5()
], BambuPrinterCard.prototype, "live", 2);
BambuPrinterCard = __decorateClass([
  t3("bambu-printer-card")
], BambuPrinterCard);
function usableButton(entity) {
  return !!entity && entity.state !== "unavailable";
}
export {
  BambuPrinterCard
};
