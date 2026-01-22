/**
 * Module: module_450455
 * Original ID: 450455
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = r(n(1244)),
i = r(n(929216)),
l = r(n(447006)),
u = r(n(556071)),
c = r(n(664245)),
s = r(n(304883)),
f = r(n(948284)),
d = r(n(856619)),
p = r(n(596755)),
v = function(e, t) {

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
var h = function(e) {

    (0, u.default)(n, e);
    var t = (0, c.default)(n);

    function n(e) {

        var r;
        (0, i.default)(this, n),
        (r = t.call(this, e)).positionGetValue = function(e) {

            return []
        },
    r.onEnd = function(e) {

        var t = r.state.dragging;
        r.removeDocumentEvents(),
        (t  ||  e)  &&  r.props.onAfterChange(r.getValue()),
        r.setState({

            dragging: !1
        })
};
var a = void 0  ! ==   e.defaultValue ? e.defaultValue : e.min,
o = void 0  ! ==   e.value ? e.value : a;
return r.state = {

    value: r.trimAlignValue(o),
    dragging: !1
},
(0, f.default)(!("minimumTrackStyle" in e), "minimumTrackStyle will be deprecated, please use trackStyle instead."),
(0, f.default)(!("maximumTrackStyle" in e), "maximumTrackStyle will be deprecated, please use railStyle instead."),
r
}
return (0, l.default)(n, [{

        key: "calcValueByPos",
        value: function(e) {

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

    var n = this.props,
    r = n.min,
    a = n.max,
    o = n.value,
    i = n.onChange;
    if ("min" in this.props  ||  "max" in this.props) {

        var l = void 0  ! ==   o ? o : t.value,
        u = this.trimAlignValue(l, this.props);
        u  ! ==   t.value  &&  (this.setState({

            value: u
        }), r   == =  e.min  &&  a   == =  e.max  ||  !v.isValueOutOfRange(l, this.props)  ||  i(u))
}
}
}, {

key: "onChange",
value: function(e) {

    var t = this.props,
    n = !("value" in t),
    r = e.value > this.props.max ? (0, o.default)((0, o.default)({
    }, e), {
}, {

value: this.props.max
}) : e;
n  &&  this.setState(r);
var a = r.value;
t.onChange(a)
}
}, {

key: "onStart",
value: function(e) {

    this.setState({

        dragging: !0
    });
var t = this.props,
n = this.getValue();
t.onBeforeChange(n);
var r = this.calcValueByPos(e);
this.startValue = r, this.startPosition = e, r  ! ==   n  &&  (this.prevMovedHandleIndex = 0, this.onChange({

    value: r
}))
}
}, {

key: "onMove",
value: function(e, t) {

    v.pauseEvent(e);
    var n = this.state.value,
    r = this.calcValueByPos(t);
    r  ! ==   n  &&  this.onChange({

        value: r
    })
}
}, {

key: "onKeyboard",
value: function(e) {

    var t = this.props,
    n = t.reverse,
    r = t.vertical,
    a = v.getKeyboardValueMutator(e, r, n);
    if (a) {

        v.pauseEvent(e);
        var o = this.state.value,
        i = a(o, this.props),
        l = this.trimAlignValue(i);
        if (l   == =  o) return;
        this.onChange({

            value: l
        }), this.props.onAfterChange(l), this.onEnd()
}
}
}, {

key: "getValue",
value: function() {

    return this.state.value
}
}, {

key: "getLowerBound",
value: function() {

    var e = this.props.startPoint  ||  this.props.min;
    return this.state.value > e ? e : this.state.value
}
}, {

key: "getUpperBound",
value: function() {

    return this.state.value < this.props.startPoint ? this.props.startPoint : this.state.value
}
}, {

key: "trimAlignValue",
value: function(e) {

    var t = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : {
    };
if (null   == =  e) return null;
var n = (0, o.default)((0, o.default)({
}, this.props), t),
r = v.ensureValueInRange(e, n);
return v.ensureValuePrecision(r, n)
}
}, {

key: "render",
value: function() {

    var e = this,
    t = this.props,
    n = t.prefixCls,
    r = t.vertical,
    a = t.included,
    i = t.disabled,
    l = t.minimumTrackStyle,
    u = t.trackStyle,
    c = t.handleStyle,
    f = t.tabIndex,
    p = t.ariaLabelForHandle,
    v = t.ariaLabelledByForHandle,
    h = t.ariaValueTextFormatterForHandle,
    y = t.min,
    m = t.max,
    g = t.startPoint,
    b = t.reverse,
    w = t.handle,
    k = this.state,
    C = k.value,
    E = k.dragging,
    x = this.calcOffset(C),
    _ = w({

        className: "".concat(n, "-handle"),
        prefixCls: n,
        vertical: r,
        offset: x,
        value: C,
        dragging: E,
        disabled: i,
        min: y,
        max: m,
        reverse: b,
        index: 0,
        tabIndex: f,
        ariaLabel: p,
        ariaLabelledBy: v,
        ariaValueTextFormatter: h,
        style: c[0]  ||  c,
        ref: function(t) {

            return e.saveHandle(0, t)
        }
}),
O = void 0  ! ==   g ? this.calcOffset(g) : 0,
P = u[0]  ||  u;
return {

    tracks: s.default.createElement(d.default, {

        className: "".concat(n, "-track"),
        vertical: r,
        included: a,
        offset: O,
        reverse: b,
        length: x - O,
        style: (0, o.default)((0, o.default)({
        }, l), P)
}),
handles: _
}
}
}]),
n
}(s.default.Component);
t.default = (0, p.default)(h)
}
