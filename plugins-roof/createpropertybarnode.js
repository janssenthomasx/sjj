/**
 * Module: CreatePropertyBarNode
 * Original ID: 616799
 * Exports: IsPropertyBarType, CreatePropertyBarNode
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.initPropertyBarDataModel = t.IsPropertyBarType = t.CreatePropertyBarNode = void 0;
var r = a(n(797560)),
o = a(n(420799)),
i = a(n(884786)),
s = a(n(63998)),
l = a(n(342002)),
u = a(n(230767));

function c(e, t) {

    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var a = Object.getOwnPropertySymbols(e);
        t  &&  (a = a.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    n.push.apply(n, a)
}
return n
}

function d(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? c(Object(n), !0).forEach((function(t) {

        (0, r.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : c(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}
var p = t.CreatePropertyBarNode = function(e) {

    switch (e.type) {

        case HSFPConstants.PropertyBarType.PropertyBar:
        return new i.default(e);
        case HSFPConstants.PropertyBarType.FirstLevelNode:
        return new s.default(e);
        case HSFPConstants.PropertyBarType.SecondLevelNode:
        return new l.default(e);
        case HSFPConstants.PropertyBarType.ThirdLevelNode:
        return new u.default(e);
        default:
        return e
    }
},
f = (t.IsPropertyBarType = function(e) {

    return !!e  &&  !![HSFPConstants.PropertyBarType.PropertyBar, HSFPConstants.PropertyBarType.FirstLevelNode, HSFPConstants.PropertyBarType.SecondLevelNode, HSFPConstants.PropertyBarType.ThirdLevelNode].includes(e)
}, function(e, t) {

var n = [];
if (!e.length) return [];
var a = (0, o.default)(e);
return a.forEach((function(e, r) {

    if (e) {

        if (e.parentId  ||  (e.parentId = t), !e.order)
        if (0   == =  r) e.order = 1;
        else {

            var i = a[r - 1].order;
            i  &&  (e.order = i + .1)
        }
    n.push(e), e.items  &&  (e.type  ! ==   HSFPConstants.PropertyBarType.FloatItem ? (n.push.apply(n, (0, o.default)(f(e.items, e.id))), e.items = []) : e.parentId = t)
}
})), n
}),
g = (t.initPropertyBarDataModel = function(e) {

    var t = f(e);
    g(t), HSApp.App.getApp().appSettings.layoutDesignMode  &&  (t = t.filter((function(e) {

        var t;
        return null   == =  (t = e.uiMode)  ||  void 0   == =  t ? void 0 : t.includes(HSFPConstants.UIMode.layoutDesignMode)
    })));
var n = t.filter((function(e) {

    return e.type   == =  HSFPConstants.PropertyBarType.PropertyBar
})),
a = t.filter((function(e) {

    return e.type   == =  HSFPConstants.PropertyBarType.FirstLevelNode
}));
a = HSApp.LayoutMode.LayoutModeManager.getInstance().filterData({

    data: a,
    configKey: HSApp.LayoutMode.ConfigKey.propertyBar,
    keyPropertyName: "label"
});
var r, o = t.filter((function(e) {

    return e.type   == =  HSFPConstants.PropertyBarType.SecondLevelNode
})),
i = t.filter((function(e) {

    return e.type   == =  HSFPConstants.PropertyBarType.ThirdLevelNode
})),
s = t.filter((function(e) {

    return e.type   == =  HSFPConstants.PropertyBarType.FloatItem
})),
l = t.filter((function(e) {

    return ![HSFPConstants.PropertyBarType.PropertyBar, HSFPConstants.PropertyBarType.FirstLevelNode, HSFPConstants.PropertyBarType.SecondLevelNode, HSFPConstants.PropertyBarType.ThirdLevelNode, HSFPConstants.PropertyBarType.FloatItem].includes(e.type)
})),
u = {

    type: HSFPConstants.PropertyBarType.PropertyBar
};
return n.forEach((function(e) {

    h(u, e)
})), (r = p(u)).initData(), s.forEach((function(e) {

e.parentId  ||  r.setFloatItems(e.items)
})), a.forEach((function(e) {

var t = p(e);
s.forEach((function(n) {

    n.parentId  &&  e.id   == =  n.parentId  &&  t.setFloatItems(n.items)
})), r.insert(t)
})), o.forEach((function(e) {

e.parentId  &&  r.insert(e, e.parentId)
})), i.forEach((function(e) {

e.parentId  &&  r.insert(e, e.parentId)
})), l.forEach((function(e) {

e.parentId  &&  r.insert(e, e.parentId)
})), r
}, function(e) {

var t = e.find((function(e) {

    return "walldecorationAdvanced"   == =  e.id
}));
if (t) {

    var n = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Ngmmixpaint),
    a = {

        getBenefitAmount: function() {

            var e;
            return null  ==  n  ||  null   == =  (e = n.getBenefitAmount)  ||  void 0   == =  e ? void 0 : e.call(n)
        },
    showMarketModal: function() {

        var e;
        return null  ==  n  ||  null   == =  (e = n.showMarketModal)  ||  void 0   == =  e ? void 0 : e.call(n)
    }
};
t.data = d(d({
}, t.data  ||  {
}), a)
}
}),
h = function(e, t) {

    if (e  &&  t) {

        var n = t.items  ||  [];
        delete t.items,
        Object.assign(e, t),
        e.items  ||  (e.items = []),
        e.items.xInsertCollection(1, n)
    }
}
}
