/**
 * Module: module_422773
 * Original ID: 422773
 */

(e, n, t) => {

    "use strict";
    var r = t(283673),
    a = t(194243);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.default = void 0;
var o = r(t(564919)),
i = r(t(929216)),
l = r(t(447006)),
c = r(t(556071)),
s = r(t(664245)),
u = function(e, n) {

    if ("function"  ==  typeof WeakMap) var t = new WeakMap,
    r = new WeakMap;
    return function(e, n) {

        if (!n  &&  e  &&  e.__esModule) return e;
        var o,
        i,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  a(e)  &&  "function"  !=  typeof e) return l;
    if (o = n ? r : t) {

        if (o.has(e)) return o.get(e);
        o.set(e, l)
    }
for (var c in e) "default"  ! ==   c  &&  {
}.hasOwnProperty.call(e, c)  &&  ((i = (o = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, c))  &&  (i.get  ||  i.set) ? o(l, c, i) : l[c] = e[c]);
return l
}(e, n)
}(t(304883)),
d = r(t(246912)),
f = t(187267),
p = t(608650);

function m(e) {

    return new Date(e).getTime()
}
var h = function(e) {

    (0, c.default)(t, e);
    var n = (0, s.default)(t);

    function t() {

        var e;
        return (0, i.default)(this, t),
        (e = n.apply(this, arguments)).syncTimer = function() {

            m(e.props.value)  >=  Date.now() ? e.startTimer() : e.stopTimer()
        },
    e.startTimer = function() {

        e.countdownId  ||  (e.countdownId = window.setInterval((function() {

            e.forceUpdate()
        }), 33.333333333333336))
},
e.stopTimer = function() {

    var n = e.props,
    t = n.onFinish,
    r = n.value;
    if (e.countdownId) {

        clearInterval(e.countdownId),
        e.countdownId = void 0;
        var a = m(r);
        t  &&  a < Date.now()  &&  t()
    }
},
e.formatCountdown = function(n, t) {

    var r = e.props.format;
    return (0, f.formatCountdown)(n, (0, o.default)((0, o.default)({
    }, t), {

    format: r
}))
},
e.valueRender = function(e) {

    return (0, p.cloneElement)(e, {

        title: void 0
    })
},
e
}
return (0, l.default)(t, [{

        key: "componentDidMount",
        value: function() {

            this.syncTimer()
        }
}, {

key: "componentDidUpdate",
value: function() {

    this.syncTimer()
}
}, {

key: "componentWillUnmount",
value: function() {

    this.stopTimer()
}
}, {

key: "render",
value: function() {

    return u.createElement(d.default, (0, o.default)({

        valueRender: this.valueRender
    }, this.props, {

    formatter: this.formatCountdown
}))
}
}]),
t
}(u.Component);
h.defaultProps = {

    format: "HH:mm:ss"
};
n.default = h
}
