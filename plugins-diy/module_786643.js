/**
 * Module: module_786643
 * Original ID: 786643
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    o = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.detectBoards = function(e, t) {

    var n = {

        x: t.x,
        y: t.y,
        z: t.z
    };
n.z  +=  .01,
t instanceof r.HSCore.Model.PModel ? (n = u(n, e), p(e, n, t)) : p(e, n)
},
t.getDistanceToContent = t.getDistToLine = t.getCuttedSide = t.getClosetLineToPoint = t.getClosetDistLineToPoint = t.getCaditateCabinet = t.distanceBetween = void 0,
t.getDoor = v,
t.getDoorGap = void 0,
t.getDoorMaterial = function(e) {

    var t;
    return e.forEachChild((function(e) {

        if ("doorAssembly"   == =  e.localId  &&  e instanceof r.HSCore.Model.PContent) {

            var n = Object.values(e.children)[0],
            a = Object.values(n.children)[0];
            if (a) {

                var o = Object.values(a.children)[0];
                t = o.getMaterial("cbnt_body")
            }
    }
})),
t
},
t.getLinesConnectPoints = void 0,
t.getOutline = function(e) {

    var t = c(e),
    n = v(e);
    if (n) {

        var a = c(n);
        t[0] = a[0],
        t[1] = a[1]
    }
return t
},
t.getRegion4Mouseover = function() {

    var e = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : void 0,
    t = HSDevice.Mouse.mouseAux3d._interactor._pickResults  ||  HSDevice.Mouse.mouse3d._interactor._pickResults;
    if (!t) return;
    for (var n = HSApp.App.getApp().selectionManager.selected(), a = 0; a < t.length; a++) {

        var o = t[a].viewObject.entity;
        if (o  &&  o.parents  &&  (!n  ||  1  ! ==   n.length  ||  !b(o, n[0]))) {

            var i = t[a].point,
            l = Object.values(o.parents)[0];
            if (l) {

                var s = l.contentType  &&  l.contentType.isTypeOf(r.HSCatalog.ContentTypeEnum.ext_CabinetBody),
                c = !!e  ||  0   == =  a;
                if (o  ! ==   e  &&  l  &&  l.contentType  &&  s  &&  c) {

                    var f = HSApp.View.T3d.Util.ViewSpaceToModelSpace(i),
                    h = f,
                    m = g(f),
                    y = p(l, m, e);
                    if (y.frontEntity  &&  !y.upEntity) {

                        var _ = d(h, l);
                        _.y = y.frontEntity.y - l.states.ID_board_thickness.__value / 2;
                        var v = u(_, l),
                        C = g(v);
                        y = p(l, C, e)
                    }
                return {

                    rayPoint: f,
                    region: y
                }
        }
}
}
}
},
t.isCabientOrWardrobe = t.isCabient = t.isBaseCornerCabinet = t.getValueByPath = t.getSnapLines = void 0,
t.isCabinetHasZipboard = function(e) {

    var t = !1;
    return Object.values(e.contents).forEach((function(e) {

        C(e)  &&  (t = !0)
    })),
t
},
t.isEntityIncludeIn = b,
t.isWallCornetCabinet = t.isTopBaseWardrobe = t.isRightAngleCabinet = t.isOpenLShapeCabinet = t.isLightboard = t.isFloorBaseWardrobe = t.isFiveEdgsCabinet = void 0,
t.isZipboard = C,
t.vect = t.shouldAttachWall = void 0;
var i = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    a = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var i,
        r,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  o(e)  &&  "function"  !=  typeof e) return l;
    if (i = t ? a : n) {

        if (i.has(e)) return i.get(e);
        i.set(e, l)
    }
for (var s in e) "default"  ! ==   s  &&  {
}.hasOwnProperty.call(e, s)  &&  ((r = (i = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, s))  &&  (r.get  ||  r.set) ? i(l, s, r) : l[s] = e[s]);
return l
}(e, t)
}(n(336612)),
r = n(635589),
l = a(n(565274));
var s = n(496933),
c = s.getProfile,
d = s.convert2Local,
u = s.convert2Model,
p = s.detectBoardsByModelPt,
g = s.adjustPt2Camera,
f = (t.getValueByPath = function(e, t) {

    return e.reduce((function(e, t) {

        return e  &&  e[t] ? e[t] : null
    }), t)
}, t.vect = function(e, t) {

var n = new i.Vector3(e.x, e.y, e.z);
return new i.Vector3(t.x, t.y, t.z).clone().sub(n)
}, t.getLinesConnectPoints = function(e) {

for (var t = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : 0, n = [], a = e.length, o = 1; o  <=  a; ++o) {

    var r = e[o - 1],
    l = e[o   == =  a ? 0 : o],
    s = new i.Vector3(r.x, r.y, t),
    c = new i.Vector3(l.x, l.y, t),
    d = new i.Line3(s, c);
    n.push(d)
}
return n
}),
h = (t.getClosetLineToPoint = function(e, t) {

    for (var n = t.length, a = null, o = null, i = 0; i < n; ++i) {

        var r = t[i],
        l = h(e, r);
        (null   == =  o  ||  l < o)  &&  (o = l, a = r)
    }
return a
}, function(e, t) {

var n = HSApp.App.getApp().getActive2DView(),
a = new i.Vector3(e.x, e.y, n ? 0 : e.z),
o = t.closestPointToPoint(a),
r = y(o, t.start),
l = y(o, t.end);
return y(a, r < l ? t.start : t.end)
}),
m = t.getDistanceToContent = function(e, t) {

    var n = !(arguments.length > 2  &&  void 0  ! ==   arguments[2])  ||  arguments[2],
    a = c(t),
    o = f(a, n ? 0 : t.z),
    i = null;
    return o.forEach((function(t) {

        var n = h(e, t);
        (null   == =  i  ||  n < i)  &&  (i = n)
    })),
i
},
y = t.distanceBetween = function(e, t) {

    var n = new i.Vector3(e.x, e.y, e.z),
    a = new i.Vector3(t.x, t.y, t.z);
    return n.distanceTo(a)
},
_ = t.isCabient = function(e) {

    return e instanceof r.HSCore.Model.PAssembly  &&  e.contentType.isTypeOf(r.HSCatalog.ContentTypeEnum.CustomizedCabinet)
};
t.isCabientOrWardrobe = function(e) {

    return e instanceof r.HSCore.Model.PAssembly  &&  (e.contentType.isTypeOf(r.HSCatalog.ContentTypeEnum.CustomizedCabinet)  ||  e.contentType.isTypeOf(r.HSCatalog.ContentTypeEnum.CustomizedWardrobe))
},
t.isFloorBaseWardrobe = function(e) {

    return e instanceof r.HSCore.Model.PAssembly  &&  e.contentType.isTypeOf(r.HSCatalog.ContentTypeEnum.ext_FloorBasedWardrobe)
},
t.isTopBaseWardrobe = function(e) {

    return e instanceof r.HSCore.Model.PAssembly  &&  e.contentType.isTypeOf(r.HSCatalog.ContentTypeEnum.ext_TopWardrobe)
},
t.shouldAttachWall = function(e) {

    return e instanceof r.HSCore.Model.PAssembly  &&  (e.contentType.isTypeOf(r.HSCatalog.ContentTypeEnum.WallCabinet)  ||  e.contentType.isTypeOf(r.HSCatalog.ContentTypeEnum.WallWardrobe))
},
t.getCaditateCabinet = function(e, t, n) {

    var a = {

        x: e.x,
        y: e.y,
        z: 0
    },
o = HSApp.App.getApp().floorplan,
i = r.HSCore.Util.Room.getRoomContentIn(e);
if (i) {

    var l = [];
    o.forEachPAssembly((function(t) {

        var a;
        _(a = t)  &&  a.isContentInRoom(i, !0)  &&  a  ! ==   e  &&  ("function"  !=  typeof n  ||  n(a))  &&  l.push(t)
    }));
var s = null,
c = null;
return l.forEach((function(n) {

    var o = m(a, n),
    i = Math.max(e.XLength, e.YLength) / 2;
    (null   == =  c  ||  o < c)  &&  o - i  <=  t  &&  (s = n, c = o)
})),
s
}
};

function v(e) {

    var t;
    return Object.values(e.children).forEach((function(e) {

        e instanceof r.HSCore.Model.PContent  &&  "doorAssembly"   == =  e.localId  &&  (t = Object.values(e.children)[0])
    })),
t
}

function C(e) {

    return e.contentType.isTypeOf(r.HSCatalog.ContentTypeEnum.CabinetZipBoardL)  ||  e.contentType.isTypeOf(r.HSCatalog.ContentTypeEnum.CabinetZipBoardI)
}
t.isLightboard = function(e) {

    return e.contentType.isTypeOf(r.HSCatalog.ContentTypeEnum.CabinetLightBoard)
};

function b(e, t) {

    if (!(e  &&  t  &&  e.ID  &&  t.ID)) return !1;
    if (e.ID   == =  t.ID) return !0;
    if (Object.values(t.children).length)
    for (var n = 0, a = Object.values(t.children); n < a.length; n++) {

        if (b(e, a[n])) return !0
    }
return !1
}
t.getSnapLines = function(e) {

    var t = c(e),
    n = v(e);
    if (!n) return [t[2],
        t[3]];
    var a,
    o = c(n),
    i = (a = o, t.filter((function(e) {

        return a.find((function(t) {

            return r.HSCore.Util.Math.isSamePoint(e, t)
        }))
})));
return f(t).filter((function(e) {

    return 1   == =  i.filter((function(t) {

        return r.HSCore.Util.Math.isPointInLineSegment(t, e.start, e.end)
    })).length
}))
};
var S = t.getDistToLine = function(e, t) {

    return l.default.LineUtils.getClosestPointOfSegment(t, e).distanceTo(e)
};
t.getClosetDistLineToPoint = function(e, t) {

    var n,
    a;
    return t.forEach((function(t, o) {

        var i = S(e, t);
        (void 0   == =  a  ||  i < a)  &&  (a = i, n = t)
    })),
n
},
t.isFiveEdgsCabinet = function(e) {

    return c(e).length > 6
},
t.isRightAngleCabinet = function(e) {

    var t,
    n = e.getChild("doorAssembly");
    if (n) {

        var a = ["opening=72"],
        o = !0;
        return n._content  &&  n._content.metadata  &&  (o = !(!(t = n._content.metadata.userFreeData)  ||  !t.defaultValues  ||  t.defaultValues.find((function(e) {

            var t = e.equation.toLowerCase().split(" ").join("");
            return a.every((function(e) {

                return t.indexOf(e)  >=  0
            }))
    })))),
!o
}
return !1
},
t.isBaseCornerCabinet = function(e) {

    return c(e).length > 6  &&  e.contentType.isTypeOf("base cabinet")
},
t.isWallCornetCabinet = function(e) {

    return c(e).length > 6  &&  e.contentType.isTypeOf("wall cabinet")
},
t.getDoorGap = function(e) {

    var t = 0;
    return e.forEachState((function(e) {

        "ID_door_gap"   == =  e.localId  &&  (t = e.value)
    })),
t
},
t.getCuttedSide = function(e) {

    var t;
    return e.forEachState((function(e) {

        "ID_active_shape"   == =  e.localId  &&  (t = e.value)
    })),
t
},
t.isOpenLShapeCabinet = function(e) {

    return Object.values(e.contents).find((function(e) {

        return e.contentType.isTypeOf(r.HSCatalog.ContentTypeEnum.CabinetComponent)
    }))
}
}
