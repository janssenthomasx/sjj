/**
 * Module: B2Data
 * Original ID: 880393
 * Exports: B2Data
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.B2Data = void 0;
var r = n(a(796219)),
o = n(a(420799)),
i = n(a(751224)),
l = n(a(684190)),
c = n(a(999944)),
s = a(815362),
u = a(623493),
d = a(421706),
p = a(299418),
f = a(293260),
m = a(189856),
g = a(231903),
h = a(88129),
y = a(669163),
v = a(277463),
b = a(308268);
t.B2Data = function() {

    return (0, c.default)((function e(t) {

        (0, l.default)(this, e), this.bomData = t, this.context = void 0, this.categoryHandle = void 0, this.context = new d.B2Context(this.bomData), this.categoryHandle = y.categoryHandle
    }), [{

        key: "genBom2Data",
        value: (C = (0, i.default)(r.default.mark((function e(t, a) {

            return r.default.wrap((function(e) {

                for (;;) switch (e.prev = e.next) {

                    case 0:
                    return e.next = 1, this.initCategoryData(a);
                    case 1:
                    return e.abrupt("return", this.buildData("", a));
                    case 2:
                    case "end":
                    return e.stop()
                }
        }), e, this)
}))), function(e, t) {

return C.apply(this, arguments)
})
}, {

key: "buildData",
value: (_ = (0, i.default)(r.default.mark((function e(t, a) {

    var n, i, l, c, s, u, d, y, v, _;
    return r.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return i = new b.B2Layer(this.context).buildBom2Data(), l = new p.B2Room(this.context).buildBom2Data(), c = new f.B2Content(this.context).buildBom2Data(), s = new m.B2Material(this.context).buildBom2Data(a), u = new g.B2Design(this.context).buildBom2Data(), d = new h.B2Molding(this.context).buildBom2Data(a), y = [].concat((0, o.default)(c), (0, o.default)(d), (0, o.default)(s)), e.next = 1, this.organizeData(y, a);
            case 1:
            return v = e.sent, _ = null   == =  (n = this.categoryHandle.getCategoryConfig())  ||  void 0   == =  n ? void 0 : n.map((function(e) {

                return {

                    id: e.id,
                    name: e.name,
                    nickName: e.nickName
                }
        })), e.abrupt("return", {

        layerList: i,
        roomList: l,
        designInfo: u,
        contentInfo: v,
        config: _
    });
case 2:
case "end":
return e.stop()
}
}), e, this)
}))), function(e, t) {

return _.apply(this, arguments)
})
}, {

key: "getData",
value: (n = (0, i.default)(r.default.mark((function e(t, a, n) {

    var o;
    return r.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return u.backendCatalogHelper.setCatalogData(t, a), e.next = 1, this.categoryHandle.init(t, a, null  ==  n ? void 0 : n.lang);
            case 1:
            return e.next = 2, this.buildData(a, n);
            case 2:
            return o = e.sent, e.abrupt("return", o);
            case 3:
            case "end":
            return e.stop()
        }
}), e, this)
}))), function(e, t, a) {

return n.apply(this, arguments)
})
}, {

key: "genBom2DataWithStus",
value: (a = (0, i.default)(r.default.mark((function e(t) {

    var a, n;
    return r.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return a = {

                code: -1,
                message: "OK"
            }, e.next = 1, this.genBom2Data();
        case 1:
        return n = e.sent, e.abrupt("return", {

            status: a,
            data: n
        });
    case 2:
    case "end":
    return e.stop()
}
}), e, this)
}))), function(e) {

return a.apply(this, arguments)
})
}, {

key: "initCategoryData",
value: function(e) {

    var t = this;
    return HSApp.Catalog.BaseApiManager.getInstance().getCategoryTree({

        treeId: "backend-category-root"
    }).then(function() {

    var a = (0, i.default)(r.default.mark((function a(n) {

        return r.default.wrap((function(a) {

            for (;;) switch (a.prev = a.next) {

                case 0:
                return u.backendCatalogHelper.setCatalogData(n), a.next = 1, t.categoryHandle.init(n, void 0, null  ==  e ? void 0 : e.lang);
                case 1:
                case "end":
                return a.stop()
            }
    }), a)
})));
return function(e) {

    return a.apply(this, arguments)
}
}())
}
}, {

key: "filterItem",
value: function(e) {

    var t = e.item,
    a = e.bomCategory,
    n = e.categoryGroup,
    r = e.filterOptions,
    i = e.seekBelong;
    if (!(null  !=  r  &&  r.hardload  ||  null  !=  r  &&  r.appliance  ||  null  !=  r  &&  r.furniture)) return !0;
    if (i  &&  null  !=  r  &&  r.belongTypes) {

        var l, c = t.seekId,
        s = null  ==  r  ||  null   == =  (l = r.belongTypes)  ||  void 0   == =  l ? void 0 : l.some((function(e) {

            var t;
            return null   == =  (t = i[c])  ||  void 0   == =  t ? void 0 : t.includes(e)
        }));
    if (!s) return !1
}
var u = {

    material: "tiles",
    door: "door",
    opening: "window",
    backgroundWall: "background_wall"
},
d = n.id;
if ("hardload"  ! ==   d) return null  ==  r ? void 0 : r[d];
var p = null  ==  r ? void 0 : r.hardload;
return "boolean"  ==  typeof p ? p : !Array.isArray(p)  ||  p.some((function(e) {

    if ("others"  ! ==   e) return a.id   == =  u[e];
    var t = Object.keys(u).reduce((function(e, t) {

        return [].concat((0, o.default)(e), [u[t]])
    }), []);
return !(null  !=  t  &&  t.includes(a.id))
}))
}
}, {

key: "getSeekBelong",
value: (t = (0, i.default)(r.default.mark((function e(t, a, n) {

    return r.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            if (t.length  &&  null  !=  a  &&  a.belongTypes  &&  n) {

                e.next = 1;
                break
            }
        return e.abrupt("return", {
        });
    case 1:
    return e.next = 2, n({

        umsId: null  ==  a ? void 0 : a.umsId,
        jidList: t,
        enterpriseId: a.enterpriseId,
        poolId: a.poolId
    });
case 2:
return e.abrupt("return", e.sent);
case 3:
case "end":
return e.stop()
}
}), e)
}))), function(e, a, n) {

return t.apply(this, arguments)
})
}, {

key: "organizeData",
value: (e = (0, i.default)(r.default.mark((function e(t, a) {

    var n, o, i, l, c, s, u, d, p, f, m = this;
    return r.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            if (o = {
            }, !(i = (a  ||  {
        }).filterOptions)) {

        e.next = 2;
        break
    }
return e.next = 1, this.getSeekBelong(t.map((function(e) {

    return e.seekId
})).filter((function(e) {

return !!e
})), i, null  ==  a ? void 0 : a.seekBelong);
case 1:
l = (l = e.sent)  ||  {
};
case 2:
return null  ==  (c = null   == =  (n = this.categoryHandle.getCategoryConfig())  ||  void 0   == =  n ? void 0 : n.map((function(e) {

    return {

        id: e.id,
        name: e.name,
        nickName: e.nickName
    }
})))  ||  c.forEach((function(e) {

o[e.id] = []
})), s = this.categoryHandle.getCategoryMap(), t.forEach((function(e) {

var t, a, n = e.category,
r = e.categoryTypeId,
o = m.categoryHandle;
(t = r ? null   == =  (a = s.get(r))  ||  void 0   == =  a ? void 0 : a.category : o.getCategory(n))  &&  (e.categoryType = t.nickName  ||  t.name, e.categoryTypeId = t.id)
})), e.next = 3, v.elementHandle.before(t);
case 3:
t = e.sent, this._classifyDatas(t, o, i, l), u = Object.entries(o), d = 0;
case 4:
if (!(d < u.length)) {

    e.next = 7;
    break
}
return p = u[d][0], f = u[d][1], e.next = 5, v.elementHandle.after(f);
case 5:
(f = e.sent).sort((function(e, t) {

    var a, n;
    return ((null   == =  (a = s.get(e.categoryTypeId))  ||  void 0   == =  a ? void 0 : a.index)  ||  0) - ((null   == =  (n = s.get(t.categoryTypeId))  ||  void 0   == =  n ? void 0 : n.index)  ||  0)
})), o[p] = f;
case 6:
d++, e.next = 4;
break;
case 7:
return e.abrupt("return", o);
case 8:
case "end":
return e.stop()
}
}), e, this)
}))), function(t, a) {

return e.apply(this, arguments)
})
}, {

key: "_classifyDatas",
value: function(e, t, a, n) {

    var r = this,
    i = new Map,
    l = this.categoryHandle.getCategoryMap();
    e.forEach((function(e) {

        return function(e) {

            var t, c = e.seekId,
            s = r._getClassifyKey(c, e.roomId, e.locationName),
            u = i.get(s);
            if (u) return u.count  +=  e.count, u.locationFaceArea  &&  e.locationFaceArea  &&  (u.locationFaceArea  +=  e.locationFaceArea), void(u.realSizeList  &&  e.realSizeList  &&  (u.realSizeList = [].concat((0, o.default)(u.realSizeList), (0, o.default)(e.realSizeList))));
            if (e.categoryTypeId) {

                var d = null   == =  (t = l.get(e.categoryTypeId))  ||  void 0   == =  t ? void 0 : t.category,
                p = y.categoryHandle.getCategoryGroupByCategoryId(e.categoryTypeId);
                p  &&  r.filterItem({

                    item: e,
                    bomCategory: d,
                    categoryGroup: p,
                    filterOptions: a,
                    seekBelong: n
                })  &&  i.set(s, e)
        }
}(e)
})), i.forEach((function(e) {

if (e.categoryTypeId) {

    if (e.keepInteger) {

        var a = Math.floor(e.count);
        if (s.MathUtil.isNearlyEqual(e.count, a)) e.count = a;
        else {

            var n = Math.ceil(e.count);
            e.count = n
        }
    delete e.keepInteger
}
var r = y.categoryHandle.getCategoryGroupByCategoryId(e.categoryTypeId);
r  &&  (t[r.id] = t[r.id]  ||  [], r  &&  t[r.id].push(e))
}
}))
}
}, {

key: "_getClassifyKey",
value: function(e, t) {

    var a = arguments.length > 2  &&  void 0  ! ==   arguments[2] ? arguments[2] : "",
    n = arguments.length > 3  &&  void 0  ! ==   arguments[3] ? arguments[3] : "";
    return "".concat(e).concat(t).concat(a).concat(n)
}
}]);
var e,
t,
a,
n,
_,
C
}()
}
