/**
 * Module: DesignInfoExtractor
 * Original ID: 918448
 * Exports: DesignInfoExtractor
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.DesignInfoExtractor = void 0;
var o = a(n(796219)),
i = a(n(420799)),
r = a(n(797560)),
l = a(n(751224)),
s = a(n(684190)),
c = a(n(999944)),
d = n(635589),
u = n(111968),
p = n(651131),
g = n(650202),
f = n(939154),
h = n(394359),
m = n(339381);

function y(e, t) {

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

function _(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? y(Object(n), !0).forEach((function(t) {

        (0, r.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : y(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}

function v(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return C(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? C(e, t) : void 0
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

function C(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
    return a
}
var b = d.HSConstants.Constants.DEFAULT_FLOOR_MATERIAL.seekId,
S = d.HSConstants.Constants.DEFAULT_CEILING_MATERIAL.seekId;
t.DesignInfoExtractor = function() {

    return (0, c.default)((function e() {

        (0, s.default)(this, e), this._floorplan = void 0, this._app = HSApp.App.getApp(), this.designInfo = void 0, this.layer = void 0, this._floorplan = HSApp.App.getApp().floorplan, this.layer = this._floorplan.scene.rootLayer
    }), [{

        key: "extractFromBom",
        value: (n = (0, l.default)(o.default.mark((function e() {

            var t, n, a, i, r, l, s, c, d, u, p, g, y, C, b, S, w, I, M, A, T, x, E, k, P, H, D, R, z, B, L, U, O, F, N, W, V, j, q, G, Q, Y, Z, X, K, J, $;
            return o.default.wrap((function(e) {

                for (;;) switch (e.prev = e.next) {

                    case 0:
                    return t = HSApp.Util.Layer.getLayerGrossFloorArea(this.layer), n = HSApp.Util.Layer.getLayerGrossInternalArea(this.layer), a = this._app.pluginManager.plugins["hsw.plugin.Bomservice.Plugin"], e.next = 1, a.processBom4(void 0, {

                        isGetObstaclePath: !1
                    });
                case 1:
                i = e.sent, r = new h.DesignInfoContext(i), l = r.rooms, s = [], c = v(l), e.prev = 2, c.s();
                case 3:
                if ((d = c.n()).done) {

                    e.next = 6;
                    break
                }
            return u = d.value, p = this._floorplan.getEntityById(u.instance.id), g = m.BomDataAdapter.getFloorPave(r, u), y = g.floorMaterialSeekId, C = g.floorMaterialCategoryId, b = g.floorPaveType, S = m.BomDataAdapter.getWallPave(r, u), w = S.wallPaveType, I = S.wallMaterialSeekId, M = S.wallMaterialCategoryId, A = this._getContentsInRoom(p), x = s, E = u.instance.id, k = u.getParameterValue("type"), P = u.getParameterValue("area"), H = p.roomTypeDisplayName, D = this._getMoldingInfo(p), R = m.BomDataAdapter.getOpeningTypeInfo(r, u), z = m.BomDataAdapter.updateWallInfo(p), B = m.BomDataAdapter.getStructureInfo(r, u), L = m.BomDataAdapter.getFurnitureInfo(r, u), U = m.BomDataAdapter.getCeilingType(r, u), O = m.BomDataAdapter.getBackgroundWallType(r, u), F = m.BomDataAdapter.hasPlatform(r, u), N = m.BomDataAdapter.hasDIY(r, u), W = m.BomDataAdapter.hasCornice(r, u), V = m.BomDataAdapter.hasBaseBoard(r, u), j = m.BomDataAdapter.hasCustomization(r, u), q = y, G = C, Q = b, Y = w, Z = I, X = M, K = A, e.next = 4, (0, f.determineRoomType)(A);
            case 4:
            J = e.sent, x.push.call(x, {

                id: E,
                type: k,
                area: P,
                name: H,
                molding_info: D,
                opening_category_info: R,
                wall_info: z,
                struct_info: B,
                furniture_info: L,
                ceilingType: U,
                backgroundWallType: O,
                hasPlatform: F,
                hasDIY: N,
                hasCornice: W,
                hasBaseBoard: V,
                hasCustomizedModel: j,
                floorMaterialSeekId: q,
                floorMaterialCategoryId: G,
                floorPaveType: Q,
                wallPaveType: Y,
                wallMaterialSeekId: Z,
                wallMaterialCategoryId: X,
                contents_in_room: K,
                estimatedRoomType: J
            });
        case 5:
        e.next = 3;
        break;
        case 6:
        e.next = 8;
        break;
        case 7:
        e.prev = 7, $ = e.catch(2), c.e($);
        case 8:
        return e.prev = 8, c.f(), e.finish(8);
        case 9:
        return T = {

            room: s,
            grossFloorArea: t,
            innerArea: n,
            beamInfo: this._getBeamInfo(),
            outdoorFloorInfo: this._getOutdoorAreaInfo(),
            layers: this._getLayersInfo()
        }, this.designInfo = _({
    }, T), e.abrupt("return", T);
case 10:
case "end":
return e.stop()
}
}), e, this, [
[2, 7, 8, 9]
])
}))), function() {

return n.apply(this, arguments)
})
}, {

key: "_getLayersInfo",
value: function() {

    var e = this,
    t = [];
    return this._floorplan.scene.forEachLayer((function(n) {

        var a = d.HSCore.Util.Layer.getLayerIndex(n),
        o = [];
        n.forEachRoom((function(e) {

            return o.push(e)
        }));
    var i = e._getAllContentsOfLayer(n);
    0  ! ==   a  &&  t.push({

        layerIndex: d.HSCore.Util.Layer.getLayerIndex(n),
        altitude: d.HSCore.Util.Layer.getAltitude(n),
        height: d.HSCore.Util.Layer.getLayerHeight(n),
        grossFloorArea: HSApp.Util.Layer.getLayerGrossFloorArea(n),
        innerArea: HSApp.Util.Layer.getLayerGrossInternalArea(n),
        roomIds: o.map((function(e) {

            return e.id
        })),
    contentCount: i.length
})
})), t
}
}, {

key: "_getMoldingInfo",
value: function(e) {

    var t = [];
    return e.forEachStructureFace((function(e) {

        var n, a, o = void 0;
        null  ! ==   (n = e.moldings.cornice)  &&  void 0  ! ==   n  &&  n.length  &&  ((o = o  ||  {

            faceId: e.id
        }).cornice = e.moldings.cornice.map((function(e) {

        return {

            seekId: e.seekId,
            material: {

                seekId: e.material.seekId
            }
    }
}))), null  ! ==   (a = e.moldings.baseboard)  &&  void 0  ! ==   a  &&  a.length  &&  ((o = o  ||  {

faceId: e.id
}).baseboard = e.moldings.baseboard.map((function(e) {

return {

    seekId: e.seekId,
    material: {

        seekId: e.material.seekId
    }
}
}))), o  &&  t.push(o)
})), t
}
}, {

key: "_getAllContentsOfLayer",
value: function(e) {

    var t = [],
    n = HSApp.Util.Recommend.getDecorativeContentsEnum();
    return e.forEachContent((function(e) {

        n.some((function(t) {

            return e.contentType.isTypeOf(t)
        }))  ||  e.contentType.isTypeOf(d.HSCatalog.ContentTypeEnum.ext_window)  ||  e.isFlagOn(d.HSCore.Model.EntityFlagEnum.hidden)  ||  e.isFlagOn(d.HSCore.Model.EntityFlagEnum.removed)  ||  (e instanceof d.HSCore.Model.Group ? t.push.apply(t, (0, i.default)(e.toFlatMemberList(!0))) : t.push(e))
})), t
}
}, {

key: "extractMetaFromBom",
value: (t = (0, l.default)(o.default.mark((function e() {

    var t, n, a, i, r, l, s, c, f, h = this;
    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return e.next = 1, this.extractFromBom();
            case 1:
            t = e.sent, n = [], a = v(t.room), e.prev = 2, r = o.default.mark((function e() {

                var t, a, r, l, s, c, p, g, f, m, y, _, C, b, S, w, I, M, A, T, x;
                return o.default.wrap((function(e) {

                    for (;;) switch (e.prev = e.next) {

                        case 0:
                        for (x in t = i.value, a = t.type, r = t.name, l = t.area, s = t.id, c = t.floorMaterialSeekId, p = t.floorMaterialCategoryId, g = t.floorPaveType, f = t.wallPaveType, m = t.wallMaterialSeekId, y = t.wallMaterialCategoryId, _ = t.ceilingType, C = t.backgroundWallType, b = t.hasPlatform, S = t.hasDIY, w = t.hasCornice, I = t.hasBaseBoard, M = t.hasCustomizedModel, (A = {
                        }).contentsInRoom = function(e) {

                        return e.contents_in_room
                    }, A.estimatedRoomType = function(e) {

                    return e.estimatedRoomType
                }, A.windowTypes = function(e) {

                var t, n = new Set,
                a = v(e.opening_category_info);
                try {

                    var o = function() {

                        var e = t.value,
                        a = u.windowCategories.find((function(t) {

                            return t.categoryId   == =  e.categoryId
                        }));
                    a  &&  n.add(a.name)
                };
            for (a.s(); !(t = a.n()).done;) o()
        } catch (e) {

        a.e(e)
    } finally {

    a.f()
}
return Array.from(n)
}, A.doorTypes = function(e) {

var t, n = new Set,
a = v(e.opening_category_info);
try {

    var o = function() {

        var e = t.value,
        a = u.doorCategories.find((function(t) {

            return t.categoryId   == =  e.categoryId
        }));
    a  &&  n.add(a.name)
};
for (a.s(); !(t = a.n()).done;) o()
} catch (e) {

a.e(e)
} finally {

a.f()
}
return Array.from(n)
}, A.structureTypes = function(e) {

var t, n = new Set,
a = v(e.struct_info);
try {

    for (a.s(); !(t = a.n()).done;) {

        var o = t.value;
        n.add(o.name)
    }
} catch (e) {

a.e(e)
} finally {

a.f()
}
return Array.from(n)
}, A.hasArcWall = function(e) {

var t;
return !(null   == =  (t = e.wall_info)  ||  void 0   == =  t  ||  !t.some((function(e) {

    return "ac2"   == =  e.curveType
})))
}, A.hasStairs = function(e) {

return e.furniture_info.some((function(e) {

    return (0, u.isFurnitureInfoMatchCategory)(e, u.stairsCategory)
}))
}, A.layerIndex = function() {

var e = h._floorplan.getEntityById(s).getUniqueParent();
return d.HSCore.Util.Layer.getLayerIndex(e)
}, A.contentCount = function(e) {

return e.furniture_info.length
}, A.hasAppliance = function(e) {

return e.furniture_info.some((function(e) {

    return (0, u.isFurnitureInfoMatchCategories)(e, u.applianceCategories)
}))
}, A.hasKitchenAppliance = function(e) {

return e.furniture_info.some((function(e) {

    return (0, u.isFurnitureInfoMatchCategories)(e, u.kitchenApplianceCategories)
}))
}, A.hasBathContent = function(e) {

return e.furniture_info.some((function(e) {

    return (0, u.isFurnitureInfoMatchCategories)(e, u.bathCategories)
}))
}, A.largeContentTypes = function(e) {

var t = new Set;
return e.furniture_info.forEach((function(e) {

    (0, u.isFurnitureInfoMatchCategories)(e, u.bedCategories)  &&  t.add("床"), (0, u.isFurnitureInfoMatchCategories)(e, u.sofaCategories)  &&  t.add("沙发"), (0, u.isFurnitureInfoMatchCategories)(e, u.cabinetShelfTableCategories)  &&  t.add("柜架几"), (0, u.isFurnitureInfoMatchCategories)(e, u.tableCategories)  &&  t.add("桌"), (0, u.isFurnitureInfoMatchCategories)(e, u.chairCategories)  &&  t.add("椅")
})), Array.from(t).join(", ")
}, T = {

id: s,
type: a,
name: r,
area: l,
floorPaveType: g,
floorMaterialSeekId: c,
floorMaterialCategoryId: p,
wallPaveType: f,
wallMaterialSeekId: m,
wallMaterialCategoryId: y,
ceilingType: _,
backGroundWallType: C,
hasPlatform: b,
hasDIY: S,
hasCornice: w,
hasBaseBoard: I,
hasCustomizedModel: M
}, A) A.hasOwnProperty(x)  &&  (T[x] = A[x](t));
n.push(T);
case 1:
case "end":
return e.stop()
}
}), e)
})), a.s();
case 3:
if ((i = a.n()).done) {

    e.next = 5;
    break
}
return e.delegateYield(r(), "t0", 4);
case 4:
e.next = 3;
break;
case 5:
e.next = 7;
break;
case 6:
e.prev = 6, f = e.catch(2), a.e(f);
case 7:
return e.prev = 7, a.f(), e.finish(7);
case 8:
for (c in (l = {

    ceilingType: function() {

        return n.some((function(e) {

            return "customized"   == =  e.ceilingType
        })) ? "customized" : n.some((function(e) {

        return "model"   == =  e.ceilingType
    })) ? "model" : "none"
},
backGroundWallType: function() {

    return n.some((function(e) {

        return "customized"   == =  e.backGroundWallType
    })) ? "customized" : n.some((function(e) {

    return "model"   == =  e.backGroundWallType
})) ? "model" : "none"
},
hasPlatform: function() {

    return n.some((function(e) {

        return e.hasPlatform
    }))
},
hasDiy: function() {

    return n.some((function(e) {

        return e.hasDIY
    }))
},
hasCornice: function() {

    return n.some((function(e) {

        return e.hasCornice
    }))
},
hasBaseboard: function() {

    return n.some((function(e) {

        return e.hasBaseBoard
    }))
},
windowTypes: function() {

    return Array.from(n.reduce((function(e, t) {

        return t.windowTypes.forEach((function(t) {

            return e.add(t)
        })), e
}), new Set))
},
doorTypes: function() {

    return Array.from(n.reduce((function(e, t) {

        return t.doorTypes.forEach((function(t) {

            return e.add(t)
        })), e
}), new Set))
},
structureTypes: function() {

    var e, a = n.reduce((function(e, t) {

        return t.structureTypes.forEach((function(t) {

            return e.add(t)
        })), e
}), new Set);
return t.beamInfo.forEach((function(e) {

    return a.add(e.name)
})), null  ! ==   (e = t.outdoorFloorInfo)  &&  void 0  ! ==   e  &&  e.length  &&  a.add("外部区域"), Array.from(a)
},
hasArcWall: function() {

    return n.some((function(e) {

        return e.hasArcWall
    }))
},
hasMultilayer: function() {

    return h._floorplan.scene.getLayersInOrder().length > 3
},
hasStairs: function() {

    return n.some((function(e) {

        return e.hasStairs
    }))
},
hasCustomizeModel: function() {

    return n.some((function(e) {

        return e.hasCustomizedModel
    }))
},
layers: function() {

    return t.layers
}
}).contentCount = function(e) {

return e.layers.reduce((function(e, t) {

    return e  +=  t.contentCount
}), 0)
}, l.contentMaterialReplacementsCount = function(e) {

return e.room.reduce((function(e, t) {

    return e  +=  t.furniture_info.reduce((function(e, t) {

        return e  +=  Object.values(t.materials).length
    }), 0)
}), 0)
}, l.accessoryCount = function(e) {

return e.room.reduce((function(e, t) {

    return e  +=  t.furniture_info.filter((function(e) {

        return (0, u.isFurnitureInfoMatchCategories)(e, u.accessoryCategories)
    })).length
}), 0)
}, l.largeContentTypes = function(e) {

var t = new Set;
return e.room.forEach((function(e) {

    e.furniture_info.forEach((function(e) {

        (0, u.isFurnitureInfoMatchCategories)(e, u.bedCategories)  &&  t.add("床"), (0, u.isFurnitureInfoMatchCategories)(e, u.sofaCategories)  &&  t.add("沙发"), (0, u.isFurnitureInfoMatchCategories)(e, u.cabinetShelfTableCategories)  &&  t.add("柜架几"), (0, u.isFurnitureInfoMatchCategories)(e, u.tableCategories)  &&  t.add("桌"), (0, u.isFurnitureInfoMatchCategories)(e, u.chairCategories)  &&  t.add("椅")
    }))
})), Array.from(t)
}, l.hasBathContent = function(e) {

return e.room.some((function(e) {

    return e.furniture_info.some((function(e) {

        return (0, u.isFurnitureInfoMatchCategories)(e, u.bathCategories)
    }))
}))
}, l.hasKitchenAppliance = function(e) {

return e.room.some((function(e) {

    return e.furniture_info.some((function(e) {

        return (0, u.isFurnitureInfoMatchCategories)(e, u.kitchenApplianceCategories)
    }))
}))
}, l.hasChandelier = function(e) {

return e.room.some((function(e) {

    return e.furniture_info.some((function(e) {

        return (0, u.isFurnitureInfoMatchCategories)(e, u.chandelierCategories)
    }))
}))
}, l.hasCeilingLight = function(e) {

return e.room.some((function(e) {

    return e.furniture_info.some((function(e) {

        return (0, u.isFurnitureInfoMatchCategories)(e, u.ceilingLightCategories)
    }))
}))
}, l.hasSpotlight = function(e) {

return e.room.some((function(e) {

    return e.furniture_info.some((function(e) {

        return (0, u.isFurnitureInfoMatchCategories)(e, u.spotlightCategories)
    }))
}))
}, l.hasAppliance = function(e) {

return e.room.some((function(e) {

    return e.furniture_info.some((function(e) {

        return (0, u.isFurnitureInfoMatchCategories)(e, u.applianceCategories)
    }))
}))
}, l.hasKitchenIsland = function(e) {

return e.room.some((function(e) {

    return e.furniture_info.some((function(e) {

        return (0, u.isFurnitureInfoMatchCategories)(e, u.kitchenIslandCategories)
    }))
}))
}, l.hasBalcony = function(e) {

return e.room.some((function(e) {

    return u.BALCONY_ROOM_TYPES.includes(e.type)
}))
}, l.isIntelligentLightTemplate = function() {

return !!h._floorplan.renderOptions.currentTemplate.intelligent
}, l.intelligentLightTemplateName = function() {

var e = h._floorplan.renderOptions.currentTemplate.name;
return (0, p.lightTemplateNameToChinese)(e)
}, l.isManualLightTemplate = function() {

return void 0  ! ==   h._floorplan.renderOptions.currentGroup
}, l.manualLightBasedTemplateName = function() {

return Object.values(h._floorplan.lightgroups).map((function(e) {

    return (0, p.lightTemplateNameToChinese)(e.appliedTemplate)
}))
}, l.manualLightTemplateCount = function() {

return Object.values(h._floorplan.lightgroups).length
}, l.hasPhysicalLights = function() {

for (var e = 0, t = Object.values(h._floorplan.lightgroups); e < t.length; e++) {

    var n, a = t[e];
    if (null  !=  a  &&  null  ! ==   (n = a.members)  &&  void 0  ! ==   n  &&  n.length) {

        var o, i = v(a.members);
        try {

            for (i.s(); !(o = i.n()).done;) {

                var r = o.value;
                if (d.HSCore.Model.Light.isPhysicalLight(r)) return !0
            }
    } catch (e) {

    i.e(e)
} finally {

i.f()
}
}
}
return !1
}, l.hasChangedIES = function() {

var e = !1,
t = h._floorplan.renderOptions.currentGroup;
if (void 0  ! ==   t) {

    var n = h._floorplan.lightgroups[t];
    n  &&  (e = n.members.some((function(e) {

        return !!e.IES
    })))
}
return e
}, l.outersceneName = function() {

for (var e = h._floorplan.skybox.name, t = e, n = 0, a = Object.values(g.BuiltinHdrGroups); n < a.length; n++) {

    var o, i = v(a[n]);
    try {

        for (i.s(); !(o = i.n()).done;) {

            var r = o.value;
            if (r.key   == =  e) {

                t = r.label;
                break
            }
    }
} catch (e) {

i.e(e)
} finally {

i.f()
}
if (t  ! ==   e) break
}
return t
}, s = {

area: t.grossFloorArea,
roomCount: n.length,
rooms: n
}, l) l.hasOwnProperty(c)  &&  (s[c] = l[c](t));
return s.rooms = n.map((function(e) {

    var t = e.id,
    n = e.type,
    a = e.name,
    o = e.area,
    i = e.floorPaveType,
    r = e.floorMaterialSeekId,
    l = e.floorMaterialCategoryId,
    s = e.wallMaterialCategoryId,
    c = e.wallMaterialSeekId,
    d = e.wallPaveType,
    u = e.layerIndex,
    p = e.contentCount,
    g = e.hasAppliance,
    f = e.hasKitchenAppliance,
    h = e.hasBathContent,
    m = e.largeContentTypes,
    y = e.contentsInRoom,
    _ = e.estimatedRoomType;
    return {

        id: t,
        type: n,
        name: a,
        area: o,
        layerIndex: u,
        isDefaultFloorMaterial: r   == =  b,
        floorPaveType: i,
        floorMaterialSeekId: r,
        floorMaterialCategoryId: l,
        isDefaultWallMaterial: c   == =  S,
        wallMaterialCategoryId: s,
        wallMaterialSeekId: c,
        wallPaveType: d,
        contentCount: p,
        hasAppliance: g,
        hasKitchenAppliance: f,
        hasBathContent: h,
        largeContentTypes: m,
        contentsInRoom: y,
        estimatedRoomType: _
    }
})), e.abrupt("return", {

designMeta: s,
designInfo: t
});
case 9:
case "end":
return e.stop()
}
}), e, this, [
[2, 6, 7, 8]
])
}))), function() {

return t.apply(this, arguments)
})
}, {

key: "_getContentsInRoom",
value: function(e) {

    var t = [],
    n = e.getUniqueParent();
    return n instanceof d.HSCore.Model.Layer  &&  n.forEachContent((function(n) {

        return n.isContentInRoom(e)  &&  t.push({

            entityId: n.id,
            seekId: n.metadata.seekId,
            contentType: n.metadata.contentType.getTypeString(),
            categoryId: n.metadata.categories[0]
        })
})), t
}
}, {

key: "_getBeamInfo",
value: function() {

    var e = [];
    return this.layer.forEachBeam((function(t) {

        e.push(_(_({
        }, u.beamCategory), {
    }, {

    type: "beam",
    id: t.id
}))
})), e
}
}, {

key: "_getOutdoorAreaInfo",
value: function() {

    var e = [];
    return this._floorplan.scene.outdoorLayer.forEachFloor((function(t) {

        e.push({

            type: "outdoorFloor",
            id: t.id
        })
})), e
}
}], [{

key: "determineRoomType",
value: (e = (0, l.default)(o.default.mark((function e(t) {

    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return e.abrupt("return", (0, f.determineRoomType)(t));
            case 1:
            case "end":
            return e.stop()
        }
}), e)
}))), function(t) {

return e.apply(this, arguments)
})
}]);
var e,
t,
n
}()
}
