  var Q,
    Ut,
    ae,
    ot,
    zt,
    Bt,
    Jt,
    Ct,
    Yt,
    Pt,
    At,
    ne,
    yt = Symbol.for("pv"),
    Lt = {},
    Et = [],
    le = /^m(i|n|o|s|text|space)$/,
    Ht = Array.isArray,
    Rt = Et.slice,
    ht = Object.assign;
  function ct(e) {
    e && e.parentNode && e.remove();
  }
  function t(e, a, l) {
    var n,
      d,
      r,
      i = {},
      c = arguments.length;
    for (r in a)
      r == "key"
        ? (n = a[r])
        : r == "ref" && typeof e != "function"
          ? (d = a[r])
          : (i[r] = a[r]);
    return (
      c > 2 && (i.children = c > 3 ? Rt.call(arguments, 2) : l),
      bt(e, i, n, d, null)
    );
  }
  function bt(e, a, l, n, d) {
    var r = {
      type: e,
      props: a,
      key: l,
      ref: n,
      __k: null,
      __: null,
      __b: 0,
      __e: null,
      __c: null,
      constructor: yt,
      __v: d || ++Ut,
      __i: -1,
      __u: 0,
    };
    return (!d && Q.vnode && Q.vnode(r), r);
  }
  function v(e) {
    return e.children;
  }
  function pt(e, a) {
    ((this.props = e), (this.context = a), (this.__g = 0));
  }
  function rt(e, a) {
    if (a == null) return e.__ && rt(e.__, e.__i + 1);
    for (var l; a < e.__k.length; a++)
      if ((l = e.__k[a]) && l.__e) return l.__e;
    return typeof e.type != "function" || e.props.__P ? null : rt(e);
  }
  function ie(e) {
    var a,
      l = e.__v,
      n = l.__e,
      d = [],
      r = [],
      i = e.__P;
    i &&
      (((a = ht({ constructor: yt }, l)).__v = l.__v + 1),
      Q.vnode && Q.vnode(a),
      qt(
        i,
        a,
        l,
        e.__n,
        i.namespaceURI,
        32 & l.__u ? [n] : null,
        d,
        n || rt(l),
        32 & l.__u,
        r,
      ),
      (a.__v = l.__v),
      (a.__.__k[a.__i] = a),
      St(d, a, r),
      (l.__ = l.__e = null),
      a.__e != n && $t(a));
  }
  function $t(e) {
    if ((e = e.__) && e.__c && !e.props.__P)
      return (
        (e.__e = null),
        e.__k.some(function (a) {
          return a && (e.__e = a.__e);
        }),
        $t(e)
      );
  }
  function Wt(e) {
    ((8 & e.__g || ((e.__g |= 8), ot.push(e), Bt++)) &&
      zt == Q.debounceRendering) ||
      ((zt = Q.debounceRendering) || queueMicrotask)(Zt);
  }
  function Zt() {
    try {
      for (var e, a = 1; ot.length;)
        (ot.length > a && ot.sort(Jt),
          (e = ot.shift()),
          (a = ot.length),
          8 & e.__g && ie(e));
    } finally {
      (Bt = ot.length) && (zt || queueMicrotask)(Zt);
    }
  }
  function Xt(e, a, l, n, d, r, i, c, f, m, p) {
    var y,
      _,
      h,
      T,
      B,
      b,
      w = n.__k || Et,
      x = a.length;
    for (f = oe(l, a, w, f, x), y = 0; y < x; y++)
      (h = l.__k[y]) != null &&
        ((_ = (~h.__i && w[h.__i]) || Lt),
        (h.__i = y),
        (b = qt(e, h, _, d, r, i, c, f, m, p)),
        (T = h.__e),
        (_.ref != h.ref || 8 & _.__u) &&
          (_.ref && jt(_.ref, null, h, _),
          h.ref && p.push(h.ref, h.__c || T, h)),
        (B = B || T),
        4 & h.__u
          ? ((f = Kt(h, f, e, !_.__v)), _.__e && (_.__e = null))
          : typeof h.type == "function" && b !== void 0
            ? (f = b)
            : T && (f = T.nextSibling),
        (h.__u &= -21));
    return ((l.__e = B), f);
  }
  function oe(e, a, l, n, d) {
    var r,
      i,
      c,
      f,
      m,
      p,
      y,
      _,
      h,
      T = l.length,
      B = T,
      b = 0,
      w = 0,
      x = (e.__k = Array(d));
    for (r = 0; r < d; r++)
      (i = a[r]) != null && typeof i != "boolean" && typeof i != "function"
        ? (typeof i != "object" || i.constructor === String
            ? (i = x[r] = bt(null, i))
            : Ht(i)
              ? (i = x[r] = bt(v, { children: i }))
              : i.constructor === yt && i.__b
                ? (i = x[r] = bt(i.type, i.props, i.key, i.ref, i.__v))
                : (x[r] = i),
          (f = r + b),
          (i.__ = e),
          (i.__b = e.__b + 1),
          (c = null),
          ~(m = i.__i = re(i, l, f, B)) && (B--, (c = l[m]) && (c.__u |= 2)),
          c && c.__v
            ? ((i.__u |= 16),
              m == f - 1
                ? b--
                : m == f + 1
                  ? b++
                  : m != f && (m > f ? b-- : b++, (w = 1)))
            : (~m || (d > T ? b-- : d < T && b++),
              typeof i.type != "function" && (i.__u |= 4)))
        : (x[r] = null);
    if (w) {
      for (p = [], y = [], r = 0; r < d; r++)
        if ((i = x[r]) && 16 & i.__u) {
          for (b = 0, _ = p.length; b < _;)
            p[(h = (b + _) >> 1)] < i.__i ? (b = h + 1) : (_ = h);
          ((p[b] = i.__i), (y[r] = b + 1));
        }
      for (b = p.length; r--;) y[r] && (y[r] == b ? b-- : (x[r].__u |= 4));
    }
    if (B)
      for (r = 0; r < T; r++)
        !(c = l[r]) || 2 & c.__u || (c.__e == n && (n = rt(c)), Ot(c, c));
    return n;
  }
  function Kt(e, a, l, n) {
    var d, r, i, c;
    if (typeof e.type == "function") {
      if (e.props.__P) return a;
      if ((d = e.__k))
        for (r = 0; r < d.length; r++)
          d[r] && ((d[r].__ = e), (a = Kt(d[r], a, l, !1)));
      return a;
    }
    for (
      a && !a.parentNode && (a = rt(e)) && !a.parentNode && (a = null),
        i = e.__e,
        c = a;
      c && c.nodeType == 8;
    )
      c = c.nextSibling;
    for (
      i != c &&
        (!n && l.moveBefore && i.parentNode
          ? l.moveBefore(i, a)
          : l.insertBefore(i, a || null)),
        a = i;
      (a = a && a.nextSibling) && a.nodeType == 8 && !a.data.startsWith("$s");
    );
    return a;
  }
  function re(e, a, l, n) {
    var d,
      r = e.key,
      i = e.type,
      c = a[l],
      f = c && !(2 & c.__u);
    if ((c === null && r == null) || (f && r == c.key && i == c.type)) return l;
    if (n > (f ? 1 : 0)) {
      for (d = l - 1; d >= 0; d--)
        if ((c = a[d]) && !(2 & c.__u) && r == c.key && i == c.type) return d;
      for (d = l + 1; d < a.length; d++)
        if ((c = a[d]) && !(2 & c.__u) && r == c.key && i == c.type) return d;
    }
    return -1;
  }
  function Vt(e, a, l) {
    (l == null && (l = ""), a[0] == "-" ? e.setProperty(a, l) : (e[a] = l));
  }
  function Mt(e, a, l, n, d) {
    var r, i;
    if (a == "style")
      if (typeof l == "string") e.style.cssText = l;
      else {
        if ((typeof n == "string" && (e.style.cssText = n = ""), n))
          for (a in n) (l && a in l) || Vt(e.style, a);
        if (l) for (a in l) (n && l[a] == n[a]) || Vt(e.style, a, l[a]);
      }
    else if (a[0] == "o" && a[1] == "n")
      (typeof l != "function" && (l = null),
        typeof n != "function" && (n = null),
        ((e.__e || (e.__e = {}))[a] = l),
        (l && n) ||
          ((i = At[a] || (At[a] = ce(a))),
          ((e.__a || (e.__a = {}))[a] = Pt),
          (r = a != (a = a.replace(Yt, "$1"))),
          (a = a.slice(2))[0] < "a" && (a = a.toLowerCase()),
          l ? e.addEventListener(a, i, r) : e.removeEventListener(a, i, r)));
    else {
      if (d == "http://www.w3.org/2000/svg")
        a = a.replace(/xlink(H|:h)/, "h").replace(/sName$/, "s");
      else if (
        a != "width" &&
        a != "height" &&
        a != "href" &&
        a != "list" &&
        a != "form" &&
        a != "tabIndex" &&
        a != "download" &&
        a != "rowSpan" &&
        a != "colSpan" &&
        a != "role" &&
        a != "popover" &&
        a in e
      )
        try {
          return void (e[a] = l == null ? "" : l);
        } catch (c) {}
      if (typeof l == "function") return;
      l == null || (l === !1 && a[4] != "-")
        ? e.removeAttribute(a)
        : e.setAttribute(a, a == "popover" && l == 1 ? "" : l);
    }
  }
  function ce(e) {
    return function (a) {
      var l = this.__e;
      if (l) {
        if (((l = l[e]), a[Ct] == null)) a[Ct] = Pt++;
        else if (a[Ct] < this.__a[e]) return;
        return l(Q.event ? Q.event(a) : a);
      }
    };
  }
  function qt(e, a, l, n, d, r, i, c, f, m) {
    var p,
      y,
      _,
      h,
      T,
      B,
      b,
      w,
      x,
      L,
      E,
      O,
      P,
      F,
      V,
      tt,
      Y,
      K,
      J = a.type;
    if (a.constructor !== yt) return null;
    (128 & l.__u &&
      ((f = 32 & l.__u), (p = l.__c.__z)) &&
      ((a.__u |= f),
      (y = r = []),
      p.nodeType == 8 ? (c = Tt(p, r)) : r.push(p),
      (c = r[0] || c)),
      (p = Q.__b) && p(a));
    t: if (typeof J == "function") {
      _ = i.length;
      try {
        if (
          ((w = a.props),
          (x = (p = J.prototype) && p.render),
          (L = (p = J.contextType) && n[p.__c]),
          (E = p ? (L ? L.props.value : p.__) : n),
          (h = l.__c)
            ? ((a.__c = h), 2 & h.__g && (h.__g |= 1))
            : (x
                ? (a.__c = h = new J(w, E))
                : ((a.__c = h = new pt(w, E)),
                  (h.constructor = J),
                  (h.render = de)),
              L && L.sub(h),
              h.state || (h.state = {}),
              (h.__n = n),
              (h.__g |= 8),
              (h.__h = []),
              (h.__k = [])),
          x &&
            (h.__s || (h.__s = h.state),
            J.getDerivedStateFromProps &&
              (h.__s == h.state && (h.__s = ht({}, h.__s)),
              ht(h.__s, J.getDerivedStateFromProps(w, h.__s)))),
          (T = h.props),
          (B = h.state),
          (h.__v = a),
          l.__c)
        ) {
          if (
            (w !== T &&
              x &&
              !J.getDerivedStateFromProps &&
              h.componentWillReceiveProps &&
              h.componentWillReceiveProps(w, E),
            (a.__v == l.__v && !(8 & h.__g)) ||
              (!(4 & h.__g) &&
                h.shouldComponentUpdate &&
                h.shouldComponentUpdate(w, h.__s, E) === !1))
          ) {
            (a.__v != l.__v &&
              ((h.props = w), (h.state = h.__s), (h.__g &= -9)),
              (a.__e = l.__e),
              (a.__k = l.__k),
              a.__k.some(function (W) {
                W && (W.__ = a);
              }),
              Et.push.apply(h.__h, h.__k),
              (h.__k = []),
              h.__h.length && i.push(h),
              (c = rt(l)));
            break t;
          }
          (h.componentWillUpdate && h.componentWillUpdate(w, h.__s, E),
            x &&
              h.componentDidUpdate &&
              h.__h.push(function () {
                h.componentDidUpdate(T, B, b);
              }));
        } else
          (x &&
            !J.getDerivedStateFromProps &&
            h.componentWillMount &&
            h.componentWillMount(),
            x && h.componentDidMount && h.__h.push(h.componentDidMount));
        ((h.context = E),
          (h.props = w),
          (h.__P = e),
          (h.__g &= -5),
          (O = Q.__r),
          (P = x ? 25 : 0));
        do
          ((h.__g &= -9),
            O && O(a),
            (p = h.render(h.props, (h.state = h.__s), h.context)));
        while (8 & h.__g && ++P < 25);
        (x && (Et.push.apply(h.__h, h.__k), (h.__k = [])),
          (h.state = h.__s),
          h.getChildContext && (n = ht({}, n, h.getChildContext())),
          x &&
            l.__c &&
            h.getSnapshotBeforeUpdate &&
            (b = h.getSnapshotBeforeUpdate(T, B)),
          (F = p && p.type === v && p.key == null ? p.props.children : p),
          w.__P &&
            ((p = c),
            (d = (e = w.__P).namespaceURI),
            (f = r = null),
            l.props &&
              l.props.__P != e &&
              (l.__k.some(function (W) {
                W && Ot(W, W);
              }),
              (l.__k = null)),
            (c = l.__k ? rt(l, 0) : null)),
          (c = Xt(e, Ht(F) ? F : [F], a, l, n, d, r, i, c, f, m)),
          w.__P && ((a.__e = null), (c = p)),
          (a.__u &= -161),
          y && y.some(ct),
          h.__h.length && i.push(h),
          1 & h.__g && (h.__g &= -4));
      } catch (W) {
        if (((i.length = _), (a.__v = null), f || r))
          if (W && W.then) {
            if (((a.__u |= 128 | f), r)) {
              for (
                ~(Y = r.indexOf(c || void 0)) || (Y = r.length);
                (K = r[Y - 1]) && K.nodeType == 8;
              )
                Y--;
              for (; Y < r.length; Y++)
                if ((K = r[Y]))
                  if (((r[Y] = null), V)) {
                    if (K == tt) break;
                  } else {
                    if (K.nodeType != 8) break;
                    K.data.startsWith("$s") && (tt = Tt((V = K)));
                  }
            }
            if (!V) {
              for (; c && c.nodeType == 8 && c.nextSibling;) c = c.nextSibling;
              V = c;
            }
            ((p = Tt((V = a.__c.__z || (a.__c.__z = V))))
              ? ((a.__e = V), (c = p))
              : (a.__e = c),
              (c = c && c.nextSibling));
          } else r && r.some(ct);
        else a.__e = l.__e;
        (a.__k || (a.__k = l.__k || []),
          (W && W.then) || Gt(a),
          Q.__e(W, a, l));
      }
    } else c = a.__e = he(l.__e, a, l, n, d, r, i, f, m, e);
    return ((p = Q.diffed) && p(a), c);
  }
  function Tt(e, a) {
    if (e && e.nodeType == 8 && e.data.startsWith("$s"))
      for (var l = 1; (e = e.nextSibling);) {
        if (e.nodeType == 8) {
          if (e.data.startsWith("$s")) l++;
          else if (e.data.startsWith("/$s") && !--l) return e;
        }
        a && a.push(e);
      }
  }
  function Gt(e) {
    e && (e.__c && (e.__c.__g |= 4), e.__k && e.__k.some(Gt));
  }
  function St(e, a, l) {
    for (var n = 0; n < l.length;) jt(l[n++], l[n++], l[n++]);
    (Q.__c && Q.__c(a, e),
      e.some(function (d) {
        try {
          ((e = d.__h),
            (d.__h = []),
            e.some(function (r) {
              r.call(d);
            }));
        } catch (r) {
          Q.__e(r, d.__v);
        }
      }));
  }
  function he(e, a, l, n, d, r, i, c, f, m) {
    var p,
      y,
      _,
      h,
      T,
      B,
      b,
      w,
      x = l.props || Lt,
      L = a.props,
      E = a.type;
    if (
      (E == "svg"
        ? (d = "http://www.w3.org/2000/svg")
        : E == "math"
          ? (d = "http://www.w3.org/1998/Math/MathML")
          : d || (d = "http://www.w3.org/1999/xhtml"),
      r)
    ) {
      for (p = 0; p < r.length; p++)
        if ((T = r[p]) && (E ? T.localName == E : T.nodeType == 3)) {
          ((e = T), (r[p] = null));
          break;
        }
    }
    if (!e) {
      if (((w = m.ownerDocument || document), !E)) return w.createTextNode(L);
      ((e = w.createElementNS(d, E, L.is ? L : m)),
        c && (Q.__m && Q.__m(a, r), (c = !1)),
        (r = null));
    }
    if (E) {
      if (
        ((m = (E == "template" && e.content) || e),
        (r =
          E == "textarea" && L.defaultValue != null
            ? null
            : r && Rt.call(m.childNodes)),
        !c && r)
      )
        for (x = {}, p = 0; p < e.attributes.length; p++)
          x[(T = e.attributes[p]).name] = T.value;
      for (p in x)
        ((T = x[p]),
          p == "dangerouslySetInnerHTML"
            ? (_ = T)
            : p == "children" ||
              p in L ||
              (p == "value" && "defaultValue" in L) ||
              (p == "checked" && "defaultChecked" in L) ||
              Mt(e, p, null, T, d));
      for (p in L)
        ((T = L[p]),
          p == "children"
            ? (h = T)
            : p == "dangerouslySetInnerHTML"
              ? (y = T)
              : p == "value"
                ? (B = T)
                : p == "checked"
                  ? (b = T)
                  : (c && typeof T != "function") ||
                    x[p] === T ||
                    Mt(e, p, T, x[p], d));
      (y
        ? (c ||
            (_ && (y.__html == _.__html || y.__html == e.innerHTML)) ||
            (e.innerHTML = y.__html),
          (a.__k = []))
        : (_ && (e.textContent = ""),
          (E == "foreignObject" ||
            (d == "http://www.w3.org/1998/Math/MathML" && le.test(E))) &&
            (d = "http://www.w3.org/1999/xhtml"),
          Xt(
            m,
            Ht(h) ? h : [h],
            a,
            l,
            n,
            d,
            r,
            i,
            r ? r[0] : l.__k && rt(l, 0),
            c,
            f,
          ),
          r && r.some(ct)),
        (c && E != "textarea") ||
          ((p = "value"),
          E == "progress" && B == null
            ? e.removeAttribute(p)
            : B == null ||
              (B === e[p] && (E != "progress" || B)) ||
              Mt(e, p, B, x[p], d),
          (p = "checked"),
          b != null && b != e[p] && Mt(e, p, b, x[p], d)));
    } else x === L || (c && e.data == L) || (e.data = L);
    return e;
  }
  function jt(e, a, l, n) {
    try {
      typeof e == "function"
        ? a
          ? (a.__x = e(a) || 1)
          : n &&
            (n = n.__c || n.__e) &&
            (a = n.__x) &&
            ((n.__x = null), typeof a == "function" ? a() : e(null))
        : (e.current = a);
    } catch (d) {
      Q.__e(d, l);
    }
  }
  function Ot(e, a, l) {
    var n, d, r, i;
    if (
      (Q.unmount && Q.unmount(e),
      !(n = e.ref) || (n.current && n.current != e.__e) || jt(n, null, a, e),
      (n = e.__c))
    ) {
      if (n.componentWillUnmount)
        try {
          n.componentWillUnmount();
        } catch (c) {
          Q.__e(c, a);
        }
      n.__P = n.__n = null;
    }
    if ((n = e.__k))
      for (i = 0; i < n.length; i++)
        n[i] && Ot(n[i], a, typeof e.type != "function" || (l && !e.props.__P));
    (!l &&
      (n = e.__c) &&
      (n = n.__z) &&
      (d = Tt(n, (r = []))) &&
      (n == e.__e && r.some(ct), ct(d), ct(n)),
      l || ct(e.__e),
      (e.__e = e.__c = e.__ = null));
  }
  function de(e, a, l) {
    return this.constructor(e, l);
  }
  function te(e, a) {
    var l, n, d, r;
    (Q.__ && Q.__(e, a),
      a.nodeType == 9 && (a = a.documentElement),
      (n = (l = e && 32 & e.__u) ? null : a.__k),
      (a.__k = bt(v, { children: [e] })),
      (d = []),
      (r = []),
      qt(
        a,
        a.__k,
        n || Lt,
        Lt,
        a.namespaceURI,
        n ? null : a.firstChild ? Rt.call(a.childNodes) : null,
        d,
        n ? n.__e : a.firstChild,
        l,
        r,
      ),
      St(d, a.__k, r),
      (a.__k.props.children = null));
  }
  ((Q = {
    __e: function (e, a, l, n) {
      for (var d, r, i; (a = a.__);)
        if ((d = a.__c) && !(1 & d.__g)) {
          d.__g |= 4;
          try {
            if (
              ((i = (r = d.constructor) && r.getDerivedStateFromError) &&
                d.setState(r.getDerivedStateFromError(e)),
              d.componentDidCatch && (d.componentDidCatch(e, n || {}), (i = 1)),
              i && 8 & d.__g)
            )
              return void (d.__g |= 2);
          } catch (c) {
            e = c;
          }
        }
      throw ((Bt = 0), e);
    },
  }),
    (Ut = 0),
    (ae = function (e) {
      return e != null && e.constructor === yt;
    }),
    (pt.prototype.setState = function (e, a) {
      var l = this.__s;
      ((l && l != this.state) || (l = this.__s = ht({}, this.state)),
        typeof e == "function" && (e = e(ht({}, l), this.props)),
        e && (ht(l, e), this.__v && (a && this.__k.push(a), Wt(this))));
    }),
    (pt.prototype.forceUpdate = function (e) {
      this.__v && ((this.__g |= 4), e && this.__h.push(e), Wt(this));
    }),
    (pt.prototype.render = v),
    (ot = []),
    (Bt = 0),
    (Jt = function (e, a) {
      return e.__v.__b - a.__v.__b;
    }),
    (Ct = Symbol()),
    (Yt = /(PointerCapture)$|Capture$/i),
    (Pt = 0),
    (At = {}),
    (ne = 0));
  function s(e, a) {
    return a === "true"
      ? !0
      : a === "false"
        ? !1
        : /^-?\d+(\.\d+)?$/.test(a)
          ? +a
          : a.split(".").reduce(function (l, n) {
              return l == null ? void 0 : l[n];
            }, e);
  }
  function o(e) {
    return e == null ? "" : String(e);
  }
  function M(e) {
    return !!e && e !== "false";
  }
