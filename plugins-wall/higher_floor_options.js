/**
 * Module: HIGHER_FLOOR_OPTIONS
 * Original ID: 64408
 * Exports: LOWER_FLOOR_OPTIONS, HIGHER_FLOOR_OPTIONS
 */

(e, t, n) => {

    "use strict";
    var i = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = t.LOWER_FLOOR_OPTIONS = t.HIGHER_FLOOR_OPTIONS = void 0;
var o = i(n(416996)),
r = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    i = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var o,
        r,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  a(e)  &&  "function"  !=  typeof e) return l;
    if (o = t ? i : n) {

        if (o.has(e)) return o.get(e);
        o.set(e, l)
    }
for (var s in e) "default"  ! ==   s  &&  {
}.hasOwnProperty.call(e, s)  &&  ((r = (o = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, s))  &&  (r.get  ||  r.set) ? o(l, s, r) : l[s] = e[s]);
return l
}(e, t)
}(n(304883)),
l = n(500992),
s = n(220642);
var c = t.HIGHER_FLOOR_OPTIONS = [{

        code: 7,
        name: "7"
    },
{

    code: 6,
    name: "6"
},
{

    code: 5,
    name: "5"
},
{

    code: 4,
    name: "4"
},
{

    code: 3,
    name: "3"
},
{

    code: 2,
    name: "2"
},
{

    code: 1,
    name: "1"
}],
u = t.LOWER_FLOOR_OPTIONS = [{

        code: 1,
        name: "1"
    },
{

    code: -1,
    name: "-1"
},
{

    code: -2,
    name: "-2"
},
{

    code: -3,
    name: "-3"
}],
d = function() {

    LiveHint.hide(),
    LiveHint.show(ResourceManager.getString("plugin_cadunderlay_mld_livehint_deselect_card"), 3e3, void 0, {

        canclose: !0,
        status: LiveHint.statusEnum.warning
    })
};
t.default = function(e) {

    var t = e.highestFloor,
    n = e.setHighestFloor,
    i = e.lowestFloor,
    a = e.setLowestFloor,
    p = e.selectedCardsNum,
    g = (0, r.useState)(t),
    h = (0, o.default)(g, 2),
    f = h[0],
    m = h[1],
    v = (0, r.useState)(i),
    y = (0, o.default)(v, 2),
    A = y[0],
    C = y[1],
    S = function(e, t) {

        return t - e + (e < 0 ? 0 : 1)  >=  p
    };
return r.default.createElement("div", {

    className: "match-layer-layer-select"
}, r.default.createElement("div", {

className: "select-layer lowest"
}, r.default.createElement("span", null, ResourceManager.getString("plugin_cadunderlay_mld_lowest_floor")), r.default.createElement(l.Select, {

disabled: e.isDisabled,
className: "select ".concat(e.isDisabled ? "disabled-cursor" : ""),
dropdownClassName: "select-dropdown",
defaultValue: A,
validOptions: {

    valid: !0
},
onChange: function(e) {

    return n = Number(e), void(S(n, t) ? (LiveHint.hide(), a(n)) : (a(i), C(Math.random()), setTimeout((function() {

        C(i), d()
    }), 0)));
var n
},
onClose: function(e) {

    return console.log(e)
},
bindSelf: !0
}, u.map((function(e) {

var t = s.Util.floorNumberToName(e.code);
return r.default.createElement(l.Option, {

    key: e.code,
    value: e.code,
    title: t
}, t)
})))), r.default.createElement("div", {

className: "select-layer highest"
}, r.default.createElement("span", null, ResourceManager.getString("plugin_cadunderlay_matchlayrdialog_highest_floor")), r.default.createElement(l.Select, {

disabled: e.isDisabled,
className: "select",
dropdownClassName: "select-dropdown",
defaultValue: f,
validOptions: {

    valid: !0
},
onChange: function(e) {

    return a = Number(e), void(S(i, a) ? (LiveHint.hide(), n(a)) : (n(t), m(Math.random()), setTimeout((function() {

        m(t), d()
    }), 0)));
var a
},
onClose: function(e) {

    return console.log(e)
},
bindSelf: !0
}, c.map((function(e) {

var t = s.Util.floorNumberToName(e.code);
return r.default.createElement(l.Option, {

    key: e.code,
    value: e.code,
    title: t
}, t)
})))))
}
}
