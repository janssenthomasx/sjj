/**
 * Module: CategoryHandle
 * Original ID: 669163
 * Exports: CategoryHandle
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.categoryHandle = t.CategoryHandle = void 0;
var r = n(a(796219)),
o = n(a(420799)),
i = n(a(751224)),
l = n(a(684190)),
c = n(a(999944));

function s(e) {

    return fetch(e).then((function(e) {

        return e.json()
    }))
}
var u = function() {

    return (0, c.default)((function e() {

        (0, l.default)(this, e), this.matchList = void 0, this.matchList = []
    }), [{

        key: "match",
        value: function(e) {

            var t;
            return null   == =  (t = this.matchList.find((function(t) {

                return t.match(e)
            })))  ||  void 0   == =  t ? void 0 : t.id
    }
}])
}(),
d = t.CategoryHandle = function() {

    return (0, c.default)((function e() {

        (0, l.default)(this, e), this.backCatalogTreeMap = new Map, this.backCategoryMap = new Map, this.categoryMap = new Map, this.categoryConfig = void 0, this.codeMatchCategory = void 0, this.backCatalogTreeMap = new Map, this.codeMatchCategory = new u
    }), [{

        key: "init",
        value: (a = (0, i.default)(r.default.mark((function e(t, a, n) {

            return r.default.wrap((function(e) {

                for (;;) switch (e.prev = e.next) {

                    case 0:
                    return e.next = 1, this.initCategoryTreeMap(t, a, n);
                    case 1:
                    case "end":
                    return e.stop()
                }
        }), e, this)
}))), function(e, t, n) {

return a.apply(this, arguments)
})
}, {

key: "getCategoryJonsUrl",
value: function(e) {

    var t;
    return null   == =  (t = HSApp.Config.BOM.CATEGORY_LANG_CONFIG_URLS)  ||  void 0   == =  t ? void 0 : t.replace("{
        lang
    }", e)
}
}, {

key: "initCategoryTreeMap",
value: (t = (0, i.default)(r.default.mark((function e(t, a, n) {

    var i, l, c, s, u, d;
    return r.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return e.next = 1, this.fetchCategoryConfig(a, n);
            case 1:
            i = e.sent, this.categoryConfig = i, l = this.categoryToNameMap(i), c = l.backCategoryMap, s = l.categoryMap, this.backCategoryMap = c, this.categoryMap = s, u = new Map, (d = function(e, t) {

                e.forEach((function(e) {

                    var a = [].concat((0, o.default)(t), [e.id]);
                    u.set(e.id, a), d(e.categories, (0, o.default)(a))
                }))
        })(t.items  ||  t, []), this.backCatalogTreeMap = u;
    case 2:
    case "end":
    return e.stop()
}
}), e, this)
}))), function(e, a, n) {

return t.apply(this, arguments)
})
}, {

key: "fetchCategoryConfig",
value: (e = (0, i.default)(r.default.mark((function e(t, a) {

    var n;
    return r.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return n = this.getCategoryJonsUrl(a), e.next = 1, s(n);
            case 1:
            return e.abrupt("return", e.sent);
            case 2:
            case "end":
            return e.stop()
        }
}), e, this)
}))), function(t, a) {

return e.apply(this, arguments)
})
}, {

key: "categoryToNameMap",
value: function(e) {

    var t = new Map,
    a = new Map;
    return e.forEach((function(e) {

        e.categories.forEach((function(n, r) {

            a.set(n.id, {

                parent: e,
                category: n,
                index: r
            }), n.backCategories.forEach((function(e) {

            t.set(e.id, {

                category: n
            })
    }))
}))
})), {

backCategoryMap: t,
categoryMap: a
}
}
}, {

key: "getCategoryConfig",
value: function() {

    return this.categoryConfig
}
}, {

key: "getCategoryMap",
value: function() {

    return this.categoryMap
}
}, {

key: "getValidBackCategoryId",
value: function(e) {

    var t = this;
    return e instanceof Array ? e.find((function(e) {

        return !!t.backCatalogTreeMap.get(e)
    })) : e
}
}, {

key: "getBackCategoryBomCategory",
value: function(e) {

    var t, a = this,
    n = this.backCatalogTreeMap.get(e)  ||  [],
    r = [].concat((0, o.default)(n), [e]).find((function(e) {

        return !!a.backCategoryMap.get(e)
    }));
if (r) return null   == =  (t = this.backCategoryMap.get(r))  ||  void 0   == =  t ? void 0 : t.category
}
}, {

key: "getCategoryByEntity",
value: function(e) {

    var t, a = null   == =  (t = e.category)  ||  void 0   == =  t ? void 0 : t.categoryType;
    if (a) {

        var n = this.getCategory(a);
        if (n) return n
    }
var r, o = this.codeMatchCategory.match(e);
if (o) return null   == =  (r = this.categoryMap.get(o))  ||  void 0   == =  r ? void 0 : r.category
}
}, {

key: "getCategory",
value: function(e) {

    var t = this.getValidBackCategoryId(e);
    if (t) return this.getBackCategoryBomCategory(t)
}
}, {

key: "getCategoryGroup",
value: function(e) {

    var t, a = this.getCategory(e);
    if (a) return null   == =  (t = this.categoryMap.get(a.id))  ||  void 0   == =  t ? void 0 : t.parent
}
}, {

key: "getCategoryGroupByCategoryId",
value: function(e) {

    var t;
    return null   == =  (t = this.categoryMap.get(e))  ||  void 0   == =  t ? void 0 : t.parent
}
}]);
var e,
t,
a
}();
t.categoryHandle = new d
}
