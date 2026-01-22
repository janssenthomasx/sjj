/**
 * Module: module_44041
 * Original ID: 44041
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = r(n(446170)),
i = r(n(1244)),
l = r(n(34197)),
u = r(n(929216)),
c = r(n(447006)),
s = r(n(556071)),
f = r(n(664245)),
d = r(n(304883)),
p = r(n(166861)),
v = r(n(856619)),
h = r(n(596755)),
y = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    r = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var o,
        i,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  a(e)  &&  "function"  !=  typeof e) return l;
    if (o = t ? r : n) {

        if (o.has(e)) return o.get(e);
        o.set(e, l)
    }
for (var u in e) "default"  ! ==   u  &&  {
}.hasOwnProperty.call(e, u)  &&  ((i = (o = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, u))  &&  (i.get  ||  i.set) ? o(l, u, i) : l[u] = e[u]);
return l
}(e, t)
}(n(335293));
var m = function(e) {

    var t = e.value,
    n = e.handle,
    r = e.bounds,
    a = e.props,
    o = a.allowCross,
    i = a.pushable,
    l = Number(i),
    u = y.ensureValueInRange(t, a),
    c = u;
    return o  ||  null  ==  n  ||  void 0   == =  r  ||  (n > 0  &&  u  <=  r[n - 1] + l  &&  (c = r[n - 1] + l), n < r.length - 1  &&  u  >=  r[n + 1] - l  &&  (c = r[n + 1] - l)),
    y.ensureValuePrecision(c, a)
},
g = function(e) {

    (0, s.default)(n, e);
    var t = (0, f.default)(n);

    function n(e) {

        var r;
        (0, u.default)(this, n),
        (r = t.call(this, e)).positionGetValue = function(e) {

            var t = r.getValue(),
            n = r.calcValueByPos(e),
            a = r.getClosestBound(n),
            o = r.getBoundNeedMoving(n, a);
            if (n   == =  t[o]) return null;
            var i = (0, l.default)(t);
            return i[o] = n,
            i
        },
    r.onEnd = function(e) {

        var t = r.state.handle;
        r.removeDocumentEvents(),
        t  ||  (r.dragTrack = !1),
        (null  ! ==   t  ||  e)  &&  r.props.onAfterChange(r.getValue()),
        r.setState({

            handle: null
        })
};
var a = e.count,
o = e.min,
i = e.max,
c = Array.apply(void 0, (0, l.default)(Array(a + 1))).map((function() {

    return o
})),
s = "defaultValue" in e ? e.defaultValue : c,
f = (void 0  ! ==   e.value ? e.value : s).map((function(t, n) {

    return m({

        value: t,
        handle: n,
        props: e
    })
})),
d = f[0]   == =  i ? 0 : f.length - 1;
return r.state = {

    handle: null,
    recent: d,
    bounds: f
},
r
}
return (0, c.default)(n, [{

        key: "calcValueByPos",
        value: function(e) {

            return 0
        }
}, {

key: "getSliderLength",
value: function() {

    return 0
}
}, {

key: "calcOffset",
value: function(e) {

    return 0
}
}, {

key: "saveHandle",
value: function(e, t) {
}
}, {

key: "removeDocumentEvents",
value: function() {
}
}, {

key: "componentDidUpdate",
value: function(e, t) {

    var n = this,
    r = this.props,
    a = r.onChange,
    o = r.value,
    i = r.min,
    l = r.max;
    if (("min" in this.props  ||  "max" in this.props)  &&  (i  ! ==   e.min  ||  l  ! ==   e.max)) {

        var u = o  ||  t.bounds;
        if (u.some((function(e) {

            return y.isValueOutOfRange(e, n.props)
        }))) a(u.map((function(e) {

        return y.ensureValueInRange(e, n.props)
    })))
}
}
}, {

key: "onChange",
value: function(e) {

    var t = this.props;
    if (!("value" in t)) this.setState(e);
    else {

        var n = {
        };
    ["handle", "recent"].forEach((function(t) {

        void 0  ! ==   e[t]  &&  (n[t] = e[t])
    })), Object.keys(n).length  &&  this.setState(n)
}
var r = (0, i.default)((0, i.default)({
}, this.state), e).bounds;
t.onChange(r)
}
}, {

key: "onStart",
value: function(e) {

    var t = this.props,
    n = this.state,
    r = this.getValue();
    t.onBeforeChange(r);
    var a = this.calcValueByPos(e);
    this.startValue = a, this.startPosition = e;
    var o = this.getClosestBound(a);
    if (this.prevMovedHandleIndex = this.getBoundNeedMoving(a, o), this.setState({

        handle: this.prevMovedHandleIndex,
        recent: this.prevMovedHandleIndex
    }), a  ! ==   r[this.prevMovedHandleIndex]) {

    var i = (0, l.default)(n.bounds);
    i[this.prevMovedHandleIndex] = a, this.onChange({

        bounds: i
    })
}
}
}, {

key: "onMove",
value: function(e, t, n, r) {

    y.pauseEvent(e);
    var a = this.state,
    o = this.props,
    i = o.max  ||  100,
    u = o.min  ||  0;
    if (n) {

        var c = o.vertical ? -t : t;
        c = o.reverse ? -c : c;
        var s = i - Math.max.apply(Math, (0, l.default)(r)),
        f = u - Math.min.apply(Math, (0, l.default)(r)),
        d = Math.min(Math.max(c / (this.getSliderLength() / (i - u)), f), s),
        p = r.map((function(e) {

            return Math.floor(Math.max(Math.min(e + d, i), u))
        }));
    a.bounds.map((function(e, t) {

        return e   == =  p[t]
    })).some((function(e) {

    return !e
}))  &&  this.onChange({

bounds: p
})
} else {

var v = this.calcValueByPos(t);
v  ! ==   a.bounds[a.handle]  &&  this.moveTo(v)
}
}
}, {

key: "onKeyboard",
value: function(e) {

    var t = this.props,
    n = t.reverse,
    r = t.vertical,
    a = y.getKeyboardValueMutator(e, r, n);
    if (a) {

        y.pauseEvent(e);
        var o = this.state,
        i = this.props,
        l = o.bounds,
        u = o.handle,
        c = l[null   == =  u ? o.recent : u],
        s = a(c, i),
        f = m({

            value: s,
            handle: u,
            bounds: o.bounds,
            props: i
        });
    if (f   == =  c) return;
    this.moveTo(f, !0)
}
}
}, {

key: "getValue",
value: function() {

    return this.state.bounds
}
}, {

key: "getClosestBound",
value: function(e) {

    for (var t = this.state.bounds, n = 0, r = 1; r < t.length - 1; r  +=  1) e  >=  t[r]  &&  (n = r);
    return Math.abs(t[n + 1] - e) < Math.abs(t[n] - e)  &&  (n  +=  1), n
}
}, {

key: "getBoundNeedMoving",
value: function(e, t) {

    var n = this.state,
    r = n.bounds,
    a = n.recent,
    o = t,
    i = r[t + 1]   == =  r[t];
    return i  &&  r[a]   == =  r[t]  &&  (o = a), i  &&  e  ! ==   r[t + 1]  &&  (o = e < r[t + 1] ? t : t + 1), o
}
}, {

key: "getLowerBound",
value: function() {

    return this.state.bounds[0]
}
}, {

key: "getUpperBound",
value: function() {

    var e = this.state.bounds;
    return e[e.length - 1]
}
}, {

key: "getPoints",
value: function() {

    var e = this.props,
    t = e.marks,
    n = e.step,
    r = e.min,
    a = e.max,
    o = this.internalPointsCache;
    if (!o  ||  o.marks  ! ==   t  ||  o.step  ! ==   n) {

        var l = (0, i.default)({
        }, t);
    if (null  ! ==   n)
    for (var u = r; u  <=  a; u  +=  n) l[u] = u;
    var c = Object.keys(l).map(parseFloat);
    c.sort((function(e, t) {

        return e - t
    })), this.internalPointsCache = {

    marks: t,
    step: n,
    points: c
}
}
return this.internalPointsCache.points
}
}, {

key: "moveTo",
value: function(e, t) {

    var n = this,
    r = this.state,
    a = this.props,
    o = (0, l.default)(r.bounds),
    i = null   == =  r.handle ? r.recent : r.handle;
    o[i] = e;
    var u = i;
    !1  ! ==   a.pushable ? this.pushSurroundingHandles(o, u) : a.allowCross  &&  (o.sort((function(e, t) {

        return e - t
    })), u = o.indexOf(e)), this.onChange({

    recent: u,
    handle: u,
    bounds: o
}), t  &&  (this.props.onAfterChange(o), this.setState({
}, (function() {

n.handlesRefs[u].focus()
})), this.onEnd())
}
}, {

key: "pushSurroundingHandles",
value: function(e, t) {

    var n = e[t],
    r = this.props.pushable,
    a = Number(r),
    o = 0;
    if (e[t + 1] - n < a  &&  (o = 1), n - e[t - 1] < a  &&  (o = -1), 0  ! ==   o) {

        var i = t + o,
        l = o * (e[i] - n);
        this.pushHandle(e, i, o, a - l)  ||  (e[t] = e[i] - o * a)
    }
}
}, {

key: "pushHandle",
value: function(e, t, n, r) {

    for (var a = e[t], o = e[t]; n * (o - a) < r;) {

        if (!this.pushHandleOnePoint(e, t, n)) return e[t] = a, !1;
        o = e[t]
    }
return !0
}
}, {

key: "pushHandleOnePoint",
value: function(e, t, n) {

    var r = this.getPoints(),
    a = r.indexOf(e[t]) + n;
    if (a  >=  r.length  ||  a < 0) return !1;
    var o = t + n,
    i = r[a],
    l = this.props.pushable,
    u = Number(l),
    c = n * (e[o] - i);
    return !!this.pushHandle(e, o, n, u - c)  &&  (e[t] = i, !0)
}
}, {

key: "trimAlignValue",
value: function(e) {

    var t = this.state,
    n = t.handle,
    r = t.bounds;
    return m({

        value: e,
        handle: n,
        bounds: r,
        props: this.props
    })
}
}, {

key: "render",
value: function() {

    var e = this,
    t = this.state,
    n = t.handle,
    r = t.bounds,
    a = this.props,
    i = a.prefixCls,
    l = a.vertical,
    u = a.included,
    c = a.disabled,
    s = a.min,
    f = a.max,
    h = a.reverse,
    y = a.handle,
    m = a.trackStyle,
    g = a.handleStyle,
    b = a.tabIndex,
    w = a.ariaLabelGroupForHandles,
    k = a.ariaLabelledByGroupForHandles,
    C = a.ariaValueTextFormatterGroupForHandles,
    E = r.map((function(t) {

        return e.calcOffset(t)
    })),
x = "".concat(i, "-handle"),
_ = r.map((function(t, r) {

    var a, u = b[r]  ||  0;
    (c  ||  null   == =  b[r])  &&  (u = null);
    var d = n   == =  r;
    return y({

        className: (0, p.default)((a = {
        }, (0, o.default)(a, x, !0), (0, o.default)(a, "".concat(x, "-").concat(r + 1), !0), (0, o.default)(a, "".concat(x, "-dragging"), d), a)),
    prefixCls: i,
    vertical: l,
    dragging: d,
    offset: E[r],
    value: t,
    index: r,
    tabIndex: u,
    min: s,
    max: f,
    reverse: h,
    disabled: c,
    style: g[r],
    ref: function(t) {

        return e.saveHandle(r, t)
    },
ariaLabel: w[r],
ariaLabelledBy: k[r],
ariaValueTextFormatter: C[r]
})
}));
return {

    tracks: r.slice(0, -1).map((function(e, t) {

        var n, r = t + 1,
        a = (0, p.default)((n = {
        }, (0, o.default)(n, "".concat(i, "-track"), !0), (0, o.default)(n, "".concat(i, "-track-").concat(r), !0), n));
    return d.default.createElement(v.default, {

        className: a,
        vertical: l,
        reverse: h,
        included: u,
        offset: E[r - 1],
        length: E[r] - E[r - 1],
        style: m[t],
        key: r
    })
})),
handles: _
}
}
}], [{

key: "getDerivedStateFromProps",
value: function(e, t) {

    if (!("value" in e  ||  "min" in e  ||  "max" in e)) return null;
    var n = e.value  ||  t.bounds,
    r = n.map((function(n, r) {

        return m({

            value: n,
            handle: r,
            bounds: t.bounds,
            props: e
        })
}));
if (t.bounds.length   == =  r.length) {

    if (r.every((function(e, n) {

        return e   == =  t.bounds[n]
    }))) return null
} else r = n.map((function(t, n) {

return m({

    value: t,
    handle: n,
    props: e
})
}));
return (0, i.default)((0, i.default)({
}, t), {
}, {

bounds: r
})
}
}]),
n
}(d.default.Component);
g.displayName = "Range",
g.defaultProps = {

    count: 1,
    allowCross: !0,
    pushable: !1,
    draggableTrack: !1,
    tabIndex: [],
    ariaLabelGroupForHandles: [],
    ariaLabelledByGroupForHandles: [],
    ariaValueTextFormatterGroupForHandles: []
};
t.default = (0, h.default)(g)
}
