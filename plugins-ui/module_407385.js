/**
 * Module: module_407385
 * Original ID: 407385
 */

(e, t, n) => {

    "use strict";
    var i = n(283673),
    o = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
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
d = (i(n(526209)), i(n(595880))),
p = i(n(383383)),
h = (n(579490), i(n(753130)));

function f(e, t, n) {

    return t = (0, l.default)(t),
    (0, s.default)(e, g() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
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
t.default = function(e) {

    function t(e) {

        var n;
        return (0, a.default)(this, t),
        (n = f(this, t, [e])).signalHook = new HSCore.Util.SignalHook(n),
        n._onSelectedItem = n._onSelectedItem.bind(n),
        n
    }
return (0, c.default)(t, e),
(0, r.default)(t, [{

        key: "componentDidMount",
        value: function() {

            var e = this;
            this.signalHook.listen(h.default.signalAddGroup, (function(t) {

                e._onSelectedItem(t.data.fid, t.data.seekId)
            }))
    }
}, {

key: "componentDidUpdate",
value: function() {
}
}, {

key: "componentWillUnmount",
value: function() {

    this.signalHook.unlistenAll()
}
}, {

key: "_onSelectedItem",
value: function(e, t, n) {

    var i = this;
    (n  ||  (n = $(this.refs.allGroup).find("li:last-child")), n.parent(".allGroup").find(".radio_input_checked"))  &&  n.parent(".allGroup").find(".radio_input_checked").removeClass(" radio_input_checked");
    n.find(".radio_input").addClass(" radio_input_checked"), setTimeout((function() {

        var n = {

            itemId: e,
            seekId: t
        };
    i.props.productGroupInfo  &&  i.props.productGroupInfo.categoryId  &&  Object.assign(n, {

        categoryId: i.props.productGroupInfo.categoryId
    }), h.default.signalHiddenGroupPanel.dispatch(n)
}), 100)
}
}, {

key: "_onMouseEnter",
value: function() {
}
}, {

key: "_onMouseLeave",
value: function() {
}
}, {

key: "_onClick",
value: function() {
}
}, {

key: "render",
value: function() {

    var e = this,
    t = this.props,
    n = t.groupItems,
    i = t.isFavoriteProductPage,
    o = t.productGroupInfo,
    a = t.setCurrentFavgroup,
    r = t.selectedId,
    s = [];
    if (i) {

        var l = n.slice(1);
        l.reverse(), l.unshift(n[0]), n = l
    }
return n.forEach((function(t, n) {

    t  &&  (i ? s.push(u.default.createElement(d.default, {

        key: t.fid,
        isFavoriteProductPage: i,
        groupItem: t,
        productGroupInfo: o,
        setCurrentFavgroup: a,
        selectedId: r
    })) : s.push(u.default.createElement(d.default, {

    key: t.fid,
    groupItem: t,
    checked: o.fid   == =  t.fid,
    productGroupInfo: o,
    onSelectedItem: e._onSelectedItem
})))
})), u.default.createElement("div", {

className: "scroll_wrapper"
}, u.default.createElement(p.default, {

className: !0,
ref: "scrollContainer",
key: Math.random()
}, u.default.createElement("ul", {

className: "allGroup",
ref: "allGroup"
}, s)))
}
}])
}(u.Component)
}
