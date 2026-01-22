/**
 * Module: module_959342
 * Original ID: 959342
 */

(e, t, a) => {

    "use strict";
    var n = a(283673),
    r = a(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = n(a(684190)),
i = n(a(999944)),
l = n(a(126007)),
c = n(a(474653)),
s = n(a(690294)),
u = function(e, t) {

    if ("function"  ==  typeof WeakMap) var a = new WeakMap,
    n = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var o,
        i,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  r(e)  &&  "function"  !=  typeof e) return l;
    if (o = t ? n : a) {

        if (o.has(e)) return o.get(e);
        o.set(e, l)
    }
for (var c in e) "default"  ! ==   c  &&  {
}.hasOwnProperty.call(e, c)  &&  ((i = (o = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, c))  &&  (i.get  ||  i.set) ? o(l, c, i) : l[c] = e[c]);
return l
}(e, t)
}(a(304883));
a(603602);
var d = n(a(129243));

function p(e, t, a) {

    return t = (0, c.default)(t),
    (0, l.default)(e, f() ? Reflect.construct(t, a  ||  [], (0, c.default)(e).constructor) : t.apply(e, a))
}

function f() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (f = function() {

    return !!e
})()
}
var m = function(e) {

    function t(e) {

        var a;
        (0, o.default)(this, t),
        (a = p(this, t, [e]))._onClick = function(e) {

            e.stopPropagation();
            var t = a.props.userData;
            a.props.clickNotify(t)
        },
    a.setSelectState_ = function(e) {

        a.setState({

            selected: e
        })
};
var n = e.initialSelected;
return a.state = {

    selected: n
},
a
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "render",
        value: function() {

            var e = this.props.picInfo,
            t = this.state.selected;
            return u.default.createElement("div", {

                className: "pictureItem",
                onClick: this._onClick
            }, u.default.createElement(d.default, {

            className: "img ".concat(t ? "selected" : ""),
            src: e.url
        }))
}
}])
}(u.Component);
t.default = m
}
