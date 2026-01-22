/**
 * Module: module_829660
 * Original ID: 829660
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = i(n(420799)),
o = i(n(684190)),
r = i(n(999944)),
l = n(635589),
s = n(518193);
t.default = function() {

    function e() {

        (0, o.default)(this, e)
    }
return (0, r.default)(e, null, [{

        key: "getDeleteContentsRequests",
        value: function(e, t) {

            var n = s.HSApp.App.getApp(),
            i = [],
            a = n.transManager;
            return e.forEach((function(e) {

                if (!(e instanceof l.HSCore.Model.PAssembly  &&  0   == =  Object.keys(e.parents).length)) {

                    if (t) {

                        var n = l.HSCore.Util.Room.getRoomContentIn(e);
                        if (!n  ||  n.ID  ! ==   t.ID) return
                    }
                if (!e.isFlagOn(l.HSCore.Model.EntityFlagEnum.removed)) {

                    var o = a.createRequest(HSFPConstants.RequestType.DeleteProduct, [e]);
                    i.push(o)
                }
        }
})), i
}
}, {

key: "getDeleteFaceDecorationsRequests",
value: function(t) {

    var n = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : [],
    i = s.HSApp.App.getApp(),
    o = [],
    r = i.transManager,
    c = [];
    if (t) {

        var u, d, p = t.roomInfos[0];
        if (!p) return [];
        p.ceilings  &&  (u = c).push.apply(u, (0, a.default)(p.ceilings)), p.floors  &&  (d = c).push.apply(d, (0, a.default)(p.floors)), p.faces  &&  (c = c.concat(p.faces), p.faces.forEach((function(t) {

            o.xPushCollection(e.getDeleteFaceMoldingRequests(t))
        })))
} else {

var g = i.floorplan.scene.activeLayer;
0   == =  n.length  &&  n.push(g), n.forEach((function(t) {

    t.forEachSlab((function(e) {

        e.forEachFace((function(e) {

            c.push(e)
        }))
})), t.forEachFace((function(t) {

var n = t.getMaster();
n instanceof l.HSCore.Model.Opening  &&  n.getBottomFaces().includes(t)  ||  (c.push(t), o.xPushCollection(e.getDeleteFaceMoldingRequests(t)))
}))
}))
}
var h = s.HSApp.PaintPluginHelper.Enum.PaintCmdMessageEnum;
return c.forEach((function(e) {

    if (e.material  &&  e.material.mixpaint) {

        var t, n = null   == =  (t = e.getMaster())  ||  void 0   == =  t ? void 0 : t.getFaceType(e),
        i = [e, n, {

                msg: h.clearMaterial
            }],
    a = r.createRequest(HSFPConstants.RequestType.EditMaterial, i);
    o.push(a)
}
})), o
}
}, {

key: "getDeletedDoorStoneRequests",
value: function(e) {

    var t = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : [],
    n = [],
    i = s.HSApp.App.getApp(),
    a = i.transManager,
    o = function(e) {

        var t = a.createRequest(HSFPConstants.RequestType.ChangeDoorStoneStatus, [e, !1]);
        n.push(t)
    };
if (e) e.structureFaces.forEach((function(e) {

    e.openings.forEach(o)
}));
else {

    var r = i.floorplan.scene.activeLayer;
    0   == =  t.length  &&  t.push(r), t.forEach((function(e) {

        return e.forEachOpening(o)
    }))
}
return n
}
}, {

key: "getDeleteFaceMoldingRequests",
value: function(e) {

    var t = [],
    n = s.HSApp.App.getApp().transManager,
    i = l.HSCore.Model.MoldingTypeEnum.Baseboard,
    a = l.HSCore.Model.MoldingTypeEnum.Cornice;
    if (e.getMolding(i)) {

        var o = n.createRequest(HSFPConstants.RequestType.AddWallFaceMolding, [void 0, e, i]);
        t.push(o)
    }
if (e.getMolding(a)) {

    var r = n.createRequest(HSFPConstants.RequestType.AddWallFaceMolding, [void 0, e, a]);
    t.push(r)
}
return t
}
}, {

key: "getDeleteCustomizedPMModelsRequests",
value: function(e, t) {

    var n = s.HSApp.App.getApp(),
    i = [],
    a = n.transManager;
    return e.forEach((function(e) {

        if (e instanceof l.HSCore.Model.CustomizedPMModel  &&  !e.isFlagOn(l.HSCore.Model.EntityFlagEnum.removed)) {

            var n = e.getAllChildren();
            if (t) n.forEach((function(e) {

                var n = e.getHostRoom(),
                o = n  &&  n[0];
                if (o  &&  o.ID   == =  t.ID) {

                    var r = a.createRequest(HSFPConstants.RequestType.DeleteCustomizedPMInstanceModel, [
                        [e]
                    ]);
                i.push(r)
            }
    }));
else if (n  &&  n.length) {

    var o = a.createRequest(HSFPConstants.RequestType.DeleteCustomizedPMInstanceModel, [n]);
    i.push(o)
}
}
})), i
}
}])
}()
}
