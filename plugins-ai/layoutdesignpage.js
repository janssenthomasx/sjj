/**
 * Module: LayoutDesignPage
 * Original ID: 439405
 * Exports: LayoutDesignPage
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.LayoutDesignPage = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(690294)),
c = a(n(304883)),
u = a(n(189947)),
p = n(500992);

function d(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, g() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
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
n(518608);
t.LayoutDesignPage = function(e) {

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = d(this, t, [e])).data = void 0,
        n.state = {

            categories: [],
            selectedCategoryName: ""
        },
    n.data = [],
    n
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "getLayoutDesignPageData",
        value: function() {

            return NWTK.mtop.Catalog.getLayoutDesignPageData().then((function(e) {

                var t = e.data;
                return e  &&  e.ret[0].includes("SUCCESS")  &&  t ? t.result : Promise.reject()
            })).catch((function(e) {

            return Promise.reject(e)
        }))
}
}, {

key: "componentDidMount",
value: function() {

    var e = this;
    this.getLayoutDesignPageData().then((function(t) {

        e.data = t;
        var n = t.map((function(e) {

            return e.categoryName
        })),
    a = n[0];
    e.setState({

        categories: n,
        selectedCategoryName: a
    }), HSApp.Catalog.EventTrackManager.getInstance().signalCatalogToLog({

    logType: "category",
    subMenuId: "layoutDesign",
    subMenuName: "布置",
    name: a,
    selectedPath: {

        index: 1,
        path: [{

                name: a
            }]
}
})
}))
}
}, {

key: "handleCategoryClick",
value: function(e) {

    this.setState({

        selectedCategoryName: e
    }), HSApp.Catalog.EventTrackManager.getInstance().signalCatalogToLog({

    logType: "category",
    subMenuId: "layoutDesign",
    subMenuName: "布置",
    name: e,
    selectedPath: {

        index: 1,
        path: [{

                name: e
            }]
}
})
}
}, {

key: "handleItemClick",
value: function(e) {

    HSApp.Catalog.BaseApiManager.getInstance().eventsManager.handleItemClick(null, {

        id: e
    })
}
}, {

key: "render",
value: function() {

    var e, t = this,
    n = this.state,
    a = n.categories,
    o = n.selectedCategoryName,
    i = (null   == =  (e = this.data.find((function(e) {

        return e.categoryName   == =  o
    })))  ||  void 0   == =  e ? void 0 : e.legendList)  ||  [];
return c.default.createElement("div", {

    className: "layout-design-page"
}, c.default.createElement(u.default.PageTitle, {

mainTitle: ResourceManager.getString("catalog_layout_design_products")
}), c.default.createElement("div", {

className: "content"
}, c.default.createElement("div", {

className: "categories"
}, a.map((function(e, n) {

return c.default.createElement("div", {

    key: n,
    className: "cate ".concat(e   == =  o ? "selected" : ""),
    onClick: function() {

        return t.handleCategoryClick(e)
    }
}, c.default.createElement(p.SmartText, {

className: "text",
ellipseLine: 2
}, e))
}))), c.default.createElement(p.Scroll, {

className: "scroll-area",
scrollYTip: !0
}, c.default.createElement("div", {

className: "products"
}, i.map((function(e, n) {

var a = e.modelJid,
o = e.legendName,
i = e.legendUrl;
return c.default.createElement("div", {

    key: n,
    className: "product"
}, c.default.createElement("div", {

className: "image-container"
}, c.default.createElement("img", {

className: "image",
src: i,
onClick: function() {

    return t.handleItemClick(a)
}
})), c.default.createElement(p.SmartText, {

className: "text",
ellipseLine: 2
}, o))
}))))))
}
}])
}(c.default.Component)
}
