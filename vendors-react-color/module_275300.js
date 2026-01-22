/**
 * Module: module_275300
 * Original ID: 275300
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0,
t.genCSSMotionList = k;
var o = r(n(564919)),
i = r(n(103002)),
l = r(n(1244)),
u = r(n(929216)),
c = r(n(447006)),
s = r(n(43994)),
f = r(n(556071)),
d = r(n(664245)),
p = r(n(446170)),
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
}(n(304883)),
h = r(n(259388)),
y = n(440459),
m = n(180006);
var g = ["component",
    "children",
    "onVisibleChanged",
    "onAllRemoved"],
b = ["status"],
w = ["eventProps",
    "visible",
    "children",
    "motionName",
    "motionAppear",
    "motionEnter",
    "motionLeave",
    "motionLeaveImmediately",
    "motionDeadline",
    "removeOnLeave",
    "leavedClassName",
    "onAppearPrepare",
    "onAppearStart",
    "onAppearActive",
    "onAppearEnd",
    "onEnterStart",
    "onEnterActive",
    "onEnterEnd",
    "onLeaveStart",
    "onLeaveActive",
    "onLeaveEnd"];

function k(e) {

    var t = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : h.default,
    n = function(e) {

        (0, f.default)(r, e);
        var n = (0, d.default)(r);

        function r() {

            var e;
            (0, u.default)(this, r);
            for (var t = arguments.length, a = new Array(t), o = 0; o < t; o++) a[o] = arguments[o];
            return e = n.call.apply(n, [this].concat(a)),
            (0, p.default)((0, s.default)(e), "state", {

                keyEntities: []
            }),
        (0, p.default)((0, s.default)(e), "removeKey", (function(t) {

            e.setState((function(e) {

                return {

                    keyEntities: e.keyEntities.map((function(e) {

                        return e.key  ! ==   t ? e : (0, l.default)((0, l.default)({
                        }, e), {
                    }, {

                    status: y.STATUS_REMOVED
                })
        }))
}
}), (function() {

0   == =  e.state.keyEntities.filter((function(e) {

    return e.status  ! ==   y.STATUS_REMOVED
})).length  &&  e.props.onAllRemoved  &&  e.props.onAllRemoved()
}))
})),
e
}
return (0, c.default)(r, [{

        key: "render",
        value: function() {

            var e = this,
            n = this.state.keyEntities,
            r = this.props,
            a = r.component,
            u = r.children,
            c = r.onVisibleChanged,
            s = (r.onAllRemoved, (0, i.default)(r, g)),
            f = a  ||  v.Fragment,
            d = {
            };
        return w.forEach((function(e) {

            d[e] = s[e], delete s[e]
        })), delete s.keys, v.createElement(f, s, n.map((function(n, r) {

        var a = n.status,
        s = (0, i.default)(n, b),
        f = a   == =  y.STATUS_ADD  ||  a   == =  y.STATUS_KEEP;
        return v.createElement(t, (0, o.default)({
        }, d, {

        key: s.key,
        visible: f,
        eventProps: s,
        onVisibleChanged: function(t) {

            null  ==  c  ||  c(t, {

                key: s.key
            }), t  ||  e.removeKey(s.key)
    }
}), (function(e, t) {

return u((0, l.default)((0, l.default)({
}, e), {
}, {

index: r
}), t)
}))
})))
}
}], [{

key: "getDerivedStateFromProps",
value: function(e, t) {

    var n = e.keys,
    r = t.keyEntities,
    a = (0, y.parseKeys)(n);
    return {

        keyEntities: (0, y.diffKeys)(r, a).filter((function(e) {

            var t = r.find((function(t) {

                var n = t.key;
                return e.key   == =  n
            }));
        return !t  ||  t.status  ! ==   y.STATUS_REMOVED  ||  e.status  ! ==   y.STATUS_REMOVE
    }))
}
}
}]),
r
}(v.Component);
return (0, p.default)(n, "defaultProps", {

    component: "div"
}),
n
}
t.default = k(m.supportTransition)
}
