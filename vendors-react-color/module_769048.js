/**
 * Module: module_769048
 * Original ID: 769048
 */

(e, t, n) => {

    var r = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = function(e) {

    var t;
    return (t = function(t) {

        (0, s.default)(r, t);
        var n = (0, f.default)(r);

        function r() {

            var e;
            return (0, u.default)(this, r), (e = n.apply(this, arguments)).state = {

                visibles: {
                }
        }, e.handleTooltipVisibleChange = function(t, n) {

        e.setState((function(e) {

            return {

                visibles: (0, l.default)((0, l.default)({
                }, e.visibles), {
            }, (0, i.default)({
        }, t, n))
}
}))
}, e.handleWithTooltip = function(t) {

var n, r = t.value,
i = t.dragging,
u = t.index,
c = t.disabled,
s = (0, o.default)(t, ["value", "dragging", "index", "disabled"]),
f = e.props,
h = f.tipFormatter,
y = f.tipProps,
m = f.handleStyle,
g = f.getTooltipContainer,
b = y.prefixCls,
w = void 0   == =  b ? "rc-slider-tooltip" : b,
k = y.overlay,
C = void 0   == =  k ? h(r) : k,
E = y.placement,
x = void 0   == =  E ? "top" : E,
_ = y.visible,
O = void 0  ! ==   _  &&  _,
P = (0, o.default)(y, ["prefixCls", "overlay", "placement", "visible"]);
return n = Array.isArray(m) ? m[u]  ||  m[0] : m, d.default.createElement(p.default, (0, a.default)({
}, P, {

getTooltipContainer: g,
prefixCls: w,
overlay: C,
placement: x,
visible: !c  &&  (e.state.visibles[u]  ||  i)  ||  O,
key: u
}), d.default.createElement(v.default, (0, a.default)({
}, s, {

style: (0, l.default)({
}, n),
value: r,
onMouseEnter: function() {

    return e.handleTooltipVisibleChange(u, !0)
},
onMouseLeave: function() {

    return e.handleTooltipVisibleChange(u, !1)
}
})))
}, e
}
return (0, c.default)(r, [{

        key: "render",
        value: function() {

            return d.default.createElement(e, (0, a.default)({
            }, this.props, {

            handle: this.handleWithTooltip
        }))
}
}]), r
}(d.default.Component)).defaultProps = {

tipFormatter: function(e) {

    return e
},
handleStyle: [{
    }],
tipProps: {
},
getTooltipContainer: function(e) {

    return e.parentNode
}
},
t
};
var a = r(n(564919)),
o = r(n(103002)),
i = r(n(446170)),
l = r(n(1244)),
u = r(n(929216)),
c = r(n(447006)),
s = r(n(556071)),
f = r(n(664245)),
d = r(n(304883)),
p = r(n(700644)),
v = r(n(222220))
}
