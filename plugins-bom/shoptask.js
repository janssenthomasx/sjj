/**
 * Module: ShopTask
 * Original ID: 440181
 * Exports: ShopTask
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ShopTask = function(e) {

    var t = e.shops,
    a = e.defaultSelectChanelMap,
    n = e.onChange,
    r = e.unit,
    o = void 0   == =  r ? "$" : r,
    i = (0, s.useState)(a),
    u = (0, c.default)(i, 2),
    p = u[0],
    m = u[1],
    g = (0, s.useRef)(null);
    return (0, s.useEffect)((function() {

        var e = t.map((function(e) {

            var t = e.shop.items.find((function(t) {

                return t.skuId   == =  p[e.id]
            }));
        return {

            jid: e.id,
            channelCode: null  ==  t ? void 0 : t.channelCode,
            skuId: null  ==  t ? void 0 : t.skuId
        }
}));
null  ==  n  ||  n(e)
}), [t, p]),
React.createElement("div", {

    className: "shop-task-wrapper"
}, React.createElement("div", {

className: "shop-task",
ref: g
}, null  ==  t ? void 0 : t.map((function(e) {

return React.createElement("div", {

    className: "shop-task-item"
}, React.createElement("img", {

src: e.meta.thumbnail,
className: "shop-task-item-image"
}), React.createElement(d.SelectChanel, {

unit: o,
className: "shop-task-item-select",
item: e.shop,
selctChanelSkuId: p[e.id],
onSlected: function(t) {

    m((function(a) {

        return f(f({
        }, a), {
    }, (0, l.default)({
}, e.id, t))
}))
}
}))
}))))
},
t.getShopInfo = function() {

    return g.apply(this, arguments)
},
t.submitShopTask = function(e) {

    return h.apply(this, arguments)
};
var r = n(a(796219)),
o = n(a(420799)),
i = n(a(751224)),
l = n(a(797560)),
c = n(a(416996)),
s = a(304883);
a(154417);
var u = a(642865),
d = a(91173);

function p(e, t) {

    var a = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var n = Object.getOwnPropertySymbols(e);
        t  &&  (n = n.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    a.push.apply(a, n)
}
return a
}

function f(e) {

    for (var t = 1; t < arguments.length; t++) {

        var a = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? p(Object(a), !0).forEach((function(t) {

        (0, l.default)(e, t, a[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(a)) : p(Object(a)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(a, t))
}))
}
return e
}
var m = function(e) {

    var t = e.config,
    a = e.contentInfo,
    n = [];
    return t.map((function(e) {

        return a[e.id].map((function(e) {

            n.push(e)
        }))
})),
{

    contents: n
}
};

function g() {

    return g = (0, i.default)(r.default.mark((function e() {

        var t, a, n, l, c, s, d, p;
        return r.default.wrap((function(e) {

            for (;;) switch (e.prev = e.next) {

                case 0:
                return e.next = 1, HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.BomService).processBom2({

                    noJointRet: !0
                }).then(function() {

                var e = (0, i.default)(r.default.mark((function e(t) {

                    var a, n;
                    return r.default.wrap((function(e) {

                        for (;;) switch (e.prev = e.next) {

                            case 0:
                            return a = m(t), n = a.contents, e.abrupt("return", n  ||  []);
                            case 1:
                            case "end":
                            return e.stop()
                        }
                }), e)
        })));
    return function(t) {

        return e.apply(this, arguments)
    }
}());
case 1:
return a = (a = e.sent).filter((function(e) {

    return !!e.seekId
})), e.next = 2, HSCatalog.Manager.instance().getProductsBySeekIds(a.map((function(e) {

return e.seekId
})));
case 2:
if (n = e.sent, l = Object.values(n), c = l.map((function(e) {

    return e.seekId
})), null  ! ==   (t = c)  &&  void 0  ! ==   t  &&  t.length) {

e.next = 3;
break
}
return e.abrupt("return", {

    shops: [],
    selectChanelMap: {
    }
});
case 3:
return c = (0, o.default)(new Set(c)), e.next = 4, (0, u.getShopProductList)(c);
case 4:
return s = e.sent, d = y(d = s.map((function(e) {

    return {

        id: e.jid,
        shop: e,
        meta: n[e.jid]
    }
})), "id"), p = d.reduce((function(e, t) {

var a;
return e[t.id] = (a = t.shop.items, a.reduce((function(e, t) {

    return e.price > t.price ? t : e
}), a[0])).skuId, e
}), {
}), e.abrupt("return", {

shops: d,
selectChanelMap: p
});
case 5:
case "end":
return e.stop()
}
}), e)
}))),
g.apply(this, arguments)
}

function h() {

    return (h = (0, i.default)(r.default.mark((function e(t) {

        return r.default.wrap((function(e) {

            for (;;) switch (e.prev = e.next) {

                case 0:
                return e.abrupt("return", (0, u.submitShopProductTask)(t));
                case 1:
                case "end":
                return e.stop()
            }
    }), e)
})))).apply(this, arguments)
}

function y(e, t) {

    return e.reduce((function(e, a) {

        return e.some((function(e) {

            return e[t]   == =  a[t]
        }))  ||  e.push(a), e
}), [])
}
}
