/**
 * Module: module_596755
 * Original ID: 596755
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = function(e) {

    var t;
    return (t = function(e) {

        (0, v.default)(n, e);
        var t = (0, h.default)(n);

        function n(e) {

            var r;
            (0, s.default)(this, n), (r = t.call(this, e)).onDown = function(e, t) {

                var n = t,
                a = r.props,
                o = a.draggableTrack,
                i = a.vertical,
                l = r.state.bounds,
                u = o  &&  r.positionGetValue  &&  r.positionGetValue(n)  ||  [],
                s = E.isEventFromHandle(e, r.handlesRefs);
                if (r.dragTrack = o  &&  l.length  >=  2  &&  !s  &&  !u.map((function(e, t) {

                    var n = !!t  ||  e  >=  l[t];
                    return t   == =  u.length - 1 ? e  <=  l[t] : n
                })).some((function(e) {

                return !e
            })), r.dragTrack) r.dragOffset = n, r.startBounds = (0, c.default)(l);
        else {

            if (s) {

                var f = E.getHandleCenterPosition(i, e.target);
                r.dragOffset = n - f, n = f
            } else r.dragOffset = 0;
        r.onStart(n)
    }
}, r.onMouseDown = function(e) {

if (0   == =  e.button) {

    r.removeDocumentEvents();
    var t = r.props.vertical,
    n = E.getMousePosition(t, e);
    r.onDown(e, n), r.addDocumentMouseEvents()
}
}, r.onTouchStart = function(e) {

if (!E.isNotTouchEvent(e)) {

    var t = r.props.vertical,
    n = E.getTouchPosition(t, e);
    r.onDown(e, n), r.addDocumentTouchEvents(), E.pauseEvent(e)
}
}, r.onFocus = function(e) {

var t = r.props,
n = t.onFocus,
a = t.vertical;
if (E.isEventFromHandle(e, r.handlesRefs)  &&  !r.dragTrack) {

    var o = E.getHandleCenterPosition(a, e.target);
    r.dragOffset = 0, r.onStart(o), E.pauseEvent(e), n  &&  n(e)
}
}, r.onBlur = function(e) {

var t = r.props.onBlur;
r.dragTrack  ||  r.onEnd(), t  &&  t(e)
}, r.onMouseUp = function() {

r.handlesRefs[r.prevMovedHandleIndex]  &&  r.handlesRefs[r.prevMovedHandleIndex].clickFocus()
}, r.onMouseMove = function(e) {

if (r.sliderRef) {

    var t = E.getMousePosition(r.props.vertical, e);
    r.onMove(e, t - r.dragOffset, r.dragTrack, r.startBounds)
} else r.onEnd()
}, r.onTouchMove = function(e) {

if (!E.isNotTouchEvent(e)  &&  r.sliderRef) {

    var t = E.getTouchPosition(r.props.vertical, e);
    r.onMove(e, t - r.dragOffset, r.dragTrack, r.startBounds)
} else r.onEnd()
}, r.onKeyDown = function(e) {

r.sliderRef  &&  E.isEventFromHandle(e, r.handlesRefs)  &&  r.onKeyboard(e)
}, r.onClickMarkLabel = function(e, t) {

e.stopPropagation(), r.onChange({

    value: t
}), r.setState({

value: t
}, (function() {

return r.onEnd(!0)
}))
}, r.saveSlider = function(e) {

r.sliderRef = e
};
var a = e.step,
o = e.max,
i = e.min,
l = !isFinite(o - i)  ||  (o - i) % a  ==  0;
return (0, b.default)(!a  ||  Math.floor(a)  ! ==   a  ||  l, "Slider[max] - Slider[min] (".concat(o - i, ") should be a multiple of Slider[step] (").concat(a, ")")), r.handlesRefs = {
}, r
}
return (0, f.default)(n, [{

        key: "componentDidMount",
        value: function() {

            this.document = this.sliderRef  &&  this.sliderRef.ownerDocument;
            var e = this.props,
            t = e.autoFocus,
            n = e.disabled;
            t  &&  !n  &&  this.focus()
        }
}, {

key: "componentWillUnmount",
value: function() {

    (0, d.default)((0, p.default)(n.prototype), "componentWillUnmount", this)  &&  (0, d.default)((0, p.default)(n.prototype), "componentWillUnmount", this).call(this), this.removeDocumentEvents()
}
}, {

key: "getSliderStart",
value: function() {

    var e = this.sliderRef,
    t = this.props,
    n = t.vertical,
    r = t.reverse,
    a = e.getBoundingClientRect();
    return n ? r ? a.bottom : a.top : window.pageXOffset + (r ? a.right : a.left)
}
}, {

key: "getSliderLength",
value: function() {

    var e = this.sliderRef;
    if (!e) return 0;
    var t = e.getBoundingClientRect();
    return this.props.vertical ? t.height : t.width
}
}, {

key: "addDocumentTouchEvents",
value: function() {

    this.onTouchMoveListener = (0, m.default)(this.document, "touchmove", this.onTouchMove), this.onTouchUpListener = (0, m.default)(this.document, "touchend", this.onEnd)
}
}, {

key: "addDocumentMouseEvents",
value: function() {

    this.onMouseMoveListener = (0, m.default)(this.document, "mousemove", this.onMouseMove), this.onMouseUpListener = (0, m.default)(this.document, "mouseup", this.onEnd)
}
}, {

key: "removeDocumentEvents",
value: function() {

    this.onTouchMoveListener  &&  this.onTouchMoveListener.remove(), this.onTouchUpListener  &&  this.onTouchUpListener.remove(), this.onMouseMoveListener  &&  this.onMouseMoveListener.remove(), this.onMouseUpListener  &&  this.onMouseUpListener.remove()
}
}, {

key: "focus",
value: function() {

    var e;
    this.props.disabled  ||  null   == =  (e = this.handlesRefs[0])  ||  void 0   == =  e  ||  e.focus()
}
}, {

key: "blur",
value: function() {

    var e = this;
    this.props.disabled  ||  Object.keys(this.handlesRefs).forEach((function(t) {

        var n, r;
        null   == =  (n = e.handlesRefs[t])  ||  void 0   == =  n  ||  null   == =  (r = n.blur)  ||  void 0   == =  r  ||  r.call(n)
    }))
}
}, {

key: "calcValue",
value: function(e) {

    var t = this.props,
    n = t.vertical,
    r = t.min,
    a = t.max,
    o = Math.abs(Math.max(e, 0) / this.getSliderLength());
    return n ? (1 - o) * (a - r) + r : o * (a - r) + r
}
}, {

key: "calcValueByPos",
value: function(e) {

    var t = (this.props.reverse ? -1 : 1) * (e - this.getSliderStart());
    return this.trimAlignValue(this.calcValue(t))
}
}, {

key: "calcOffset",
value: function(e) {

    var t = this.props,
    n = t.min,
    r = (e - n) / (t.max - n);
    return Math.max(0, 100 * r)
}
}, {

key: "saveHandle",
value: function(e, t) {

    this.handlesRefs[e] = t
}
}, {

key: "render",
value: function() {

    var e, t = this.props,
    r = t.prefixCls,
    a = t.className,
    o = t.marks,
    i = t.dots,
    c = t.step,
    s = t.included,
    f = t.disabled,
    v = t.vertical,
    h = t.reverse,
    m = t.min,
    b = t.max,
    C = t.children,
    E = t.maximumTrackStyle,
    _ = t.style,
    O = t.railStyle,
    P = t.dotStyle,
    M = t.activeDotStyle,
    S = (0, d.default)((0, p.default)(n.prototype), "render", this).call(this),
    N = S.tracks,
    D = S.handles,
    j = (0, g.default)(r, (e = {
    }, (0, u.default)(e, "".concat(r, "-with-marks"), Object.keys(o).length), (0, u.default)(e, "".concat(r, "-disabled"), f), (0, u.default)(e, "".concat(r, "-vertical"), v), (0, u.default)(e, a, a), e));
return y.default.createElement("div", {

    ref: this.saveSlider,
    className: j,
    onTouchStart: f ? x : this.onTouchStart,
    onMouseDown: f ? x : this.onMouseDown,
    onMouseUp: f ? x : this.onMouseUp,
    onKeyDown: f ? x : this.onKeyDown,
    onFocus: f ? x : this.onFocus,
    onBlur: f ? x : this.onBlur,
    style: _
}, y.default.createElement("div", {

className: "".concat(r, "-rail"),
style: (0, l.default)((0, l.default)({
}, E), O)
}), N, y.default.createElement(w.default, {

prefixCls: r,
vertical: v,
reverse: h,
marks: o,
dots: i,
step: c,
included: s,
lowerBound: this.getLowerBound(),
upperBound: this.getUpperBound(),
max: b,
min: m,
dotStyle: P,
activeDotStyle: M
}), D, y.default.createElement(k.default, {

className: "".concat(r, "-mark"),
onClickLabel: f ? x : this.onClickMarkLabel,
vertical: v,
marks: o,
included: s,
lowerBound: this.getLowerBound(),
upperBound: this.getUpperBound(),
max: b,
min: m,
reverse: h
}), C)
}
}]), n
}(e)).displayName = "ComponentEnhancer(".concat(e.displayName, ")"),
t.defaultProps = (0, l.default)((0, l.default)({
}, e.defaultProps), {
}, {

prefixCls: "rc-slider",
className: "",
min: 0,
max: 100,
step: 1,
marks: {
},
handle: function(e) {

    var t = e.index,
    n = (0, i.default)(e, ["index"]);
    return delete n.dragging, null   == =  n.value ? null : y.default.createElement(C.default, (0, o.default)({
    }, n, {

    key: t
}))
},
onBeforeChange: x,
onChange: x,
onAfterChange: x,
included: !0,
disabled: !1,
dots: !1,
vertical: !1,
reverse: !1,
trackStyle: [{
    }],
handleStyle: [{
    }],
railStyle: {
},
dotStyle: {
},
activeDotStyle: {
}
}),
t
};
var o = r(n(564919)),
i = r(n(103002)),
l = r(n(1244)),
u = r(n(446170)),
c = r(n(34197)),
s = r(n(929216)),
f = r(n(447006)),
d = r(n(937451)),
p = r(n(388795)),
v = r(n(556071)),
h = r(n(664245)),
y = r(n(304883)),
m = r(n(900930)),
g = r(n(166861)),
b = r(n(948284)),
w = r(n(960747)),
k = r(n(328218)),
C = r(n(222220)),
E = function(e, t) {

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

function x() {
}
}
