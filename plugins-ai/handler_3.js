/**
 * Module: Handler
 * Original ID: 983468
 * Exports: LogUtil, Handler
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.LogUtil = t.Handler = void 0;
var o = a(n(796219)),
i = a(n(416996)),
r = a(n(420799)),
l = a(n(797560)),
s = a(n(751224)),
c = a(n(684190)),
u = a(n(999944)),
p = n(750121),
d = n(416345),
g = n(938568);

function f(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return m(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? m(e, t) : void 0
        }
}(e))  ||  t  &&  e  &&  "number"  ==  typeof e.length) {

n  &&  (e = n);
var a = 0,
o = function() {
};
return {

    s: o,
    n: function() {

        return a  >=  e.length ? {

            done: !0
        } : {

        done: !1,
        value: e[a++]
    }
},
e: function(e) {

    throw e
},
f: o
}
}
throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
}
var i,
r = !0,
l = !1;
return {

    s: function() {

        n = n.call(e)
    },
n: function() {

    var e = n.next();
    return r = e.done,
    e
},
e: function(e) {

    l = !0,
    i = e
},
f: function() {

    try {

        r  ||  null  ==  n.return  ||  n.return()
    } finally {

    if (l) throw i
}
}
}
}

function m(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
    return a
}

function h(e, t) {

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

function y(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? h(Object(n), !0).forEach((function(t) {

        (0, l.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : h(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}
var v = t.LogUtil = function() {

    function e() {

        (0, c.default)(this, e)
    }
return (0, u.default)(e, null, [{

        key: "info",
        value: function(t) {

            var n = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : {
            };
        HSApp.App.getApp().userTrackLogger.push(e._category, t, n)
    }
}, {

key: "error",
value: function(t) {

    var n = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : {
    };
HSApp.App.getApp().errorLogger.push(e._category, t, n)
}
}])
}();
v._category = "autoStyler.constraintLayout";
t.Handler = function() {

    return (0, u.default)((function e() {

        (0, c.default)(this, e), this.floorConstraintLayoutMap = new WeakMap, this._useConstraintLayoutForInspiration = !1, this.app = void 0
    }), [{

        key: "init",
        value: function(e) {

            this.app = e.app, this._getConstraintLayoutInspirationABTest()
        }
}, {

key: "_getConstraintLayoutInspirationABTest",
value: function() {

    var e = this;
    HSApp.ABManager.register({

        scene: "abRCLAutostyler",
        buckets: ["A", "B"],
        notFetch: "fp"  ! ==   HSApp.Config.TENANT,
        describe: "Constraint Layout Inspiration ",
        default: "B",
        onLoad: function(t) {

            "A"   == =  (null  ==  t ? void 0 : t.bucket)  &&  (e._useConstraintLayoutForInspiration = !0)
        }
})
}
}, {

key: "useConstraintLayoutForInspiration",
get: function() {

    return "true"   == =  HSApp.Util.Url.getQueryStrings().CLTest  ||  this._useConstraintLayoutForInspiration
}
}, {

key: "collectContentSeekIds",
value: function(e) {

    var t = [];
    return null  ==  e  ||  e.forEach((function(e) {

        t.includes(e.seekId)  ||  t.push(e.seekId), e.children  &&  e.children.forEach((function(e) {

            t.includes(e.seekId)  ||  t.push(e.seekId)
        }))
})), t
}
}, {

key: "_clearRoom",
value: function(e, t, n) {

    var a = HSApp.App.getApp().cmdManager;
    if (e  &&  t) {

        var o = a.createCommand(HSFPConstants.CommandType.CmdClearDecorations, [!1, n, !1, !1]);
        a.execute(o), a.complete(o)
    } else if (e) {

    var i = a.createCommand(HSFPConstants.CommandType.CmdClearHardDecorations, [!1, n, !1, !1]);
    a.execute(i), a.complete(i)
} else {

var r = a.createCommand(HSFPConstants.CommandType.CmdClearFurniture, [!1, n, !1, !1]);
a.execute(r), a.complete(r)
}
}
}, {

key: "applyTemplateToSingleRoom",
value: (S = (0, s.default)(o.default.mark((function e(t) {

    var n, a, i, r, l, s, c, u, d, g, f, m, h, C, _, S, b, M, P, x, w, T, H, k, E, R, A, I, z, O, F, B, D;
    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            if (n = t.targetFloor, a = t.designId, i = t.floorId, r = t.applyType, l = t.replace, s = void 0   == =  l  ||  l, c = t.canUseInternal, u = void 0   == =  c  ||  c, d = t.payloadGroups, g = ["all", "hardDecoration"].includes(r), f = ["all", "softDecoration"].includes(r), this._clearRoom(g, f, n), m = {
            }, h = void 0, C = void 0, _ = [], S = {

            contents: [],
            hardDeco: {
            },
        predictData: [],
        wander: [],
        sourceRoomRestContents: []
    }, b = [], M = function(e, t) {

    var n = e.filter((function(e) {

        return e.roomType   == =  t.floor.roomType
    }));
return 0   == =  n.length  &&  (n = e.filter((function(e) {

    return t.types.includes(e.roomType)
}))), n
}, !g) {

e.next = 4;
break
}
return e.prev = 1, e.next = 2, this.applyMoldingToFloor(n);
case 2:
e.next = 4;
break;
case 3:
e.prev = 3, O = e.catch(1), v.error({

    errorStack: O,
    errorInfo: {

        name: "Failed to apply molding decoration to a single room",
        message: "应用灵感库线条到单房间失败",
        templateDesignId: a
    }
});
case 4:
if (!f) {

    e.next = 20;
    break
}
if (e.prev = 5, P = {

    floor: n,
    types: (0, p.getFloorRoomTypes)(n)
}, !d) {

e.next = 6;
break
}
F = d, e.next = 8;
break;
case 6:
return e.next = 7, this.getWholeHouseGroupInfosByDesignId(a);
case 7:
F = e.sent;
case 8:
if (C = x = F, !x) {

    e.next = 17;
    break
}
if (!((w = i ? x.filter((function(e) {

    return e.floorId   == =  i
})) : M(x, P)).length > 0)) {

e.next = 15;
break
}
return e.next = 9, this.getBestSearchRet(P, w);
case 9:
if (!(T = e.sent)) {

    e.next = 11;
    break
}
if (s) {

    e.next = 10;
    break
}
return e.next = 10, this.applySoftToFloor(T.constraintLayout);
case 10:
P.groupItem = T.groupItem, _ = this.collectContentSeekIds(null   == =  (H = P.groupItem)  ||  void 0   == =  H  ||  null   == =  (H = H.data)  ||  void 0   == =  H ? void 0 : H.dumps), P.constraintLayout = T.constraintLayout, P.layoutIndex = 0, b.push({

    roomName: "".concat(P.floor.roomType, "_").concat(P.floor.id),
    applyLayoutIndex: 0,
    candidateLayouts: T.constraintLayout.searchResults
}), e.next = 12;
break;
case 11:
return v.error({

    errorInfo: {

        name: "Did not match the appropriate inspiration room",
        message: "未匹配到合适的灵感库房间",
        targetId: P.floor.id,
        targetType: P.floor.roomType,
        templateDesignId: a
    }
}), e.abrupt("return", void 0);
case 12:
if (!s) {

    e.next = 14;
    break
}
if (k = P.floor, E = P.groupItem, R = P.constraintLayout, A = P.layoutIndex, !E  ||  !R) {

    e.next = 14;
    break
}
return e.next = 13, this.replaceSoftToFloor(k, R, E.data, A, u);
case 13:
I = e.sent, _.length > 0  &&  (z = I.map((function(e) {

    return e.content.seekId
})), _.forEach((function(e) {

S.sourceRoomRestContents.includes(e)  ||  z.includes(e)  ||  S.sourceRoomRestContents.push(e)
})), S.sourceRoomType = E.roomType, i  ||  (S.sourceRoom = E.floorId));
case 14:
e.next = 16;
break;
case 15:
return v.error({

    errorInfo: {

        name: "The appropriate inspiration room list was not matched",
        message: "未匹配到合适的灵感库房间列表",
        targetId: P.floor.id,
        targetType: P.floor.roomType,
        templateDesignId: a
    }
}), e.abrupt("return", void 0);
case 16:
e.next = 18;
break;
case 17:
return v.error({

    errorInfo: {

        name: "Inspiration library solution data not found",
        message: "灵感库方案数据未找到",
        templateDesignId: a
    }
}), e.abrupt("return", void 0);
case 18:
e.next = 20;
break;
case 19:
return e.prev = 19, B = e.catch(5), v.error({

    errorStack: B,
    errorInfo: {

        name: "Failed to apply soft to a single room",
        message: "应用灵感库软装到单房间失败",
        templateDesignId: a
    }
}), e.abrupt("return", void 0);
case 20:
if (!g) {

    e.next = 24;
    break
}
return e.prev = 21, e.next = 22, this.applyHardToWholeHouseByDesignId(a, n, u);
case 22:
h = e.sent, e.next = 24;
break;
case 23:
return e.prev = 23, D = e.catch(21), v.error({

    errorStack: D,
    errorInfo: {

        name: "Failed to apply hard decoration to a single room",
        message: "应用灵感库硬装到单房间失败",
        templateDesignId: a
    }
}), e.abrupt("return", void 0);
case 24:
return b.forEach((function(e) {

    e.candidateLayouts = e.candidateLayouts.map((function(e) {

        var t = y({
        }, e);
    delete t.layout_json_string, delete t.floorOuterForSolve, delete t.world_raw_path_2d_dump
}))
})), S.sourceRoomType  ||  (S.sourceRoomType = n.roomType), S.sourceRoom  ||  (S.sourceRoom = i), m[n.id] = S, e.abrupt("return", {

softDecoData: m,
hardResults: h,
groupsResult: C
});
case 25:
case "end":
return e.stop()
}
}), e, this, [
[1, 3],
[5, 19],
[21, 23]
])
}))), function(e) {

return S.apply(this, arguments)
})
}, {

key: "applyTemplateToWholeHouse",
value: (_ = (0, s.default)(o.default.mark((function e(t) {

    var n, a, i, r, l, s, c, u, d, g, f, m, h, v, C, _, S, b, M, P, x = this,
    w = arguments;
    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            if (n = !(w.length > 1  &&  void 0  ! ==   w[1])  ||  w[1], a = w.length > 2  &&  void 0  ! ==   w[2]  &&  w[2], i = !(w.length > 3  &&  void 0  ! ==   w[3])  ||  w[3], r = [], l = HSApp.App.getApp(), !n) {

                e.next = 3;
                break
            }
        s = [], l.floorplan.forEachFloor((function(e) {

            x._clearRoom(n, !0, e), s.push(e)
        })), c = 0;
    case 1:
    if (!(c < s.length)) {

        e.next = 3;
        break
    }
return e.next = 2, this.applyMoldingToFloor(s[c]);
case 2:
c++, e.next = 1;
break;
case 3:
return e.next = 4, this.getWholeHouseGroupInfosByDesignId(t);
case 4:
u = e.sent, d = [], l.floorplan.forEachFloor((function(e) {

    var t = (0, p.getFloorRoomTypes)(e);
    t.length > 0  &&  d.push({

        floor: e,
        types: t
    })
})), g = function(e) {

var t = u.filter((function(t) {

    return t.roomType   == =  e.floor.roomType
}));
return 0   == =  t.length  &&  (t = u.filter((function(t) {

    return e.types.includes(t.roomType)
}))), t
}, f = 0;
case 5:
if (!(f < d.length)) {

    e.next = 9;
    break
}
if (m = d[f], !((h = g(m)).length > 0)) {

    e.next = 8;
    break
}
return e.next = 6, this.getBestSearchRet(m, h);
case 6:
if (!(v = e.sent)) {

    e.next = 8;
    break
}
if (a) {

    e.next = 7;
    break
}
return e.next = 7, this.applySoftToFloor(v.constraintLayout);
case 7:
m.groupItem = v.groupItem, m.constraintLayout = v.constraintLayout, m.layoutIndex = 0, r.push({

    roomName: "".concat(m.floor.roomType, "_").concat(m.floor.id),
    applyLayoutIndex: 0,
    candidateLayouts: v.constraintLayout.searchResults
}), e.next = 8;
break;
case 8:
f++, e.next = 5;
break;
case 9:
if (!a) {

    e.next = 12;
    break
}
C = 0;
case 10:
if (!(C < d.length)) {

    e.next = 12;
    break
}
if (_ = d[C], S = _.floor, b = _.groupItem, M = _.constraintLayout, P = _.layoutIndex, !b  ||  !M) {

    e.next = 11;
    break
}
return e.next = 11, this.replaceSoftToFloor(S, M, b.data, P, i);
case 11:
C++, e.next = 10;
break;
case 12:
if (!n) {

    e.next = 13;
    break
}
return e.next = 13, this.applyHardToWholeHouseByDesignId(t, void 0, i);
case 13:
return r.forEach((function(e) {

    e.candidateLayouts = e.candidateLayouts.map((function(e) {

        var t = y({
        }, e);
    delete t.layout_json_string, delete t.floorOuterForSolve, delete t.world_raw_path_2d_dump
}))
})), e.abrupt("return", r);
case 14:
case "end":
return e.stop()
}
}), e, this)
}))), function(e) {

return _.apply(this, arguments)
})
}, {

key: "getWholeHouseGroupInfosByDesignId",
value: (C = (0, s.default)(o.default.mark((function e(t) {

    var n, a;
    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return n = new p.ConstraintLayout, e.next = 1, n.searchWholeHouseGroupInfos({

                designId: t
            });
        case 1:
        return a = e.sent, e.abrupt("return", a);
        case 2:
        case "end":
        return e.stop()
    }
}), e)
}))), function(e) {

return C.apply(this, arguments)
})
}, {

key: "getBestSearchRet",
value: (h = (0, s.default)(o.default.mark((function e(t, n) {

    var a, i, r, l, s, c, u, d;
    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            a = t.floor, i = [], r = 0;
            case 1:
            if (!(r < n.length)) {

                e.next = 4;
                break
            }
        return l = n[r], s = l.matchedGroupRows.map((function(e) {

            return {

                xLength: e.x_length,
                yLength: e.y_length,
                type: e.group_type,
                categoryIds: e.category_ids
            }
    })), c = new p.ConstraintLayout(a), this.floorConstraintLayoutMap.set(a, c), u = {

    roomTypes: (0, p.getFloorRoomTypes)(a),
    strictMode: !(0, p.getFloorRoomTypes)(a).includes("LivingRoom"),
    completeLayout: !1,
    origin: "global-above-40",
    groupInfos: s
}, e.next = 2, c.search(a, u);
case 2:
(d = c.searchResults[0])  &&  i.push({

    constraintLayout: c,
    searchRet: d,
    groupItem: l
});
case 3:
r++, e.next = 1;
break;
case 4:
return i.sort((function(e, t) {

    return e.searchRet.matched_group_count  ! ==   t.searchRet.matched_group_count ? t.searchRet.matched_group_count - e.searchRet.matched_group_count : e.searchRet.group_distance  ! ==   t.searchRet.group_distance ? e.searchRet.group_distance - t.searchRet.group_distance : e.searchRet.floor_distance - t.searchRet.floor_distance
})), e.abrupt("return", i[0]);
case 5:
case "end":
return e.stop()
}
}), e, this)
}))), function(e, t) {

return h.apply(this, arguments)
})
}, {

key: "applySoftToFloor",
value: (m = (0, s.default)(o.default.mark((function e(t) {

    var n, a, i, r;
    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return e.next = 1, t.apply(0, "full");
            case 1:
            return n = e.sent, a = n.targetCOs, i = n.roomEntityObject, e.next = 2, d.ContentUtils.instantiateFakeContents(a.map((function(e) {

                return e instanceof p.ContentGroupConstraintObject ? e.children.map((function(e) {

                    return e.targetContent  ||  e.content
                })) : [e.targetContent  ||  e.content]
        })).flat());
    case 2:
    return r = e.sent, e.next = 3, t.postProcess(r, a, i);
    case 3:
    case "end":
    return e.stop()
}
}), e)
}))), function(e) {

return m.apply(this, arguments)
})
}, {

key: "replaceSoftToFloor",
value: (l = (0, s.default)(o.default.mark((function e(t, n, a, i) {

    var r, l, s, c, u, g, m, h, y, v, C, _, S, b, M, P, x, w, T, H, k, E = arguments;
    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return l = !(E.length > 4  &&  void 0  ! ==   E[4])  ||  E[4], e.next = 1, n.applyInspiration(t, a, i, l);
            case 1:
            return s = e.sent, c = s.targetCOs, u = s.roomEntityObject, e.next = 2, d.ContentUtils.instantiateFakeContents(c.map((function(e) {

                return e instanceof p.ContentGroupConstraintObject ? e.children.map((function(e) {

                    return e.targetContent  ||  e.content
                })) : [e.targetContent  ||  e.content]
        })).flat());
    case 2:
    g = e.sent, m = null  ! ==   (r = a.layoutDump)  &&  void 0  ! ==   r ? r : [], h = new Map, y = f(m.contentDumps);
    try {

        for (y.s(); !(v = y.n()).done;) _ = v.value, (S = null  ! ==   (C = h.get(_.seekId))  &&  void 0  ! ==   C ? C : []).push(_), h.set(_.seekId, S)
    } catch (e) {

    y.e(e)
} finally {

y.f()
}
b = f(g), e.prev = 3, b.s();
case 4:
if ((M = b.n()).done) {

    e.next = 6;
    break
}
if (x = M.value, w = x.content.seekId, !((T = null  ! ==   (P = h.get(w))  &&  void 0  ! ==   P ? P : []).length > 0)) {

    e.next = 5;
    break
}
if (H = T.pop(), h.set(w, T), !(H.materialMap  &&  Object.keys(H.materialMap).length > 0)) {

    e.next = 5;
    break
}
return e.next = 5, d.ContentUtils.replaceMaterialByMaterialMap(x.content, H.materialMap);
case 5:
e.next = 4;
break;
case 6:
e.next = 8;
break;
case 7:
e.prev = 7, k = e.catch(3), b.e(k);
case 8:
return e.prev = 8, b.f(), e.finish(8);
case 9:
return e.next = 10, n.postProcess(g, c, u);
case 10:
return e.abrupt("return", g);
case 11:
case "end":
return e.stop()
}
}), e, null, [
[3, 7, 8, 9]
])
}))), function(e, t, n, a) {

return l.apply(this, arguments)
})
}, {

key: "applyHardToWholeHouseByDesignId",
value: (a = (0, s.default)(o.default.mark((function e(t, n) {

    var a, l, s, c, u, d, g, f, m, h, y, C, _, S, b, M = arguments;
    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return a = !(M.length > 2  &&  void 0  ! ==   M[2])  ||  M[2], e.next = 1, p.ConstraintLayoutApi.searchRoomsOfDesignId({

                designId: t
            });
        case 1:
        if (!((l = e.sent).length > 0)) {

            e.next = 5;
            break
        }
    if (s = [], c = [], l.forEach((function(e) {

        var n = !0;
        if (e.layout_json_string) try {

            var a = JSON.parse(e.layout_json_string);
            s.push(a), n = !1
        } catch (e) {

        v.error({

            errorStack: e,
            errorInfo: {

                name: "Parsing failure: layout_json_string from search_rooms_of_design_id",
                message: "应用灵感库硬装，从search_rooms_of_design_id解析layout_json_string失败",
                templateDesignId: t
            }
    })
}
n  &&  e.layout_json_url  &&  (e.layout_json_url.startsWith("http://")  &&  (e.layout_json_url = e.layout_json_url.replace("http://", "https://")), c.push(fetch(e.layout_json_url).then((function(e) {

    return e.json()
}))))
})), !(c.length > 0)) {

e.next = 3;
break
}
return e.next = 2, Promise.all(c);
case 2:
u = e.sent, s.push.apply(s, (0, r.default)(u));
case 3:
for (d = {

    materials: {
    },
openings: {
}
}, g = 0; g < s.length; g++)(f = s[g]).materials  &&  f.openings  &&  (m = l[g], h = m.room_id.split("_"), (y = (0, i.default)(h, 3))[0], C = y[1], _ = y[2], S = "".concat(C, "_").concat(_), d.materials[S] = f.materials, d.openings[S] = f.openings);
return e.next = 4, this.applyHardToWholeHouse(d, n, a);
case 4:
return b = e.sent, e.abrupt("return", b);
case 5:
return e.abrupt("return", void 0);
case 6:
case "end":
return e.stop()
}
}), e, this)
}))), function(e, t) {

return a.apply(this, arguments)
})
}, {

key: "applyHardToWholeHouse",
value: (n = (0, s.default)(o.default.mark((function e(t, n) {

    var a, i, r, l, s, c, u, p = arguments;
    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            a = !(p.length > 2  &&  void 0  ! ==   p[2])  ||  p[2], i = HSApp.App.getApp(), r = [], n ? r.push(n) : i.floorplan.forEachFloor((function(e) {

                r.push(e)
            })), l = [], s = 0;
        case 1:
        if (!(s < r.length)) {

            e.next = 4;
            break
        }
    return c = r[s], e.next = 2, this.applyHardToFloor(c, t, a);
    case 2:
    u = e.sent, l.push(u);
    case 3:
    s++, e.next = 1;
    break;
    case 4:
    return e.abrupt("return", l);
    case 5:
    case "end":
    return e.stop()
}
}), e, this)
}))), function(e, t) {

return n.apply(this, arguments)
})
}, {

key: "applyMoldingToFloor",
value: (t = (0, s.default)(o.default.mark((function e(t) {

    var n, a, i, r, l, s;
    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            if (!(n = p.DecorationUtil.getCeilingByFloor(t))) {

                e.next = 4;
                break
            }
        if (!p.DecorationUtil.isValidReplaceMoldingRoomType(t.roomType)) {

            e.next = 2;
            break
        }
    return e.next = 1, p.DecorationUtil.getDefaultCorniceMeta();
    case 1:
    l = e.sent, e.next = 3;
    break;
    case 2:
    l = void 0;
    case 3:
    a = l, g.ReplaceUtil.replaceNCustomizedMolding(n, a), e.next = 5;
    break;
    case 4:
    throw new Error("没有获取到房间对应的ceiling！！！");
    case 5:
    if (i = p.DecorationUtil.getStructureFaces(t), !p.DecorationUtil.isValidReplaceMoldingRoomType(t.roomType)) {

        e.next = 7;
        break
    }
return e.next = 6, p.DecorationUtil.getDefaultBaseboardMeta();
case 6:
s = e.sent, e.next = 8;
break;
case 7:
s = void 0;
case 8:
r = s, i.forEach((function(e) {

    g.ReplaceUtil.replaceMolding(e, r)
}));
case 9:
case "end":
return e.stop()
}
}), e)
}))), function(e) {

return t.apply(this, arguments)
})
}, {

key: "applyHardToFloor",
value: (e = (0, s.default)(o.default.mark((function e(t, n) {

    var a, i, r, l, s, c, u, d, f, m, h, y, v, C, _, S, b, M, P, x, w, T = arguments;
    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            if (a = !(T.length > 2  &&  void 0  ! ==   T[2])  ||  T[2], i = {

                openings: []
            }, r = Object.entries(n.materials).map((function(e) {

            return {

                roomType: e[0].split("_")[0],
                materials: e[1]
            }
    })), !((l = p.DecorationUtil.getMatchFloorData(t, r, void 0, a))  &&  l.origin  &&  l.origin.materials)) {

    e.next = 2;
    break
}
return g.ReplaceUtil.disconnectFaces(t), s = new p.ConstraintLayout(t), e.next = 1, s.getMatchedFaceMaterials(l.origin.materials, l.useMainMaterial);
case 1:
c = e.sent, g.ReplaceUtil.replaceMaterials(c), e.next = 2;
break;
case 2:
u = Object.entries(n.openings).map((function(e) {

    return {

        roomType: e[0].split("_")[0],
        openings: e[1]
    }
})), d = new p.ConstraintLayout(t), f = p.DecorationUtil.getMainDoorDataFromOrigins(u), m = d.getMatchDoors(f), h = 0;
case 3:
if (!(h < m.length)) {

    e.next = 6;
    break
}
return y = m[h], e.next = 4, g.ReplaceUtil.replaceOpening(y.target, y.info);
case 4:
v = e.sent, i.openings.push(v);
case 5:
h++, e.next = 3;
break;
case 6:
if (!((C = p.DecorationUtil.getMatchFloorData(t, u, p.EnUsageType.Opening, a))  &&  C.origin  &&  C.origin.openings)) {

    e.next = 11;
    break
}
_ = d.getMatchedOpenings(C.origin.openings), S = 0;
case 7:
if (!(S < _.length)) {

    e.next = 10;
    break
}
return b = _[S], e.next = 8, g.ReplaceUtil.replaceOpening(b.target, b.info);
case 8:
M = e.sent, i.openings.push(M);
case 9:
S++, e.next = 7;
break;
case 10:
e.next = 11;
break;
case 11:
for (P = d.getAllFloorOpenings(), x = 0; x < P.length; x++) w = P[x], g.ReplaceUtil.replaceOpeningFaces(w);
return e.abrupt("return", i);
case 12:
case "end":
return e.stop()
}
}), e)
}))), function(t, n) {

return e.apply(this, arguments)
})
}, {

key: "isSupportableRoomType",
value: function(e, t) {

    var n = [
        ["Bathroom", "MasterBathroom", "SecondBathroom", "BathroomDryArea"],
        ["Bedroom", "SecondBedroom", "MasterBedroom"]
    ];
return !(arguments.length > 2  &&  void 0  ! ==   arguments[2])  ||  arguments[2] ? n.some((function(n) {

    return n.includes(e)  &&  n.includes(t)
})) : n.some((function(t) {

return t.includes(e)
}))
}
}]);
var e,
t,
n,
a,
l,
m,
h,
C,
_,
S
}()
}
