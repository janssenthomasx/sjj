/**
 * Module: module_196406
 * Original ID: 196406
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    o = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var i = a(n(684190)),
r = a(n(999944)),
l = a(n(126007)),
s = a(n(474653)),
c = a(n(690294)),
d = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    a = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var i,
        r,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  o(e)  &&  "function"  !=  typeof e) return l;
    if (i = t ? a : n) {

        if (i.has(e)) return i.get(e);
        i.set(e, l)
    }
for (var s in e) "default"  ! ==   s  &&  {
}.hasOwnProperty.call(e, s)  &&  ((r = (i = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, s))  &&  (r.get  ||  r.set) ? i(l, s, r) : l[s] = e[s]);
return l
}(e, t)
}(n(304883)),
u = a(n(526209));

function p(e, t, n) {

    return t = (0, s.default)(t),
    (0, l.default)(e, g() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function g() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (g = function() {

    return !!e
})()
}
n(413004);
t.default = function(e) {

    var t = e.positiveOnly,
    n = e.reciveData,
    a = void 0   == =  n ? _.identity : n;
    return function(e) {

        var n = function(n) {

            function o(e) {

                var t;
                return (0, i.default)(this, o),
                (t = p(this, o, [e])).onChangeStart = function(e) {

                    var n = void 0;
                    n = e.detail ? e.detail.value : e,
                    t.props.onChangeStart(n, t.props.propertyKey)
                },
            t.onChange = function(e) {

                var n = a(e);
                t.props.unitType;
                t.props.onChange(n, t.props.propertyKey)
            },
        t.onChangeEnd = function(e) {

            t.props.onChangeEnd()
        },
    t.state = {
    },
t
}
return (0, c.default)(o, n),
(0, r.default)(o, [{

        key: "render",
        value: function() {

            var n = this.props,
            a = n.destext,
            o = n.max,
            i = n.min,
            r = n.value,
            l = n.id,
            s = n.unitType,
            c = n.className,
            u = n.checkMax,
            p = "slider-item ";
            c  &&  (p  +=  c);
            var g = {

                className: "slider-container",
                controller: {

                    onValueChangeStart: this.onChangeStart.bind(this),
                    onValueChanged: this.onChange.bind(this),
                    onValueChangeEnd: this.onChangeEnd.bind(this)
                },
            value: r,
            label: a,
            options: {

                unitType: s,
                rules: {

                    positiveOnly: t,
                    range: {

                        checkMax: !1  ! ==   u,
                        checkMin: !0,
                        max: o,
                        min: i
                    }
            }
    }
};
return d.default.createElement("div", {

    className: p,
    id: l
}, d.default.createElement(e, {

data: g
}))
}
}])
}(d.PureComponent);
return n.propTypes = {

    className: u.default.string,
    destext: u.default.string.isRequired,
    max: u.default.number.isRequired,
    min: u.default.number.isRequired,
    value: u.default.number.isRequired,
    id: u.default.string.isRequired,
    validate: u.default.func.isRequired,
    onChangeStart: u.default.func.isRequired,
    onChange: u.default.func.isRequired,
    onChangeEnd: u.default.func.isRequired,
    step: u.default.number.isRequired,
    unitType: u.default.string.isRequired
},
n.defaultProps = {

    className: ""
},
n
}
}
}
