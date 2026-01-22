/**
 * Module: module_392695
 * Original ID: 392695
 */

(e, t, a) => {

    "use strict";
    var n = a(283673),
    r = a(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = n(a(332541)),
i = n(a(797560)),
l = n(a(416996)),
c = function(e, t) {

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
}(a(304883)),
s = a(500992);
a(197538);
t.default = function(e) {

    var t = null,
    a = HSApp.Catalog.Manager.getHSCatalogLib(),
    n = HSApp.App.getApp(),
    r = e.buildProduct,
    u = e.processFilters,
    d = (0, c.useState)(0),
    p = (0, l.default)(d, 2),
    f = p[0],
    m = p[1],
    g = {

        modelIdList: []
    },
h = (0, c.useState)({

    items: []
}),
y = (0, l.default)(h, 2),
v = y[0],
b = y[1],
_ = v.items;
(0, c.useEffect)((function() {

    n.layoutMgr.register("MaterialPickUpPage", document.querySelector(".hsc-material-pick-up-page-wrapper"), !1, {

        type: "modal",
        component: t
    })
}), []),
(0, c.useEffect)((function() {

    e.data.length > 0  &&  (S(Object.assign({
    }, g, {

    modelIdList: e.data[0][1]
})).then((function(e) {

var t = e.items;
b({

    items: t
})
})), m(0))
}), [e.data]);
var C = function(e) {

    return n.pluginManager.getPlugin(HSFPConstants.PluginType.Catalog).BaseApiManager.dataManager.getContentsInfoByIds(e)
},
S = function(e) {

    var t = Object.assign(g, e);
    return t.limit = t.modelIdList.length,
    a.ProductDatabase.getProducts(t, C, r, u)
},
P = {

    initialWidth: 280,
    initialHeight: document.documentElement.clientHeight - 52,
    className: "hsc-material-pick-up-page-wrapper",
    draggable: {

        onStart: function() {

            n.layoutMgr.activeModal("MaterialPickUpPage")
        },
    onStop: function(e, t) {

        n.layoutMgr.deactiveModal("MaterialPickUpPage", t)
    }
},
titleSetting: {

    title: e.title  ||  ResourceManager.getString("auto_styler_material_pick_up"),
    enableCloseBtn: !0,
    customizedTitleContent: ""
},
enableXScroll: !1,
enableYScroll: !1,
setClickModalZIndex: function(e) {

    e  &&  n.layoutMgr.activeModal("MaterialPickUpPage")
}
},
k = "(" + ResourceManager.getString("catalog_product_item_wholehouse_name") + ")",
w = "design-name ";
e.isWholeHouse  ||  (k = "(" + ResourceManager.getString("catalog_product_item_single_house_name") + ")", w  +=  "design-name-max-3-chinese-words");
var T = HSApp.Util.EventTrack.instance();
return e.data.length > 0 ? c.default.createElement(s.DraggableModal, (0, o.default)({

    ref: function(e) {

        return t = e
    },
style: {

    zIndex: 110,
    top: 101,
    left: 110
}
}, P), c.default.createElement("div", {

className: "hsc-material-pick-up-page-container"
}, !e.hideDesignInfo  &&  c.default.createElement("div", {

className: "design-info"
}, c.default.createElement("div", {

className: "design-first"
}, c.default.createElement("div", {

className: w
}, e.name), c.default.createElement("div", {

className: "import-design-type"
}, k)), c.default.createElement("div", {

className: "design-second"
}, c.default.createElement("div", {

className: "design-area-and-designer"
}, e.area, "   |    ", e.copyright))), e.coverImage  &&  c.default.createElement("div", {

className: "hsc-material-pick-cover-image",
style: {

    backgroundImage: "url(".concat(e.coverImage, ")")
}
}), c.default.createElement("div", {

className: "hsc-material-pick-up-page-middle"
}, c.default.createElement("div", {

className: "hsc-material-pick-up-page-not-applied-model-list"
}, ResourceManager.getString("auto_styler_material_pick_up_not_applied")), c.default.createElement("div", {

className: "hsc-material-pick-up-page-select-container"
}, function() {

var t = e.data,
a = t.length;
if (a > 0) {

    if (a > 1) {

        var n = [];
        t.map((function(e, t) {

            return n.push(c.default.createElement(s.MenuItem, {

                key: t,
                onClick: function() {

                    t  ! ==   f  &&  S({

                        modelIdList: e[1]
                    }).then((function(e) {

                    m(t);
                    var a = e.items;
                    b({

                        items: a
                    })
            }))
    }
}, e[0]))
}));
var r = t[f]  &&  t[f][0]  ||  ResourceManager.getString("auto_styler_all");
return c.default.createElement(s.Menu, {

    key: "1",
    subItems: n,
    trigger: "click",
    placement: "bottomRight",
    className: "room-type-menu",
    popupOffset: {

        left: 18
    }
}, c.default.createElement("div", {

className: "room-type-menu-container"
}, c.default.createElement("span", {

className: "text"
}, r), c.default.createElement(s.Icons, (0, i.default)({

className: "icon",
type: "hs_xiao_danjiantou_xia",
style: {

    fontSize: "12px"
}
}, "className", "arrow-icon"))))
}
return c.default.createElement("div", {

    className: "room-type"
}, t[0][0])
}
return null
}())), c.default.createElement("div", {

className: "material-pick-up-page-content"
}, c.default.createElement("div", {

className: "material-pick-up-page-product-container"
}, c.default.createElement("div", {

className: "material-pick-up-page-product-list"
}, _.map((function(e) {

var t = e.uuid;
return c.default.createElement(a.ProductItemContainer, {

    key: t,
    item: e,
    trackUseModel: function() {

        return function(e) {

            T.track(HSApp.Util.EventGroupEnum.Catalog, "catalog_use_material_pick_up_model_event", {

                sModelID: e.id
            })
    }(e)
}
})
}))))))) : null
}
}
