/**
 * Module: module_220363
 * Original ID: 220363
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    r = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(416996)),
i = a(n(999944)),
s = a(n(684190)),
l = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    a = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var o,
        i,
        s = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  r(e)  &&  "function"  !=  typeof e) return s;
    if (o = t ? a : n) {

        if (o.has(e)) return o.get(e);
        o.set(e, s)
    }
for (var l in e) "default"  ! ==   l  &&  {
}.hasOwnProperty.call(e, l)  &&  ((i = (o = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, l))  &&  (i.get  ||  i.set) ? o(s, l, i) : s[l] = e[l]);
return s
}(e, t)
}(n(304883)),
u = n(500992),
c = a(n(398957)),
d = a(n(226627)),
p = n(731930);
n(327375);
var f = (0, i.default)((function e() {

    (0, s.default)(this, e)
}));
f.scrollTop = void 0;
t.default = function(e) {

    var t = e.data,
    n = e.entity,
    a = (0, l.useState)(null  ==  n ? void 0 : n.seekId),
    r = (0, o.default)(a, 2),
    i = r[0],
    s = r[1];

    function g(e) {

        return e.vipModel
    }
return (0, l.useEffect)((function() {

    var e = t.findIndex((function(e) {

        return e.seekId   == =  (null  ==  n ? void 0 : n.seekId)
    })) < 6 ? 0 : 70,
a = document.getElementsByClassName("property-bar-stairtypes-wrapper")[0];
a  &&  (void 0   == =  f.scrollTop ? a.scrollTop = e : (a.scrollTop = f.scrollTop, f.scrollTop = void 0))
}), []),
l.default.createElement("div", {

    className: "property-bar-stairtypes-wrapper"
}, l.default.createElement("div", {

className: "property-bar-stairtypes-container"
}, t.map((function(e) {

return l.default.createElement("div", {

    className: e.seekId   == =  i ? "active" : ""
}, l.default.createElement("div", {

className: "stair-img"
}, l.default.createElement("img", {

src: e.image,
onClick: function() {

    return function(e, t) {

        if (s(e.seekId), g(t)  &&  !(0, p.isVip)())(0, p.popVip)();
        else {

            var n, a = HSApp.App.getApp(),
            r = a.pluginManager.getPlugin(HSFPConstants.PluginType.ParametricStair);
            null  ==  r  ||  null   == =  (n = r.handler)  ||  void 0   == =  n  ||  n.replaceStair(e, t.seekId);
            var o = document.getElementsByClassName("property-bar-stairtypes-wrapper")[0];
            o  &&  (f.scrollTop = o.scrollTop), a.userTrackLogger.push("hsw.property.stair.replace", {

                description: "替换楼梯",
                activeSection: "StairStyleReplace",
                activeSectionName: "属性面板替换楼梯操作",
                clicksRatio: {

                    id: e.seekId,
                    name: t.name
                }
        }, {
    })
}
}(n, e)
}
}), l.default.createElement("div", {

className: "stair-name"
}, l.default.createElement(u.SmartText, null, e.name))), function(e) {

if (g(e)  &&  !(0, p.isVip)()) return l.default.createElement("div", {

    className: "crown stair-vip",
    onClick: function() {

        (0, p.isVip)()  ||  (0, p.popVip)()
    }
}, l.default.createElement("img", {

src: c.default
}))
}(e))
})), l.default.createElement("div", {

className: "more-tag"   == =  i ? "active" : "",
onClick: function() {

    return function() {

        s("more-tag");
        var e = HSApp.App.getApp(),
        t = e.pluginManager.getPlugin(HSFPConstants.PluginType.Catalog);
        null  ==  t  ||  t.closeIndependent();
        var n = "fp"   == =  HSApp.Config.TENANT ? "99668c03-c3dd-4210-90f1-eb5eb037047f" : "f6e36a73-23ad-48ff-9f00-cf43a4bfc00f";
        HSApp.Catalog.Manager.showPageByCategoryId({

            categoryId: n,
            menuId: HSApp.Catalog.DataConfig.MenuIdEnum.modelLibrary
        }), e.userTrackLogger.push("hsw.property.stair.replace", {

        description: "修改楼梯样式",
        activeSection: "StairStyleReplace",
        activeSectionName: "属性面板替换楼梯操作",
        clicksRatio: {

            id: "more-tag",
            name: ResourceManager.getString("property_more_stairs")
        }
}, {
})
}()
}
}, l.default.createElement("div", {

className: "stair-img stair-more"
}, l.default.createElement("img", {

src: d.default
}), l.default.createElement("div", {

className: "stair-name"
}, l.default.createElement("span", {

className: "name"
}, ResourceManager.getString("property_more_stairs")), l.default.createElement("span", {

className: "arrow"
}, ">"))))))
}
}
