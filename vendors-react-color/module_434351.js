/**
 * Module: module_434351
 * Original ID: 434351
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = r(n(929216)),
i = r(n(447006)),
l = r(n(556071)),
u = r(n(664245)),
c = r(n(56484)),
s = function(e, t) {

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
f = r(n(586196));
var d = {

    bottomRight: {

        points: ["tl",
            "br"],
        offset: [0,
            4],
        overflow: {

            adjustX: 0,
            adjustY: 1
        }
},
bottomLeft: {

    points: ["tr",
        "bl"],
    offset: [0,
        4],
    overflow: {

        adjustX: 0,
        adjustY: 1
    }
},
topRight: {

    points: ["bl",
        "tr"],
    offset: [0,
        -4],
    overflow: {

        adjustX: 0,
        adjustY: 1
    }
},
topLeft: {

    points: ["br",
        "tl"],
    offset: [0,
        -4],
    overflow: {

        adjustX: 0,
        adjustY: 1
    }
}
},
p = function(e) {

    (0, l.default)(n, e);
    var t = (0, u.default)(n);

    function n() {

        var e;
        return (0, o.default)(this, n),
        (e = t.apply(this, arguments)).getDropdownPrefix = function() {

            return "".concat(e.props.prefixCls, "-dropdown")
        },
    e.getDropdownElement = function() {

        var t = e.props.options;
        return s.createElement(f.default, {

            prefixCls: e.getDropdownPrefix(),
            options: t
        })
},
e.getDropDownPlacement = function() {

    var t = e.props,
    n = t.placement;
    return "rtl"   == =  t.direction ? "top"   == =  n ? "topLeft" : "bottomLeft" : "top"   == =  n ? "topRight" : "bottomRight"
},
e
}
return (0, i.default)(n, [{

        key: "render",
        value: function() {

            var e = this.props,
            t = e.children,
            n = e.visible,
            r = e.transitionName,
            a = e.getPopupContainer,
            o = this.getDropdownElement();
            return s.createElement(c.default, {

                prefixCls: this.getDropdownPrefix(),
                popupVisible: n,
                popup: o,
                popupPlacement: this.getDropDownPlacement(),
                popupTransitionName: r,
                builtinPlacements: d,
                getPopupContainer: a
            }, t)
    }
}]),
n
}(s.Component);
t.default = p
}
