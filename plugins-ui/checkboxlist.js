/**
 * Module: CheckboxList
 * Original ID: 778134
 * Exports: CheckboxList
 */

(e, t, n) => {

    "use strict";
    var i = n(283673),
    o = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CheckboxList = void 0;
var a = i(n(684190)),
r = i(n(999944)),
s = i(n(126007)),
l = i(n(474653)),
c = i(n(690294)),
u = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    i = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var a,
        r,
        s = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  o(e)  &&  "function"  !=  typeof e) return s;
    if (a = t ? i : n) {

        if (a.has(e)) return a.get(e);
        a.set(e, s)
    }
for (var l in e) "default"  ! ==   l  &&  {
}.hasOwnProperty.call(e, l)  &&  ((r = (a = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, l))  &&  (r.get  ||  r.set) ? a(s, l, r) : s[l] = e[l]);
return s
}(e, t)
}(n(304883)),
d = n(538639),
p = n(941681),
h = n(746531),
f = n(359464);

function g(e, t, n) {

    return t = (0, l.default)(t),
    (0, s.default)(e, m() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function m() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (m = function() {

    return !!e
})()
}
n(782959);
var v = function(e) {

    var t = e.options,
    n = e.type,
    i = (0, u.useMemo)((function() {

        return t.map((function(e) {

            var t = e.optionName,
            i = e.sub,
            o = Object.keys(i).length,
            a = {

                marginTop: "24px"
            },
        r = 5,
        s = 5;
        return "small"   == =  n  &&  (r = 4, s = 6), o < r  &&  (a.width = 153.8 * o, a.display = "inline-flex", a.flexDirection = "column", s = 24 / o), u.default.createElement(d.Col, {

            style: a
        }, u.default.createElement("div", {

        className: "feedback-checkbox-group-title"
    }, t), u.default.createElement(d.Row, null, i  &&  i.map((function(e) {

    var t = e.optionCode,
    n = e.optionName;
    return u.default.createElement(d.Col, {

        span: s
    }, u.default.createElement(d.Checkbox, {

    className: "checkbox-list-checkbox",
    value: t
}, n))
}))))
}))
}), [t]);
return u.default.createElement(u.default.Fragment, null, i)
};
t.CheckboxList = function(e) {

    function t(e) {

        var n;
        return (0, a.default)(this, t),
        (n = g(this, t, [e])).onChange = function(e) {

            var t = n.state.value;
            n.setState({

                value: e.length > 3 ? t : e
            })
    },
n.state = {

    value: []
},
n
}
return (0, c.default)(t, e),
(0, r.default)(t, [{

        key: "getValue",
        value: function() {

            return this.state.value
        }
}, {

key: "isEmpty",
value: function() {

    return !!this.props.required  &&  0   == =  this.getValue().length
}
}, {

key: "render",
value: function() {

    var e = this.state.value,
    t = this.props,
    n = t.label,
    i = t.required,
    o = t.data,
    a = o.options,
    r = o.type;
    return u.default.createElement(h.FeedbackBlockWrapper, null, u.default.createElement("div", {

        className: "feedback-checkbox-list ".concat(this.context)
    }, u.default.createElement(f.FeedbackBlockLabel, {

    label: n,
    required: i
}), u.default.createElement(d.Row, null, u.default.createElement(d.Checkbox.Group, {

style: {

    width: "100%"
},
onChange: this.onChange,
value: e
}, u.default.createElement(v, {

options: a,
type: r
})))))
}
}])
}(p.FeedbackBlock)
}
