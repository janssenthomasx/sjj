/**
 * Module: SubObstacle
 * Original ID: 496933
 * Exports: SubObstacle, ZRotation
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    o = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.SubObstacle = void 0,
t.addConstraint = Me,
t.adjustGapofAttachedContent = function(e, t, n) {

    if (!(e instanceof d.HSCore.Model.PAssembly  &&  t instanceof d.HSCore.Model.Content)) return;
    var a = e.getStateById("id_attachcontent_gap_top"),
    o = e.getStateById("id_attachcontent_gap_left"),
    i = e.getStateById("id_attachcontent_gap_right"),
    r = e.getStateById("id_attachcontent_gap_back");
    if (!(a  &&  o  &&  i  &&  r)) return;
    var l = e.getStateById("ID_board_thickness");
    l = l ? l.value : .02,
    n  &&  (n.hasOwnProperty("top")  &&  (a.value = n.top), n.hasOwnProperty("left")  &&  (o.value = n.left), n.hasOwnProperty("right")  &&  (i.value = n.right), n.hasOwnProperty("back")  &&  (r.value = n.back));
    var s = t.XLength + o.value + i.value + 2 * l,
    c = t.z - e.z + t.ZLength + a.value + l,
    u = e.YLength,
    p = e.YLength / 2 - l - r.value - t.YLength / 2;
    return e.resize(s, u, c),
    t.x = e.x + p * Math.sin(Math.PI * t.ZRotation / 180),
    t.y = e.y + p * Math.cos(Math.PI * t.ZRotation / 180),
    {

        top: a.value,
        left: o.value,
        right: i.value,
        back: r.value
    }
},
t.adjustGapofAttachedContentAccordingPAssemblySize = function(e) {

    if (!(e instanceof d.HSCore.Model.PAssembly)) return;
    var t = Object.values(e.contents);
    if (1  ! ==   t.length) return;
    var n = e.getStateById("id_attachcontent_gap_top"),
    a = e.getStateById("id_attachcontent_gap_left"),
    o = e.getStateById("id_attachcontent_gap_right"),
    i = e.getStateById("id_attachcontent_gap_back");
    if (!(n  &&  a  &&  o  &&  i)) return;
    var r = e.getStateById("ID_board_thickness");
    r = r ? r.value : .02;
    var l = t[0];
    e.refreshBoundInternal(),
    l.refreshBoundInternal();
    var s = e.z + e.ZLength - (r + l.z + l.ZLength),
    c = e.XLength / 2 - l.XLength / 2 - r,
    u = e.XLength / 2 - l.XLength / 2 - r,
    g = new p.Vector2((e.outline[2].x + e.outline[3].x) / 2, (e.outline[2].y + e.outline[3].y) / 2),
    f = new p.Vector2((l.outline[2].x + l.outline[3].x) / 2, (l.outline[2].y + l.outline[3].y) / 2),
    h = g.sub(f),
    m = h.clone().normalize().y * h.length() - r;
    n.value = s,
    a.value = c,
    o.value = u,
    i.value = m
},
t.adjustPt2Camera = function(e) {

    var t = .01,
    n = HSApp.App.getApp().floorplan.active_camera,
    a = n.x,
    o = n.y,
    i = n.z;
    return e.x = e.x < a ? e.x + t : e.x - t,
    e.y = e.y < o ? e.y + t : e.y - t,
    e.z = e.z < i ? e.z + t : e.z - t,
    e
},
t.calcWaterBar = t.calcOffsetWithoutDiffCountertop = t.calcOffset = t.calcClipPolygon = t.calcClipPathsWithHighLowCountertop = t.calcClipPaths = t.calcBoardPath = t.calcBarCounterPath = t.calcAddRoomPathHighLowCountertop = t.calcAddRoomPath = void 0,
t.clearAnimation = function(e) {

    if (!e) return;
    var t = void 0;
    e.forEachChild((function(e) {

        if (e instanceof d.HSCore.Model.PContent  &&  "doorAssembly"   == =  e.localId  &&  (t = e)) {

            var n = t.getContent();
            n.forEachChild((function(e) {

                e instanceof d.HSCore.Model.PContent  &&  (e.AnimationRotation = 0, n.states[e.localId + "Asm_y_offset"]  &&  (n.states[e.localId + "Asm_y_offset"].__value = 0))
            }))
    }
}))
},
t.computeRotateAxis = function(e, t) {

    var n,
    a = [],
    o = [],
    i = 0;
    switch (n.coverType) {

        case 2:
        case 3:
        i = 0;
        break;
        case 1:
        i = -n.doorboardThickness / 2
    }
switch (parseInt(t)) {

    case doorLeafOpenTypeEnum.left:
    a = [-e.XLength / 2,
        i,
        0],
    o = [0,
        0,
        1];
    break;
    case doorLeafOpenTypeEnum.right:
    a = [e.XLength / 2,
        i,
        0],
    o = [0,
        0,
        1];
    break;
    case doorLeafOpenTypeEnum.up:
    a = [0,
        i,
        e.ZLength],
    o = [1,
        0,
        0];
    break;
    case doorLeafOpenTypeEnum.down:
    a = [0,
        i,
        0],
    o = [1,
        0,
        0];
    break;
    case doorLeafOpenTypeEnum.none:
    a = [0,
        0,
        0],
    o = [0,
        0,
        0]
}
e.anchor = a,
e.anchorAxis = o
},
t.computeSnappedContentPosition = pe,
t.convert2Local = Te,
t.convert2Model = xe,
t.createAddNewApplianceRequest = function(e, t, n) {

    return HSApp.App.getApp().transManager.createRequest(HSFPConstants.RequestType.AddContent, [e, n, {

            z: t.ZRotation,
            x: t.XRotation,
            y: t.YRotation
        }, null, t])
},
t.createAddNewPeerSnappingObjectRequest = function(e, t, n, a) {

    var o = pe(e, t, n, a);
    return HSApp.App.getApp().transManager.createRequest(HSFPConstants.RequestType.AddContent, [e, o, {

            z: t.ZRotation,
            x: t.XRotation,
            y: t.YRotation
        }, null, t])
},
t.createMutipleEntitiesPropertyBarItems = function(e, t) {

    var n = function(e) {

        var t = HSApp.Util.Entity.getEntitiesProperty(e, (function(e) {

            return e.XSize
        })),
    n = HSApp.Util.Entity.getEntitiesProperty(e, (function(e) {

        return e.YSize
    })),
a = HSApp.Util.Entity.getEntitiesProperty(e, (function(e) {

    return e.ZSize
})),
o = HSApp.Util.Entity.getEntitiesProperty(e, (function(e) {

    return e.metadata.isScalable
}));
return {

    x: t,
    y: n,
    z: a,
    isScalable: o,
    minSize: {

        x: se,
        y: se,
        z: se
    }
}
}(e),
a = (n.isScalable, HSApp.App.getApp()),
o = HSApp.Util.Entity.getEntitiesProperty(e, "z"),
i = [].concat([{

        id: "widthInput",
        type: PropertyBarControlTypeEnum.lengthInput,
        order: 130,
        data: {

            label: ResourceManager.getString("plugin_baywindow_sidea"),
            name: "width",
            options: void n.minSize.y,
            value: n.y,
            onValueChange: function(n) {

                le(n.detail.value, ce.y, e, t)
            }
    }
}]).concat([{

id: "lengthInput",
type: PropertyBarControlTypeEnum.lengthInput,
order: 110,
data: {

    label: ResourceManager.getString("plugin_scalecontent_width"),
    name: "length",
    options: void n.minSize.x,
    value: n.x,
    onValueChange: function(n) {

        le(n.detail.value, ce.x, e, t)
    }
}
}]).concat([{

id: "heightInput",
type: PropertyBarControlTypeEnum.lengthInput,
order: 150,
data: {

    label: ResourceManager.getString("plugin_scalecontent_height"),
    name: "height",
    options: void n.minSize.z,
    value: n.z,
    onValueChange: function(n) {

        le(n.detail.value, ce.z, e, t)
    }
}
}]).concat([{

id: "",
type: PropertyBarControlTypeEnum.divider,
order: 210,
data: {

    className: "elevation_divider"
}
}, {

id: "elevationInput",
type: PropertyBarControlTypeEnum.lengthInput,
order: 250,
data: {

    label: ResourceManager.getString("plugin_elevation"),
    name: "elevationInput",
    options: {

        showTunningButtons: !0,
        rules: {

            range: {

                min: 0,
                max: a.floorplan.global_wall_height3d
            },
        positiveOnly: !0
    },
includeUnit: !1,
readOnly: !1
},
value: o,
onValueChange: function(n) {

    ! function(e, t, n) {

        if (isNaN(e)) return;
        var a, o;
        n.cancel(), 1   == =  t.length ? (a = HSFPConstants.CommandType.MoveContent, o = t[0]) : (a = HSFPConstants.CommandType.MoveContents, o = t);
        var i = {

            wallSnapEnable: !1,
            ceilingSnapEnable: !1,
            autoFitDirectionEnable: !1,
            floorSnapEnable: !1,
            contentSnapEnable: !1,
            contentFaceSnappingEnable: !1,
            constraintInRoom: !1
        },
    r = n.createCommand(a, [o, void 0, i]);
    r.showGizmo = !1, n.execute(r, i), n.receive("moveto", {

        position: {

            z: e
        },
    key: {

        ctrl: !1
    }
}), n.complete()
}(n.detail.value, e, t)
}
}
}]);
return [{

        id: "size",
        label: ResourceManager.getString("size"),
        items: i
    }]
},
t.deleteComponent = Ie,
t.detectBoardsByModelPt = De,
t.doAnimation = function(e, t, n, a, o, i) {

    var r = {

        value: e
    };
new TWEEN.Tween(r).to({

    value: t
}, n).easing(a).onUpdate((function() {

var e = i.slice();
e.push(this.value), o.apply(this, e)
})).start()
},
t.findAllCustomizeCabinets = function(e) {

    var t = [];
    return HSApp.App.getApp().floorplan.forEachPAssembly((function(e) {

        e instanceof d.HSCore.Model.PAssembly  &&  e.contentType.isTypeOf(d.HSCatalog.ContentTypeEnum.CustomizedCabinet)  &&  t.push(e)
    })),
e ? t.filter((function(t) {

    return d.HSCore.Util.Room.getRoomContentIn(t)   == =  e
})) : t
},
t.findChangedCabinetEntities = void 0,
t.findChildContent = he,
t.findClosePAssemblyToArcCornerCabinet = Ze,
t.findDoorByOpening = re,
t.findHandleByDoor = function(e, t) {

    if (e  &&  e.idMap.doors[0].values)
    for (var n = e.idMap.doors[0].values, a = 0; a < n.length; a++)
    if (n[a].door   == =  t) return n[a].handle
},
t.findPAssembliesIf = function(e, t) {

    var n = [];
    return HSApp.App.getApp().floorplan.forEachPAssembly((function(t) {

        t instanceof d.HSCore.Model.PAssembly  &&  e.forEach((function(e) {

            t.contentType.isTypeOf(e)  &&  n.push(t)
        }))
})),
n.filter((function(e) {

    return !t  ||  d.HSCore.Util.Room.getRoomContentIn(e)   == =  t
}))
},
t.findPContents = function(e, t) {

    var n = [];
    return e.forEachChild((function(e) {

        e instanceof d.HSCore.Model.PContent  &&  e.getContent() instanceof d.HSCore.Model.PAssembly  &&  (n = n.concat(he(e.getContent(), t)))
    })),
n = n.concat(he(e, t))
},
t.fixpoints = t.fixpoint = t.fixnumber = void 0,
t.getApplyToType = function(e) {

    var t = d.HSCatalog.ContentTypeEnum.ext_FloorBasedCabinet;
    e.contentType.isTypeOf(d.HSCatalog.ContentTypeEnum.HighCabinet) ? t = d.HSCatalog.ContentTypeEnum.HighCabinet : e.contentType.isTypeOf(d.HSCatalog.ContentTypeEnum.ext_WallBasedCabinet)  &&  (t = d.HSCatalog.ContentTypeEnum.ext_WallBasedCabinet);
    return t
},
t.getBackBoardOffset = We,
t.getBackBoardThickness = Ne,
t.getCabinetDoorPartId = function(e) {

    var t = e.group.getPart(d.HSCore.Model.CustomizedCabinetPartEnum.Door),
    n = null;
    return Object.entries(t).forEach((function(t) {

        var a = (0, c.default)(t, 2),
        o = a[0];
        a[1].ID   == =  e.ID  &&  (n = o)
    })),
n
},
t.getDoorBoardThicknessMap = function(e) {

    var t = {
    },
n = je(e, d.HSCatalog.ContentTypeEnum.ParamDrawer, void 0, void 0),
a = je(e, d.HSCatalog.ContentTypeEnum.ParamSwingDoor, [], (function(e) {

    return Ge(e, d.HSCatalog.ContentTypeEnum.ParamDrawer)
}));
return n.forEach((function(e) {

    var n = e.getStateById("ID_door_thickness");
    n  &&  (t[e.ID] = n.__value)
})),
a.forEach((function(e) {

    t[e.ID] = e.YLength
})),
t
},
t.getDoorLeafsInCabinet = me,
t.getDoors = I,
t.getDrawerBoundInfo = function(e) {

    var t = {

        max: {

            entity: void 0,
            position: void 0
        },
    min: {

        entity: void 0,
        position: void 0
    }
};

function n(e, t) {

    var n = arguments.length > 2  &&  void 0  ! ==   arguments[2] ? arguments[2] : 0,
    a = e.getParentsInPath(),
    o = n;
    return a.forEach((function(e) {

        o  +=  e[t]  ||  0
    })),
o
}

function a(e, t, n) {

    for (var a = arguments.length > 3  &&  void 0  ! ==   arguments[3] ? arguments[3] : 0, o = e.getParentsInPath(), i = a, r = 0; r < o.length; r++)
    if (o[r]   == =  n) {

        o = o.slice(r);
        break
    }
return o.forEach((function(e) {

    i  +=  e[t]  ||  0
})),
i
}
return function e(t, a) {

    Object.values(t.children).forEach((function(t) {

        if (t instanceof d.HSCore.Model.Content  &&  !(t instanceof d.HSCore.Model.PAssembly)) {

            var o = n(t, "z") + t.ZScale ? t.ZLength * t.ZScale : t.ZLength;
            a.max.entity  ||  (a.max.entity = t, a.max.position = o), a.max.position < o  &&  (a.max.entity = t, a.max.position = o)
        }
    e(t, a)
}))
}(e, t),
function e(t, a) {

    Object.values(t.children).forEach((function(t) {

        if (t instanceof d.HSCore.Model.Content  &&  !(t instanceof d.HSCore.Model.PAssembly)) {

            var o = n(t, "z");
            a.min.entity  ||  (a.min.entity = t, a.min.position = o), a.min.position > o  &&  (a.min.entity = t, a.min.position = o)
        }
    e(t, a)
}))
}(e, t),
t.max.position = a(t.max.entity, "z", e) + t.max.entity.ZLength * t.max.entity.ZScale,
t.min.position = a(t.min.entity, "z", e),
t
},
t.getDrawerConstrainExpressions = Fe,
t.getDrawerStateValues = Oe,
t.getEntitiesByContentType = qe,
t.getEntitiesByContentTypeFromEntities = je,
t.getHandlerIndex = t.getGuessYourFavoriteProducts = void 0,
t.getPBoxZ = He,
t.getPContentByContentType = function e(t, n, a) {

    var o = arguments.length > 3  &&  void 0  ! ==   arguments[3] ? arguments[3] : null;
    a = a  ||  [],
    t instanceof d.HSCore.Model.PContent  &&  t.getContent()  &&  t.getContent().contentType  &&  t.getContent().contentType.isTypeOf(n) ? o  &&  o(t)  ||  a.push(t) : t.children  &&  Object.values(t.children).length  &&  t.forEachChild((function(t) {

        e(t, n, a, o)
    }));
return a
},
t.getPExtrudingHeight = ge,
t.getPExtrudingZ = ke,
t.getPModelRealHeight = function(e) {

    var t = e.ZLength ? e.ZLength : void 0;
    e instanceof d.HSCore.Model.PExtruding  &&  (t = e.height);
    return t
},
t.getPModelRealZ = Pe,
t.getParamDoorOpeningType = function(e) {

    return e.getStateById("id_door1_opening").__value
},
t.getParamDrawersInCabinet = ye,
t.getParent = _e,
t.getParentPAssembly = void 0,
t.getProfile = S,
t.getProfileRefPoint = function(e) {

    var t = S(e);
    return "left"   == =  fe(e) ? {

        p0: t[3],
        p1: t[4]
    } : {

    p0: t[0],
    p1: t[1]
}
},
t.getRequestInfo = void 0,
t.getRoomPath = Ke,
t.getState = Ae,
t.getSwingDoorInCabinet = function(e) {

    var t = [];
    return e.forEachChild((function(e) {

        e instanceof d.HSCore.Model.PAssembly  &&  e.contentType  &&  e.contentType.isTypeOf(d.HSCatalog.ContentTypeEnum.ParamSwingDoor)  &&  t.push(e)
    })),
t
},
t.getSwingdoorConstrainExpressions = Be,
t.getSwingdoorStateValues = ze,
t.getTopDrawerPassembly = function e(t) {

    if (!t) return;
    if (Ve(t)) return t;
    var n = Object.values(t.parents)[0];
    return n  &&  n.metadata  &&  n.metadata.contentType.isTypeOf(d.HSCatalog.ContentTypeEnum.ParamDrawer) ? n : e(n)
},
t.getTopLineOffset = function(e) {

    var t = 0;
    if (!e  ||  !e.profile  ||  !e.profileSizeX) return t;
    for (var n = d.HSCore.Util.ProfileParser.parse(e.profile), a = 0; a < n.length; a++)
    if (!d.HSCore.Util.Math.nearlyEquals(n[a].x, 0)) {

        t = n[a].x;
        break
    }
return t  *=  e.profileSizeX
},
t.getTopPAssembly = void 0,
t.getTopParamDoorLeafPassembly = function e(t) {

    if (!t) return;
    if (Ue(t)) return t;
    var n = Object.values(t.parents)[0];
    return n  &&  Ue(n) ? n : e(n)
},
t.getTopParamDoorPassembly = function e(t) {

    if (!t) return;
    if (Le(t)) return t;
    var n = Object.values(t.parents)[0];
    return n  &&  n.metadata  &&  n.metadata.contentType.isTypeOf(d.HSCatalog.ContentTypeEnum.ParamSwingDoor) ? n : e(n)
},
t.getValueByPaths = ue,
t.isAllCabinetComponent = void 0,
t.isBlockDoor = function(e, t) {

    return re(e, t, ["6"])
},
t.isCabinetHandler = t.isCabinetDoor = void 0,
t.isCabinetHasCuttingCorner = fe,
t.isChildOf = Ge,
t.isContainDoorOrDrawerInCabinet = function(e) {

    return e.getChild("doorAssembly")  ||  ye(e).length > 0  ||  me(e).length > 0
},
t.isContainDoorPassembly = function(e) {

    if (!e.getChild("doorAssembly")) return;
    var t = e.getChild("doorAssembly").getContent(),
    n = m(["metadata", "userFreeData", "defaultValues"], t),
    a = [],
    o = [],
    i = ye(e),
    r = me(e);
    if (Object.values(t.children).forEach((function(e) {

        re(e.localId, n, ["5"])  &&  a.push(e)
    })), Object.values(t.children).forEach((function(e) {

    re(e.localId, n, ["1", "2", "3", "4"])  &&  o.push(e)
})), a.length + i.length > 0  &&  o.length + r.length > 0) return "drawerAndDoor";
if (a.length + i.length > 0) return "drawer";
if (o.length + r.length > 0) return "door"
},
t.isDecoPanel = t.isContent = void 0,
t.isDoorLeafInFp = function(e) {

    return _e(_e(e)) instanceof d.HSCore.Model.Floorplan
},
t.isDrawerDoor = function(e, t) {

    return re(e, t, ["5"])
},
t.isEqualizationBoard = t.isEmptyObj = void 0,
t.isFakeDoor = function(e, t) {

    return re(e, t, ["61"])
},
t.isFolderDoor = function(e, t) {

    return re(e, t, ["72"])
},
t.isLightboard = W,
t.isOldCabinet = function(e) {

    if (e.contentType  &&  e.contentType.isTypeOf(d.HSCatalog.ContentTypeEnum.Countertop)) return de(e);
    return e instanceof d.HSCore.Model.CustomizedCabinet
},
t.isOldCountertop = de,
t.isPContent = t.isPAssembly = void 0,
t.isPModelInNewDrawer = Ee,
t.isParamDoor = Le,
t.isParamDoorInFp = function(e) {

    if (Le(e)) return Object.values(e.parents)[0] instanceof d.HSCore.Model.Floorplan
},
t.isParamDoorLeaf = Ue,
t.isParamDrawer = Ve,
t.isParamDrawerInFp = function(e) {

    return _e(e) instanceof d.HSCore.Model.Floorplan
},
t.isPassemblyContainContent = void 0,
t.isRightAngleCornerDoorCabinet = function(e) {

    var t = e.getChild("doorAssembly");
    if (t) {

        var n = ["opening=72"];
        if (t._content  &&  t._content.metadata) return null  !=  (!(a = t._content.metadata.userFreeData)  ||  !a.defaultValues  ||  a.defaultValues.find((function(e) {

            var t = e.equation.toLowerCase().split(" ").join("");
            return n.every((function(e) {

                return t.indexOf(e)  >=  0
            }))
    })))
}
var a;
return !1
},
t.isScaleDecoPanel = t.isSameStyle = t.isSameMaterial = void 0,
t.isSealDoor = function(e, t) {

    return re(e, t, ["62"])
},
t.isSealPlate = function(e, t) {

    return re(e, t, ["62", "6"])
},
t.isShroudingDoor = function(e, t) {

    return re(e, t, ["61", "62", "6", "72"])
},
t.isSmallDrawerDoor = function(e, t) {

    if (re(e, t, ["5"])) {

        var n = t.find((function(t) {

            var n = t.equation.toLowerCase().split(" ").join(""),
            a = (e + "_h_input").toLowerCase();
            if (-1  ! ==   n.search(a)) return !0
        }));
    return !(!n  ||  !n.equation)  &&  -1  !=  n.equation.search("0.00025")
}
return !1
},
t.isSmallestDrawerDoor = function(e, t) {

    var n = t.find((function(t) {

        var n = t.equation.toLowerCase().split(" ").join(""),
        a = (e + "_h_input").toLowerCase();
        if (-1  ! ==   n.search(a)) return !0
    }));
return !(!n  ||  !n.equation)  &&  -1  !=  n.equation.search("0.00025")
},
t.isSwingdoor = Qe,
t.isSwingdoorInCabinet = function(e) {

    if (e instanceof d.HSCore.Model.PAssembly) return Qe(e)  &&  e.getUniqueParent()  &&  e.getUniqueParent() instanceof d.HSCore.Model.PAssembly;
    return !1
},
t.isValidBoard4Move = function(e) {

    var t = Object.values(e.parents)[0],
    n = xe({

        x: e.x,
        y: e.y,
        z: e.z
    }, t),
a = De(t, n, e),
o = a.leftEntity,
i = a.rightEntity,
r = a.downEntity,
l = a.frontEntity,
s = a.upEntity,
c = o  &&  s  &&  i  &&  r  &&  l,
d = e.localId;
return !(!d  ||  !(c  ||  d.match("vertical")  ||  d.match("horizontal")  ||  d.match("shelfBoard")))
},
t.isWasherCabinet = function(e) {

    if (e instanceof d.HSCore.Model.PAssembly) {

        var t = e.getStateById("id_attachcontent_gap_top");
        return function(e) {

            return !!e.metadata  &&  !!e.metadata.contentType.isTypeOf(d.HSCatalog.ContentTypeEnum.BaseCabinet)
        }  &&  t
}
return !1
},
t.mapZCounter = t.mapWrapToekickHeight = t.isZipBoardI = t.isZipBoard = void 0,
t.offsetArcCornerCabinetOutline = Ye,
t.offsetCornerCabinetByFindClosePAssembly = function(e, t) {

    var n = 0,
    a = Ze(e);
    if (a.pAssembly) {

        var o = a.pAssembly.states.ID_door_gap;
        o  &&  (o = o.__value);
        var i = a.pAssembly.states.ID_door_thickness;
        i  &&  (i = i.__value);
        var r = a.pAssembly.states.ID_board_thickness;
        r = r ? r.__value : .02;
        var l = a.pAssembly.getChild("doorAssembly"),
        s = !0,
        c = ["opening=72"];
        if (l) 0  ! ==   l.ZRotation ? s = !1 : l._content  &&  l._content.metadata  &&  (s = !(!(p = l._content.metadata.userFreeData)  ||  !p.defaultValues  ||  p.defaultValues.find((function(e) {

            var t = e.equation.toLowerCase().split(" ").join("");
            return c.every((function(e) {

                return t.indexOf(e)  >=  0
            }))
    }))));
else {

    var u = [];
    Object.values(a.pAssembly.children).forEach((function(e) {

        if (e instanceof d.HSCore.Model.PAssembly  &&  (e.metadata  &&  e.metadata.contentType.isTypeOf(d.HSCatalog.ContentTypeEnum.ParamSwingDoor)  &&  e.states.ID_Swing_Type  &&  1  ! ==   e.states.ID_Swing_Type.__value)) {

            var t;
            (t = Object.values(e.children).find((function(t) {

                return t.z + t.ZLength + e.z + r > a.pAssembly.z + a.pAssembly.ZLength  &&  t
            })))  &&  u.push(t)
    }
})),
u.length > 0 ? (s = !0, i = (l = u[0]).YLength, void 0   == =  o  &&  (o = l.states.ID_doorGap ? l.states.ID_doorGap.__value : 0)) : s = !1
}
s  &&  (n = o + i)
}
var p;
return Ye(e, n, t)
},
t.refreshProfile = w,
t.removeClosePoint = Xe,
t.rotateMoldingMaterial = function(e, t) {

    e  ! ==   d.HSCore.Model.CabinetMoldingEnum.TopLine  &&  e  ! ==   d.HSCore.Model.CabinetMoldingEnum.ToeKick  ||  (t.textureRotation = Math.PI / 2)
},
t.setDoorBoardThickness = function(e, t) {

    var n = je(e, d.HSCatalog.ContentTypeEnum.ParamDrawer, void 0, void 0),
    a = je(e, d.HSCatalog.ContentTypeEnum.ParamSwingDoor, [], (function(e) {

        return Ge(e, d.HSCatalog.ContentTypeEnum.ParamDrawer)
    }));
n.forEach((function(e) {

    var n = e.getStateById("ID_door_thickness");
    n  &&  (n.__value = t, e.compute())
})),
a.forEach((function(e) {

    e.__YLength.value = t, e.compute()
}))
},
t.setDoorBoardThicknessByThicknessMap = function(e, t, n) {

    var a = je(e, d.HSCatalog.ContentTypeEnum.ParamDrawer, void 0, void 0),
    o = je(e, d.HSCatalog.ContentTypeEnum.ParamSwingDoor, [], (function(e) {

        return Ge(e, d.HSCatalog.ContentTypeEnum.ParamDrawer)
    })),
i = function(e, t, n) {

    return e.hasOwnProperty(t) ? e[t] : n
};
a.forEach((function(e) {

    var a = e.getStateById("ID_door_thickness");
    a  &&  (a.__value = i(t, e.ID, n), e.compute())
})),
o.forEach((function(e) {

    e.__YLength.value = i(t, e.ID, n), e.compute()
}))
},
t.setSwingDoorCoverTypeAndIndents = function(e, t) {

    var n = arguments.length > 2  &&  void 0  ! ==   arguments[2] ? arguments[2] : 0,
    a = arguments.length > 3  &&  void 0  ! ==   arguments[3] ? arguments[3] : 0,
    o = arguments.length > 4  &&  void 0  ! ==   arguments[4] ? arguments[4] : 0,
    i = arguments.length > 5  &&  void 0  ! ==   arguments[5] ? arguments[5] : 0,
    r = arguments.length > 6  &&  void 0  ! ==   arguments[6] ? arguments[6] : 0,
    l = arguments.length > 7  &&  void 0  ! ==   arguments[7] ? arguments[7] : 0,
    s = arguments.length > 8  &&  void 0  ! ==   arguments[8] ? arguments[8] : .0015;
    qe(e, d.HSCatalog.ContentTypeEnum.ParamSwingDoor, void 0, void 0).forEach((function(e) {

        var c = e.getStateById("ID_Swing_Type"),
        u = e.getStateById("ID_indent_left"),
        p = e.getStateById("ID_indent_right"),
        g = e.getStateById("ID_indent_up"),
        f = e.getStateById("ID_indent_down"),
        h = e.getStateById("ID_indent_front"),
        m = e.getStateById("ID_doorgap"),
        y = e.getStateById("ID_door_clearance");
        c  &&  (c.__value = t), u  &&  (u.__value = n), p  &&  (p.__value = a), g  &&  (g.__value = o), f  &&  (f.__value = i), h  &&  (h.__value = r), m  &&  (m.__value = l), y  &&  (y.__value = s), e.compute();
        var _ = Ge(e, d.HSCatalog.ContentTypeEnum.ParamDrawer) ? e.getUniqueParent() : e,
        v = _.getUniqueParent();
        if (v  &&  v.getStateById) {

            var C = v.getStateById(_.localId + "_indent_front");
            C  &&  (C.__value = r, v.compute())
        }
}))
},
t.shouldPopupNotice = function(e) {

    if (e.group instanceof d.HSCore.Model.CustomizedCabinet) return !0;
    if (e.contentType  &&  e.contentType.isTypeOf(d.HSCatalog.ContentTypeEnum.Countertop)) return ! function(e) {

        var t = d.HSCore.Util.Room.getRoomContentIn(e),
        n = HSApp.App.getApp().floorplan,
        a = !1;
        return n.forEachPAssembly((function(e) {

            d.HSCore.Util.Room.getRoomContentIn(e)   == =  t  &&  e.contentType.isTypeOf(d.HSCatalog.ContentTypeEnum.CustomizedCabinet)  &&  (a = !0)
        })),
    a
}(e)  &&  de(e);
if (e instanceof d.HSCore.Model.CustomizedCabinet) return !0;
return !1
},
t.toggleCabinetSelectMode = ve,
t.toggleComponentSelectMode = Se,
t.toggleSelectMode = function(e) {

    var t = HSApp.App.getApp().selectionManager;
    t  &&  t.unselectAll(),
    "cabinet"   == =  e ? ve() : "component"   == =  e  &&  Se()
},
t.unionPaths = void 0,
t.updateDrawerInCabinet = function(e, t) {

    var n = arguments.length > 2  &&  void 0  ! ==   arguments[2]  &&  arguments[2],
    a = arguments.length > 3  &&  void 0  ! ==   arguments[3] ? arguments[3] : 0,
    o = e.detectedObjs,
    i = o.leftEntity,
    r = o.rightEntity,
    l = o.frontEntity,
    s = (o.backEntity, o.upEntity),
    c = o.downEntity,
    d = o.cabinet;
    if (!(e.detectedObjs  &&  i  &&  r  &&  l  &&  s  &&  c)) return;
    e.localId = "id_param_drawer" + e.ID;
    var u = Oe(e, e.detectedObjs, a),
    p = Fe(e, e.detectedObjs);
    u.indentFront = a;
    var g = t ? d.z : 0;
    return u.z = e.z - g,
    p.z = (e.z - g).toString(),
    function(e, t, n, a, o, i) {

        if (a) {

            HSApp.Selection.Manager.unselect(t);
            var r = t.getUniqueParent();
            r  &&  r.removeChildPlus(t.ID),
            t.ZRotation = 0,
            e.addChild(t, !0)
        }
    var l = t.localId,
    s = l + "_y",
    c = l + "_z",
    d = l + "_w",
    u = l + "_d",
    p = l + "_indent_front",
    g = Ae(l + "_x", 0, "postion x", e),
    f = Ae(s, 0, "postion y", e),
    h = Ae(c, 0, "postion Z", e),
    m = Ae(d, 2, "width w", e),
    y = Ae(u, 2, "depth d", e);
    Ae(p, i.indentFront, "drawer indent front", e).__value = i.indentFront,
    n ? (g.__value = i.x, f.__value = i.y, h.__value = i.z, m.__value = i.w, y.__value = i.d) : (Me(g, o.x, "position x", e), Me(f, o.y, "position y", e), h.__value = i.z, Me(m, o.w, "width w", e), Me(y, o.d, "depth d", e));
    return t.__x = e.states[g.localId],
    t.__y = e.states[f.localId],
    t.__z = e.states[h.localId],
    t.__XLength = e.states[m.localId],
    t.__YLength = e.states[y.localId],
    t.__x.bindObjectFieldChanged(t, "x"),
    t.__y.bindObjectFieldChanged(t, "y"),
    t.__z.bindObjectFieldChanged(t, "z"),
    t.__XLength.bindObjectFieldChanged(t, "XLength"),
    t.__YLength.bindObjectFieldChanged(t, "YLength"),
    e.compute(),
    t
}(d, e, n, t, p, u)
},
t.updateHorizontalBoardInCabinet = function(e, t) {

    var n = arguments.length > 2  &&  void 0  ! ==   arguments[2]  &&  arguments[2];
    if (e.localId  &&  e.localId.match("shelfBoard")) {

        var a = e.localId + "_z",
        o = Object.values(e.parents)[0];
        return Me(Ae(a, 0, "Z postion", o), e.z.toString(), "position z", o, !1),
        void o.compute()
    }
var i = e.detectedObjs,
r = i.leftEntity,
l = i.rightEntity,
s = i.frontEntity,
c = (i.backEntity, i.cabinet);
if (!(e.detectedObjs  &&  r  &&  l  &&  s)) return;
var d = e.localId;
t ? d = "id_horizontal" + Object.values(e.children)[0].ID : e;
var u = "(" + r.localId + "_x + " + l.localId + "_x)/2",
p = (r.x + l.x) / 2,
g = "ID_board_thickness";
c.states.ID_backboard_thickness  &&  (g = "ID_backboard_thickness");
var f = c.states.ID_board_thickness.__value,
h = r.localId + "_y / 2 - " + r.localId + "_d / 4 + " + s.localId + "_y / 2 -" + g + "/ 4",
m = r.y / 2 - r.YLength / 4 + s.y / 2 - f / 4,
y = t ? c.z : 0,
_ = (e.z - y).toString(),
v = e.z - y,
C = l.localId + "_x - " + r.localId + "_x - ID_board_thickness",
b = l.x - r.x - f,
S = s.localId + "_y - " + r.localId + "_y - " + g + "/ 2 + " + r.localId + "_d / 2",
w = s.y - r.y - f / 2 + r.YLength / 2,
I = e.ZLength.toString(),
M = e.ZLength;
Re(d, c, e, n, t, {

    x: u,
    y: h,
    z: _,
    w: C,
    d: S,
    h: I
}, {

x: p,
y: m,
z: v,
w: b,
d: w,
h: M
})
},
t.updateSwingdoorInCabinet = function(e, t) {

    var n = arguments.length > 2  &&  void 0  ! ==   arguments[2]  &&  arguments[2],
    a = arguments.length > 3  &&  void 0  ! ==   arguments[3] ? arguments[3] : 0,
    o = e.detectedObjs,
    i = o.leftEntity,
    r = o.rightEntity,
    l = o.frontEntity,
    s = (o.backEntity, o.upEntity),
    c = o.downEntity,
    d = o.cabinet;
    if (!(e.detectedObjs  &&  i  &&  r  &&  l  &&  s  &&  c)) return;
    e.localId = "id_param_swingdoor" + e.ID;
    var u = ze(e, e.detectedObjs, a),
    p = Be(e, e.detectedObjs);
    u.indentFront = a;
    var g = t ? d.z : 0;
    return u.z = e.z - g,
    function(e, t, n, a, o, i) {

        if (a) {

            HSApp.Selection.Manager.unselect(t);
            var r = t.getUniqueParent();
            r  &&  r.removeChildPlus(t.ID),
            t.ZRotation = 0,
            e.addChild(t, !0)
        }
    var l = t.localId,
    s = l + "_y",
    c = l + "_z",
    d = l + "_w",
    u = l + "_h",
    p = l + "_d",
    g = l + "_indent_front",
    f = Ae(l + "_x", 0, "postion x", e),
    h = Ae(s, 0, "postion y", e),
    m = Ae(c, 0, "postion Z", e),
    y = Ae(d, 2, "width w", e),
    _ = Ae(u, 2, "height h", e),
    v = Ae(p, 2, "depth d", e);
    Ae(g, i.indentFront, "swingdoor indent front", e).__value = i.indentFront,
    n ? (f.__value = i.x, h.__value = i.y, m.__value = i.z, y.__value = i.w, _.__value = i.h, v.__value = i.d) : (Me(f, o.x, "position x", e), Me(h, o.y, "position y", e), Me(m, o.z, "position z", e), Me(y, o.w, "width w", e), Me(_, o.h, "height h", e), o.d ? Me(v, o.d, "depth d", e) : v.__value = i.d);
    return t.__x = e.states[f.localId],
    t.__y = e.states[h.localId],
    t.__z = e.states[m.localId],
    t.__XLength = e.states[y.localId],
    t.__ZLength = e.states[_.localId],
    t.__YLength = e.states[v.localId],
    t.__x.unbindObject(t),
    t.__y.unbindObject(t),
    t.__z.unbindObject(t),
    t.__x.bindObjectFieldChanged(t, "x"),
    t.__y.bindObjectFieldChanged(t, "y"),
    t.__z.bindObjectFieldChanged(t, "z"),
    t.__XLength.unbindObject(t),
    t.__YLength.unbindObject(t),
    t.__ZLength.unbindObject(t),
    t.__XLength.bindObjectFieldChanged(t, "XLength"),
    t.__ZLength.bindObjectFieldChanged(t, "ZLength"),
    t.__YLength.bindObjectFieldChanged(t, "YLength"),
    e.compute(),
    t
}(d, e, n, t, p, u)
},
t.updateToleranceOfPaths = void 0,
t.updateVerticalBoardInCabinet = function(e, t) {

    var n = arguments.length > 2  &&  void 0  ! ==   arguments[2]  &&  arguments[2];
    if (!e  ||  !e.detectedObjs) return;
    var a = e.detectedObjs,
    o = a.leftEntity,
    i = a.rightEntity,
    r = a.upEntity,
    l = a.downEntity,
    s = a.frontEntity,
    c = a.cabinet;
    if (!(o  &&  i  &&  r  &&  l  &&  s)) return;
    var u = e.localId;
    t ? u = "id_vertical" + Object.values(e.children)[0].ID : e;
    var p = {

        x: 0,
        y: 0
    };
p.x = e.x,
p.y = e.y,
t  &&  (p = Te(p, c));
var g = c.states.ID_board_thickness.__value,
f = o.localId + "_x + " + Math.abs(p.x - c.states[o.localId + "_x"].__value).toString(),
h = o.x + Math.abs(p.x - o.x),
m = "ID_board_thickness";
c.states.ID_backboard_thickness  &&  (m = "ID_backboard_thickness");
var y = o.localId + "_y / 2 - " + o.localId + "_d / 4 + " + s.localId + "_y / 2 -" + m + "/ 4",
_ = o.y / 2 - o.YLength / 4 + s.y / 2 - g / 4,
v = void 0,
C = void 0;
c.states[l.localId + "_pt1_z"] ? (v = l.localId + "_pt1_z + ID_board_thickness", C = c.states[l.localId + "_pt1_z"].__value + g) : (v = l.localId + "_z + ID_board_thickness", C = l.z + g);
var b = e.XLength.toString(),
S = e.XLength,
w = s.localId + "_y - " + o.localId + "_y -" + m + "/ 2 + " + o.localId + "_d / 2",
I = s.y - o.y - g / 2 + o.YLength / 2,
M = void 0;
if (r instanceof d.HSCore.Model.PExtruding  &&  c.states[r.localId + "_pt1_z"]) {

    var A = r.getUniqueParent();
    M = A  &&  A.contentType  &&  A.contentType.isTypeOf(d.HSCatalog.ContentTypeEnum.ParamDrawer) ? A.localId + "_z" : r.localId + "_pt1_z",
    c.states[r.localId + "_z"]  &&  (M = r.localId + "_pt1_z + " + r.localId + "_z")
} else M = r.localId + "_z";
var T = void 0;
c.states[l.localId + "_pt1_z"] ? (T = l.localId + "_pt1_z", c.states[l.localId + "_z"]  &&  (T = l.localId + "_pt1_z + " + l.localId + "_z")) : T = l.localId + "_z";
var x = void 0,
E = void 0;
if (c.states[M]  &&  c.states[T]) E = c.states[M].__value - c.states[T].__value - g,
x = M + "-" + T + "- ID_board_thickness";
else {

    var k = r instanceof d.HSCore.Model.PBox ? He(r) : ke(r),
    P = l instanceof d.HSCore.Model.PBox ? He(l) : ke(l);
    E = k - P - g,
    x = (k - P).toString() + "- ID_board_thickness"
}
Re(u, c, e, n, t, {

    x: f,
    y,
    z: v,
    w: b,
    d: w,
    h: x
}, {

x: h,
y: _,
z: C,
w: S,
d: I,
h: E
})
},
t.zCounter = void 0;
var i = a(n(684190)),
r = a(n(999944)),
l = a(n(420799)),
s = a(n(194243)),
c = a(n(416996)),
d = n(635589),
u = a(n(565274)),
p = function(e, t) {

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
g = a(n(873185));

function f(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return h(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? h(e, t) : void 0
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

function h(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
    return a
}
var m = n(509340).getValueByPath,
y = .01,
_ = .005,
v = .025,
C = ["id_wardrobe_std_9",
    "id_cabinet_fm_04"],
b = n(367441).Raycaster;

function S(e) {

    return w(e, !(arguments.length > 1  &&  void 0  ! ==   arguments[1])  ||  arguments[1], void 0),
    e.profile
}

function w(e) {

    var t = !(arguments.length > 1  &&  void 0  ! ==   arguments[1])  ||  arguments[1],
    n = arguments.length > 2 ? arguments[2] : void 0;
    if (e.refreshBoundInternal(), e instanceof d.HSCore.Model.PAssembly) {

        var a,
        o = {

            x: 0,
            y: 0
        },
    i = [],
    r = e.getChild("doorAssembly"),
    l = e.getStateById("ID_door_gap");
    l = l ? l.__value : 0;
    var s = e.states.ID_board_thickness;
    s = s ? s.__value : .02;
    var c = [];
    r  ||  (Object.values(e.children).forEach((function(e) {

        e instanceof d.HSCore.Model.PAssembly  &&  (e.metadata  &&  e.metadata.contentType.isTypeOf(d.HSCatalog.ContentTypeEnum.ParamDrawer)  &&  (r = Object.values(e.children).find((function(e) {

            return !(!e.metadata  ||  !e.metadata.contentType.isTypeOf(d.HSCatalog.ContentTypeEnum.ParamSwingDoor))
        })))  &&  (e = r), e.metadata  &&  e.metadata.contentType.isTypeOf(d.HSCatalog.ContentTypeEnum.ParamSwingDoor)  &&  e.states.ID_Swing_Type  &&  1  ! ==   e.states.ID_Swing_Type.__value  &&  (c = c.concat(Object.values(e.children))))
})), c.length > 0  &&  (r = c[0]));
var g,
f = 0,
h = 0,
m = d.HSCore.Util.PAssemblyBody.isFiveCornerCabinet(e),
y = t  &&  r,
C = [],
b = [];
if (y) {

    var S = ["opening=72"];
    r._content  &&  r._content.metadata  &&  (g = r._content.metadata.userFreeData, y = !(!g  ||  !g.defaultValues  ||  g.defaultValues.find((function(e) {

        var t = e.equation.toLowerCase().split(" ").join("");
        return S.every((function(e) {

            return t.indexOf(e)  >=  0
        }))
})))),
y  &&  (f = r.YLength),
h = r.YLength + l
}
if (e.forEachChild((function(t) {

    if (t instanceof d.HSCore.Model.PExtruding) {

        if (t.localId   == =  "id_horizontal".concat(t.ID)) return;
        var n, r, l, c = t.getTopPaths();
        if ((c = Array.isArray(c[0]) ? c[0] : [c]).length > 4)
        if (a) d.HSCore.Util.Math.isPolygonInPolygon(a, c)  &&  (a = c);
        else a = c, y  ||  8  ! ==   a.length ? y  ||  "id_cabinet_std_2"  ! ==   e.localId  ||  6  ! ==   a.length ? y  ||  "id_wardrobe_std_8"  ! ==   e.localId  ||  7  ! ==   a.length  ||  (n = {

            x: a[4].x,
            y: a[4].y
        }, r = {

        x: a[5].x,
        y: a[5].y
    }, l = {

    x: a[6].x,
    y: a[6].y
}) : (n = {

x: a[3].x,
y: a[3].y
}, r = {

x: a[4].x,
y: a[4].y
}, l = {

x: a[5].x,
y: a[5].y
}) : (n = {

x: a[5].x,
y: a[5].y
}, r = {

x: a[6].x,
y: a[6].y
}, l = {

x: a[7].x,
y: a[7].y
}), n  &&  r  &&  l  &&  (C.push({

x: n.x - s,
y: n.y,
doorThickness: s
}), C.push({

x: n.x - s,
y: n.y - h,
doorThickness: s
}), C.push({

x: r.x - h,
y: r.y - h,
doorThickness: h
}), C.push({

x: l.x - h,
y: l.y - s,
doorThickness: s
}), C.push({

x: l.x,
y: l.y - s,
doorThickness: s
}), C.push(r), C.push({

x: n.x - s,
y: n.y,
doorThickness: s
}))
}
if (t instanceof d.HSCore.Model.PBox) {

    var u = -t.XLength / 2 + t.x,
    p = t.XLength / 2 + t.x,
    g = -t.YLength / 2 + t.y,
    f = t.YLength / 2 + t.y,
    _ = [];
    _.push({

        x: u,
        y: g
    }), _.push({

    x: p,
    y: g
}), _.push({

x: p,
y: f
}), _.push({

x: u,
y: f
}), m  &&  y  &&  ("id_bd1"   == =  t.localId ? ((_ = []).push({

x: u,
y: g - h,
doorThickness: h
}), _.push({

x: p,
y: g - h,
doorThickness: h
}), _.push({

x: p,
y: f
}), _.push({

x: u,
y: f
}), b.push({

x: p,
y: g - h,
doorThickness: h
}), b.push({

x: u,
y: g - h,
doorThickness: h
})) : "id_bd3"   == =  t.localId  &&  ((_ = []).push({

x: u - h,
y: g,
doorThickness: h
}), _.push({

x: p,
y: g
}), _.push({

x: p,
y: f
}), _.push({

x: u - h,
y: f,
doorThickness: h
}), b.push({

x: u - h,
y: g,
doorThickness: h
}), b.push({

x: u - h,
y: f,
doorThickness: h
}))), "id_cabinet_std_3"   == =  e.localId  &&  ("id_bd2a"   == =  t.localId ? (f = e.YLength / 2, (_ = []).push({

x: u,
y: g
}), _.push({

x: p,
y: g
}), _.push({

x: p,
y: f
}), _.push({

x: u,
y: f
})) : "id_bd2b"   == =  t.localId  &&  (p = e.XLength / 2, (_ = []).push({

x: u,
y: g
}), _.push({

x: p,
y: g
}), _.push({

x: p,
y: f
}), _.push({

x: u,
y: f
}))), i.push(_)
}
if (t instanceof d.HSCore.Model.PContent) {

    y  ||  m ? function(e) {

        var t = -e.XLength / 2,
        n = e.XLength / 2,
        a = -e.YLength / 2,
        r = e.YLength / 2,
        l = [];
        l.push({

            x: t,
            y: a
        }), l.push({

        x: n,
        y: a
    }), l.push({

    x: n,
    y: r + h,
    doorThickness: h
}), l.push({

x: t,
y: r + h,
doorThickness: h
}), l.forEach((function(t) {

var n = d.HSCore.Util.Math.rotatePointCW(o, t, e.ZRotation);
t.x = n.x + e.x, t.y = n.y + e.y
})), y  &&  i.push(l)
}(t) : i.push(C)
}
})), a) {

i.push(a);
var w = [];
m  &&  y  &&  4   == =  b.length  &&  i.push(b);
var I = d.HSCore.Util.Collision.ClipPolygon([], i, {

    operation: d.HSCore.Util.Collision.ClipType.union
});
if (!m  &&  y  &&  c.length > 0) {

    var M = [];
    c.forEach((function(e) {

        e.XSize, e.XSize;
        var t = f;
        d.HSCore.Util.Math.nearlyEquals(f, 0)  ||  (t  +=  l);
        var n = 0,
        a = e.getUniqueParent();
        a instanceof d.HSCore.Model.PAssembly  &&  (n = a.ZRotation);
        var i = [{

                x: -e.XSize / 2,
                y: 0
            }, {

            x: e.XSize / 2,
            y: 0
        }];
i.forEach((function(t) {

    var i = d.HSCore.Util.Math.rotatePointCW(o, t, n).add(e).add(a);
    t.x = i.x, t.y = i.y
}));
for (var r = 0, s = I[0].length; r < s; r++) {

    var c = (r + 1) % s;
    if (d.HSCore.Util.Math.isParallel(I[0][r], I[0][c], i[0], i[1])) {

        var g = d.HSCore.Util.Math.closestDistance(i[0], I[0][r], I[0][c]);
        if (u.default.MathUtils.larger(t / 2, g)) {

            var h = new p.Vector2(I[0][c].x - I[0][r].x, I[0][c].y - I[0][r].y).normalize(),
            m = (h = h.rotateAround(new p.Vector2, -90 * Math.PI / 180).multiplyScalar(t)).clone().add(I[0][r]),
            y = h.clone().add(I[0][c]);
            M.push([I[0][c], I[0][r], m, y])
        }
}
}
})),
I = d.HSCore.Util.Collision.ClipPolygon(M, I, {

    operation: d.HSCore.Util.Collision.ClipType.union
})
}
for (var A = m ? v : _, T = 0, x = I[0].length; T < x; T++) {

    var E = T - 1;
    E < 0  &&  (E = x - 1);
    var k = T + 1;
    k  ==  x  &&  (k = 0),
    d.HSCore.Util.Math.isSamePoint(I[0][E], I[0][k], A)  ||  w.push(I[0][T])
}
m  &&  !r  &&  "topline"   == =  n  &&  "id_cabinet_std_3"   == =  e.localId  &&  (w = Xe([w])[0]),
w.forEach((function(t) {

    var n = d.HSCore.Util.Math.rotatePointCW(o, t, e.rotation).add(e);
    t.x = n.x, t.y = n.y
})),
e.profile = B(w);
var P = JSON.parse(JSON.stringify(e.outline));
return e.doorThickness  &&  (P[0].doorThickness = e.doorThickness, P[1].doorThickness = e.doorThickness),
void N([P], [e.profile])
}
var H = -e.XSize / 2,
D = e.XSize / 2,
R = -e.YSize / 2,
z = e.YSize / 2;
d.HSCore.Util.Math.nearlyEquals(f, 0)  ||  (f  +=  l);
var L = new Array(4);
L[3] = {

    x: H,
    y: z
},
L[2] = {

    x: D,
    y: z
},
L[1] = {

    x: D,
    y: R - f,
    doorThickness: f
},
L[0] = {

    x: H,
    y: R - f,
    doorThickness: f
},
t  &&  !r  &&  e.getStateById("id_attachcontent_gap_default_top")  &&  (L[1].y  -=  .022, L[0].y  -=  .022);
for (var U = 0; U < 4; ++U) {

    var O = L[U].doorThickness;
    L[U] = d.HSCore.Util.Math.rotatePointCW(o, L[U], e.rotation).add(e),
    O  &&  (L[U].doorThickness = O)
}
e.profile = B(L)
} else if (e.contentType.isTypeOf(d.HSCatalog.ContentTypeEnum.RangeCooktop)) {

for (var F = function(e, t, n) {

    var a = {

        x: 0,
        y: 0
    },
o = d.HSCore.Util.Math.Vec2.fromCoordinate(e),
i = d.HSCore.Util.Math.rotatePointCW(a, {

    x: -(e.XSize - t) / 2,
    y: (e.YSize - n) / 2
}, e.rotation).add(e),
r = d.HSCore.Util.Math.rotatePointCW(a, {

    x: (e.XSize - t) / 2,
    y: (e.YSize - n) / 2
}, e.rotation).add(e),
l = new Array;
return l[3] = i, l[2] = r, l[1] = {

    x: 2 * o.x - i.x,
    y: 2 * o.y - i.y
}, l[0] = {

x: 2 * o.x - r.x,
y: 2 * o.y - r.y
}, l
}, W = new Array, V = F(e, .04, 0), j = F(e, 0, .04), q = 0; q < 4; ++q) q % 2  ==  0 ? (W.push(j[q]), W.push(V[q])) : (W.push(V[q]), W.push(j[q]));
e.profile = W
} else e.profile = e.outline
}

function I(e) {

    var t = {

        door: new Map,
        drawer: new Map,
        flipDoor: new Map,
        decoPanel: new Map,
        unknown: new Map
    },
n = e.getPart(d.HSCore.Model.CustomizedCabinetPartEnum.Door);
return n  &&  Object.entries(n).forEach((function(e) {

    var n = (0, c.default)(e, 2),
    a = n[0],
    o = n[1],
    i = o.contentType;
    (i.isTypeOf(d.HSCatalog.ContentTypeEnum.CabinetDoor) ? t.door : i.isTypeOf(d.HSCatalog.ContentTypeEnum.CabinetDrawer) ? t.drawer : i.isTypeOf(d.HSCatalog.ContentTypeEnum.CabinetFlipDoor) ? t.flipDoor : i.isTypeOf(d.HSCatalog.ContentTypeEnum.CabinetDecoPanel) ? t.decoPanel : t.unknown).set(a, o)
})),
t
}
t.getGuessYourFavoriteProducts = function(e) {

    var t = d.HSCore.Model.CustomizedCabinetComponentEnum.Body,
    n = new Set,
    a = function(e) {

        var a = e.getMaterial(t);
        a  &&  n.add(a.seekId)
    },
o = HSApp.App.getApp().floorplan;
return o.forEachCustomizedCabinet  &&  o.forEachCustomizedCabinet((function(e) {

    var t = e.getPart(d.HSCore.Model.CustomizedCabinetPartEnum.Body).getMaterial(d.HSCore.Model.CustomizedCabinetComponentEnum.Body);
    t  &&  n.add(t.seekId);
    var o = I(e);
    Array.from(o.door.values()).forEach((function(e) {

        a(e)
    })), Array.from(o.drawer.values()).forEach((function(e) {

    a(e)
})), Array.from(o.flipDoor.values()).forEach((function(e) {

a(e)
}))
})),
Array.from(n.values())
},
t.findChangedCabinetEntities = function(e) {

    var t = e.getComposeSpec(),
    n = [];
    return t.type   == =  d.HSConstants.RequestType.Batch ? t.data.forEach((function(e) {

        e.getChangedCabinets  &&  (n = n.concat(e.getChangedCabinets()))
    })) : e.getChangedCabinets  &&  (n = n.concat(e.getChangedCabinets())),
Array.from(new Set(n)).map((function(e) {

    return e.ID
}))
};
var M = t.isScaleDecoPanel = function(e) {

    return e.contentType.isTypeOf(d.HSCatalog.ContentTypeEnum.CabinetDecoPanel)  &&  e.metadata.scaleRule
},
A = t.isDecoPanel = function(e) {

    return e.contentType.isTypeOf(d.HSCatalog.ContentTypeEnum.CabinetDecoPanel)
},
T = t.isZipBoardI = function(e) {

    return e.contentType.isTypeOf(d.HSCatalog.ContentTypeEnum.CabinetZipBoardI)  ||  M(e)  ||  A(e)  ||  "9a98f0f6-ff1f-417d-b1fe-ef9a2d9a8a02"   == =  e.seekId
},
x = (t.isZipBoard = function(e) {

    return e.contentType.isTypeOf(d.HSCatalog.ContentTypeEnum.CabinetZipBoardI)  ||  e.contentType.isTypeOf(d.HSCatalog.ContentTypeEnum.CabinetZipBoardL)
}, t.calcBarCounterPath = function(e) {

if (e.getChild("id_horizontal_board") instanceof d.HSCore.Model.PExtruding) e.profile  &&  e.profile.length  ! ==   e.outline.length  ||  S(e);
else {

    var t = -e.XLength / 2,
    n = e.XLength / 2,
    a = -e.YLength / 2,
    o = e.YLength / 2,
    i = new Array(4);
    i[3] = {

        x: t,
        y: o
    }, i[2] = {

    x: n,
    y: o
}, i[1] = {

x: n,
y: a
}, i[0] = {

x: t,
y: a
};
for (var r = 0; r < 4; ++r) i[r] = d.HSCore.Util.Math.rotatePointCW({

    x: 0,
    y: 0
}, i[r], e.rotation).add(e);
e.profile = i
}
return e
}),
E = t.calcBoardPath = function(e) {

    var t = !(arguments.length > 2  &&  void 0  ! ==   arguments[2])  ||  arguments[2],
    n = arguments.length > 3  &&  void 0  ! ==   arguments[3]  &&  arguments[3];
    w(e, t, arguments.length > 4 ? arguments[4] : void 0);
    var a = e.profile,
    o = [d.HSCatalog.ContentTypeEnum.BaseCabinet,
        d.HSCatalog.ContentTypeEnum.BaseArcCabinet,
        "high cabinet",
        "open cabinet",
        "wall cabinet",
        d.HSCatalog.ContentTypeEnum.ext_FloorBasedWardrobe,
        d.HSCatalog.ContentTypeEnum.ext_TopWardrobe],
    i = [d.HSCatalog.ContentTypeEnum.CabinetZipBoardL,
        d.HSCatalog.ContentTypeEnum.CabinetZipBoardI,
        d.HSCatalog.ContentTypeEnum.CloseBoardL,
        d.HSCatalog.ContentTypeEnum.CabinetDecoPanel],
    r = [d.HSCatalog.ContentTypeEnum.CabinetLightBoard],
    l = [d.HSCatalog.ContentTypeEnum.WardrobeFrame],
    s = e.contentType.isTypeOf(i.concat(r));
    if (!n  &&  !s) return e;
    var c = [],
    u = [d.HSCatalog.ContentTypeEnum.BaseCabinet,
        d.HSCatalog.ContentTypeEnum.BaseArcCabinet,
        d.HSCatalog.ContentTypeEnum.HighCabinet,
        d.HSCatalog.ContentTypeEnum.OpenCabinet,
        d.HSCatalog.ContentTypeEnum.WallCabinet],
    g = function(r) {

        if (!r.contentType.isTypeOf(l)  &&  r.contentType.isTypeOf(o))
        if (n) {

            if (e  ! ==   r  &&  !r.contentType.isTypeOf(d.HSCatalog.ContentTypeEnum.BaseArcCornerWardrobe)) {

                var g = r.profile;
                w(r, !0, void 0);
                var f = r.profile;
                if (f  &&  e.z  >=  r.z  &&  e.z  <=  r.ZSize + r.z) {

                    for (var h, m, _, v, C = !1, b = 0; b < a.length; b++) {

                        h = a[b],
                        m = a[(b + 1) % a.length];
                        for (var S = 0; S < f.length  &&  (_ = f[S], v = f[(S + 1) % f.length], !(C = d.HSCore.Util.Math.isPointInLineSegment(h, _, v, .00201)  &&  d.HSCore.Util.Math.isPointInLineSegment(m, _, v, .00201))); S++);
                        if (C) break
                    }
                if (C  &&  h  &&  m) {

                    var I = 0;
                    r.states  &&  (I  +=  r.states.ID_door_thickness ? r.states.ID_door_thickness.value : .02, I  +=  r.states.ID_door_gap ? r.states.ID_door_gap.value : .002);
                    var M = new p.Vector2(m.x - h.x, m.y - h.y).normalize();
                    r.contentType.isTypeOf(u)  ||  (M = M.rotateAround({

                        x: 0,
                        y: 0
                    }, -90 * Math.PI / 180).multiplyScalar(I));
                var A = e.profile.slice();
                A.forEach((function(e) {

                    [h, m].forEach((function(t) {

                        if (d.HSCore.Util.Math.isSamePoint(e, t)) {

                            var n = M.clone().add(t);
                            e.x = n.x, e.y = n.y
                        }
                }))
        })),
    c.push(A)
}
r.profile = g
}
}
} else if (s) {

w(r, t, void 0);
var T = r.profile;
if (T  &&  Math.abs(r.ZSize + r.z - e.ZSize - e.z) < .2) {

    for (var x = [], E = 0; E < a.length; E++) {

        var k = {

            x: 0,
            y: 0
        },
    P = a[E],
    H = a[(E + 1) % a.length];
    k.x = .5 * (P.x + H.x),
    k.y = .5 * (P.y + H.y);
    for (var D = 0; D < T.length; D++) {

        var R = T[D],
        z = T[(D + 1) % T.length],
        B = d.HSCore.Util.Math.closestDistanceToSegment(k, R, z);
        B < y  &&  x.push({

            dist: B,
            cabinetEdge: [R, z],
            boardEdge: [P, H]
        })
}
}
x.sort((function(e, t) {

    return e.dist - t.dist
}));
var L = e.contentType.isTypeOf(d.HSCatalog.ContentTypeEnum.CabinetLightBoard);
if (x.length > 0  &&  (d.HSCore.Util.Math.nearlyEquals(Math.cos(r.rotation * Math.PI / 180), Math.cos(e.rotation * Math.PI / 180), .01)  ||  L  &&  d.HSCore.Util.Math.nearlyEquals(Math.cos((r.rotation - e.rotation) * Math.PI / 180), 0, .01))) {

    var U = x[0],
    O = d.HSCore.Util.Math.getDistance(U.cabinetEdge[0], U.cabinetEdge[1]),
    F = d.HSCore.Util.Math.getDistance(U.boardEdge[0], U.boardEdge[1]);
    if (Math.abs(O - F)  <=  .04  ||  e.contentType.isTypeOf(i)) {

        d.HSCore.Util.Math.isSamePoint(U.cabinetEdge[0], U.boardEdge[0], y)  ||  d.HSCore.Util.Math.isSamePoint(U.cabinetEdge[0], U.boardEdge[1], y)  ||  d.HSCore.Util.Math.isSamePoint(U.cabinetEdge[1], U.boardEdge[0], y)  ||  d.HSCore.Util.Math.isSamePoint(U.cabinetEdge[1], U.boardEdge[1]);
        for (var N = 0, W = 0; W < a.length; W++) {

            var V = d.HSCore.Util.Math.closestDistance(a[W], U.cabinetEdge[0], U.cabinetEdge[1]);
            N < V  &&  (N = V)
        }
    var j = new p.Vector2(U.cabinetEdge[1].x - U.cabinetEdge[0].x, U.cabinetEdge[1].y - U.cabinetEdge[0].y).normalize(),
    q = (j = j.rotateAround({

        x: 0,
        y: 0
    }, -90 * Math.PI / 180).multiplyScalar(N)).clone().add(U.cabinetEdge[0]),
G = j.clone().add(U.cabinetEdge[1]);
c.push([q, G, U.cabinetEdge[1], U.cabinetEdge[0]])
}
}
}
}
};
return HSApp.App.getApp().floorplan.forEachPAssembly((function(e) {

    g(e)
})),
HSApp.App.getApp().floorplan.forEachContent((function(e) {

    g(e)
})),
c.length > 0  &&  (c = d.HSCore.Util.Collision.ClipPolygon([], c, {

    operation: d.HSCore.Util.Collision.ClipType.union
})),
c.length > 0  &&  (e.profile = c[0]),
e
},
k = (t.isPAssembly = function(e) {

    return e instanceof d.HSCore.Model.PAssembly
}, t.isContent = function(e) {

return e instanceof d.HSCore.Model.Content
}),
P = (t.isEqualizationBoard = function(e) {

    if (!e.contentType) {

        var t = e.localId;
        return !!(t  &&  (t.match("vertical")  ||  t.match("horizontal"))  &&  e instanceof d.HSCore.Model.PModel)
    }
return !1
}, t.isPassemblyContainContent = function(e) {

for (var t in e)
if (k(e[t])  &&  !e[t].metadata.contentType.isTypeOf(d.HSCatalog.ContentTypeEnum.CabinetComponent)) return !0
}, t.isEmptyObj = function(e) {

for (var t in e) return !1;
return !0
}),
H = (t.isAllCabinetComponent = function(e) {

    if (P(e)) return !1;
    for (var t in e)
    if (!k(e[t])  ||  !e[t].metadata.contentType.isTypeOf(d.HSCatalog.ContentTypeEnum.CabinetComponent)) return !1;
    return !0
}, t.isPContent = function(e) {

return e  &&  e.parents  &&  void 0  ! ==   Object.values(e.parents).find((function(e) {

    return e instanceof d.HSCore.Model.PContent
}))
}),
D = (t.isCabinetDoor = function(e) {

    return !(!H(e)  ||  !e.contentType.isTypeOf([d.HSCatalog.ContentTypeEnum.CabinetDrawer, d.HSCatalog.ContentTypeEnum.CabinetFlipDoor, d.HSCatalog.ContentTypeEnum.CabinetDoor]))
}, t.isCabinetHandler = function(e) {

return !(!H(e)  ||  !e.contentType.isTypeOf([d.HSCatalog.ContentTypeEnum.CabinetHandleType0, d.HSCatalog.ContentTypeEnum.CabinetHandleType1]))
}, t.getHandlerIndex = function(e, t) {

var n = 3 * (3 - ((t.z - e.z) / (.25 * e.ZLength)).toFixed(0)) + 1;
return t.x < 0  &&  n--, t.x > 0  &&  n++, n
}, function(e) {

return e ? ((e = e.map((function(e) {

    return e ? e.ID ? {

        entityId: e.ID
    } : e instanceof Array ? D(e) : e : e
}))).forEach((function(e) {

e  &&  "object"   == =  (0, s.default)(e)  &&  Object.keys(e).forEach((function(t) {

    e[t]  &&  e[t].ID  &&  (e[t] = {

        entityId: e[t].ID
    })
}))
})), e) : e
}),
R = (t.getRequestInfo = function(e) {

    var t = e.getComposeSpec(),
    n = [];
    return t  &&  t.type   == =  d.HSConstants.RequestType.Batch ? n = t.data : e.args  &&  e.type   == =  d.HSConstants.RequestType.Composite ? n = e.args[0] : e  &&  n.push(e), n.map((function(e) {

        return {

            type: e.type,
            args: D(e.getComposeSpec())
        }
}))
}, t.isSameMaterial = function(e) {

var t = function(e) {

    var t = e.getMaterial(d.HSCore.Model.CustomizedCabinetComponentEnum.Body);
    return t  &&  t.seekId
},
n = t(e[0]);
return e.every((function(e) {

    return t(e)   == =  n
}))
}, t.isSameStyle = function(e) {

var t = e[0].seekId;
return e.every((function(e) {

    return e.seekId   == =  t
}))
}, t.fixnumber = function(e) {

var t = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : 3;
return 1 * e.toFixed(t)
}),
z = t.fixpoint = function(e) {

    var t = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : 3;
    return e.x = R(e.x, t),
    e.y = R(e.y, t),
    e.hasOwnProperty("z")  &&  (e.z = R(e.z, t)),
    e
},
B = t.fixpoints = function(e, t) {

    return e.map((function(e) {

        return z(e, t)
    }))
},
L = t.zCounter = function(e) {

    return R(e.ZSize + (e.z ? e.z : 0), 2)
},
U = function(e, t, n) {

    for (var a = 0, o = e.length; a < o; a++)
    for (var i = 0, r = t.length; i < r; i++) {

        var l = e[a],
        s = e[(a + 1) % o],
        c = t[i],
        u = t[(i + 1) % r];
        if (d.HSCore.Util.Math.isSegmentsOverlapped(l, s, c, u, n)) {

            var p = d.HSCore.Util.Math.getPerpendicularIntersect(l, c, u),
            g = d.HSCore.Util.Math.getPerpendicularIntersect(s, c, u),
            f = d.HSCore.Util.Math.getPerpendicularIntersect(c, l, s),
            h = d.HSCore.Util.Math.getPerpendicularIntersect(u, l, s),
            m = [];
            if (d.HSCore.Util.Math.isPointInLineSegment(p, c, u)  &&  m.push(l), d.HSCore.Util.Math.isPointInLineSegment(g, c, u)  &&  m.push(s), d.HSCore.Util.Math.isPointInLineSegment(f, l, s)  &&  m.push(f), d.HSCore.Util.Math.isPointInLineSegment(h, l, s)  &&  m.push(h), 2  ==  (m = d.HSCore.Util.Math.removeDuplicatePoints(m)).length) {

                var y = [];
                if (y.push(m[0]), y.push(d.HSCore.Util.Math.getPerpendicularIntersect(m[0], c, u)), y.push(d.HSCore.Util.Math.getPerpendicularIntersect(m[1], c, u)), y.push(m[1]), 4  ==  (y = d.HSCore.Util.Math.removeDuplicatePoints(y)).length) return y.map((function(e) {

                    return {

                        x: e.x,
                        y: e.y,
                        z: 0
                    }
            }))
    }
}
}
},
O = (t.updateToleranceOfPaths = function(e) {

    for (var t = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : y, n = e, a = 0, o = e.length; a < o; a++)
    for (var i = a + 1; i < o; i++)
    if (!d.HSCore.Util.Math.isPolygonOverlapped(e[a], e[i])) {

        var r = U(e[a], e[i], t);
        r  &&  !d.HSCore.Util.Math.isClockwise(r)  &&  (r = r.slice(0).reverse()), r  &&  n.push(r)
    }
return n
}, t.mapZCounter = function(e, t) {

for (var n = new Map, a = 0, o = e.length; a < o; a++) {

    var i = e[a],
    r = void 0;
    if (t) r = i.z ? i.z : 0;
    else {

        if (!i.ZSize  &&  !i.z) continue;
        r = L(i)
    }
r = R(r);
var l = n.get(r);
l  ||  (l = []), l.push(i), n.set(r, l)
}
return n
}, t.mapWrapToekickHeight = function(e) {

for (var t = new Map, n = 0, a = e.length; n < a; n++) {

    var o = e[n],
    i = o.z ? o.z : 0;
    i = R(i);
    var r = t.get(i);
    r  ||  (r = new Map);
    var l = o.states.ID_toekickboard_height ? o.states.ID_toekickboard_height.value : 0;
    l = R(l);
    var s = r.get(l);
    s  ||  (s = []), s.push(o), r.set(l, s), t.set(i, r)
}
return t
}, function(e, t, n) {

if (!n) return e;
var a = {

    front: n  &&  n.front ? n.front : 0,
    right: n  &&  n.right ? n.right : 0,
    back: n  &&  n.back ? n.back : 0,
    left: n  &&  n.left ? n.left : 0
};
if (a.front + a.right + a.back + a.left   == =  0) return e;
var o = {

    x: 0,
    y: 0
},
i = [],
r = 0;
if (t.contentType.isTypeOf(d.HSCatalog.ContentTypeEnum.CabinetLightBoard)) {

    if (!t.VRotation) return e;
    r = t.VRotation;
    for (var l = Number((r / 90).toFixed(0)), s = JSON.parse(JSON.stringify(e)), c = 0; c < 4; ++c) s[c] = e[(c + l + 4) % 4];
    e = s
}
var u = [];
t.outline  &&  0   == =  t.outline.length  &&  t.refreshBoundInternal();
for (var p = 0; p < 4; p++) i.push(d.HSCore.Util.Math.rotatePointCW(o, {

    x: e[p].x,
    y: e[p].y
}, -t.rotation + r)), u.push(d.HSCore.Util.Math.rotatePointCW(o, {

x: t.outline[p].x,
y: t.outline[p].y
}, -t.rotation + r));
Je.processPointsForExtend(i, u, a);
for (var g = 0; g < 4; g++) i[g] = d.HSCore.Util.Math.rotatePointCW(o, {

    x: i[g].x,
    y: i[g].y
}, t.rotation - r);
if (t.contentType.isTypeOf(d.HSCatalog.ContentTypeEnum.CabinetLightBoard)) {

    var f = 1 * -(r / 90).toFixed(0),
    h = JSON.parse(JSON.stringify(e));
    for (c = 0; c < 4; ++c) h[c] = i[(c + f + 4) % 4];
    i = h
}
for (var m = 0; m < 4; m++) e[m].x = i[m].x, e[m].y = i[m].y;
return e
}),
F = function(e, t, n) {

    if (!n) return e;
    for (var a = {

        front: n  &&  n.front ? n.front : 0,
        right: n  &&  n.right ? n.right : 0,
        back: n  &&  n.back ? n.back : 0,
        left: n  &&  n.left ? n.left : 0
    }, o = {

    x: 0,
    y: 0
}, i = [], r = e.length, l = 0; l < r; l++) i.push(d.HSCore.Util.Math.rotatePointCW(o, {

x: e[l].x,
y: e[l].y
}, -t.rotation));
t.outline  &&  0   == =  t.outline.length  &&  t.refreshBoundInternal();
for (var s = JSON.parse(JSON.stringify(t.outline)), c = 0; c < 4; c++) s[c] = d.HSCore.Util.Math.rotatePointCW(o, {

    x: s[c].x,
    y: s[c].y
}, -t.rotation);
Je.processPointsForExtend(i, s, a, !0);
for (var u = 0; u < r; u++) i[u] = d.HSCore.Util.Math.rotatePointCW(o, {

    x: i[u].x,
    y: i[u].y
}, t.rotation);
for (var p = 0; p < r; p++) e[p].x = i[p].x,
e[p].y = i[p].y;
return e
},
N = (t.calcClipPaths = function(e, t, n) {

    var a = new Map;
    return e.forEach((function(e, o) {

        var i = [];
        e.forEach((function(e) {

            var a, o = (a = n ? E(e, n.flagOfHighLowCountertop, n.flagofDoor, n.detectCloseEntity, n.type) : e.contentType.isTypeOf(d.HSCatalog.ContentTypeEnum.BarCounter) ? x(e, !1) : E(e, !1, !0, !1, void 0)).profile.map((function(e) {

                return {

                    x: e.x,
                    y: e.y,
                    z: 0,
                    doorThickness: e.doorThickness  ||  0
                }
        }));
    o = o.length < 5 ? O(o, a, t) : F(o, a, t), o = B(o), i.push(o)
})), a.set(o, i)
})), a
}, t.calcClipPathsWithHighLowCountertop = function(e, t) {

var n = new Map;
return e.forEach((function(e, a) {

    var o = [];
    e.forEach((function(e) {

        var n = E(e, !0, !1, void 0, void 0),
        a = n.profile.map((function(e) {

            return {

                x: e.x,
                y: e.y,
                z: 0
            }
    }));
a = a.length < 5 ? O(a, n, t) : F(a, n, t), a = B(a), o.push(a)
})), n.set(a, o)
})), n
}, t.calcClipPolygon = function(e, t) {

var n = new Map;
return e.forEach((function(e, a) {

    var o = d.HSCore.Util.Collision.ClipPolygon([], e, {

        operation: d.HSCore.Util.Collision.ClipType.union
    });
"lightLine"  ==  t  &&  N(e, o), n.set(a, o)
})), n
}, function(e, t) {

var n = function(e, t, n) {

    var a, o = f(n);
    try {

        for (o.s(); !(a = o.n()).done;)
        for (var i = a.value, r = 0; r < i.length; r++) {

            var l = i[r],
            s = i[(r + 1) % i.length];
            if (l.doorThickness  &&  s.doorThickness  &&  d.HSCore.Util.Math.isSegmentsOverlapped(e, t, l, s, .001)) return e.doorThickness = l.doorThickness, void(t.doorThickness = s.doorThickness)
        }
} catch (e) {

o.e(e)
} finally {

o.f()
}
};
t.forEach((function(t) {

    for (var a = 0; a < t.length; a++) {

        var o = t[a],
        i = t[(a + 1) % t.length];
        n(o, i, e)
    }
}))
});

function W(e) {

    if (e instanceof d.HSCore.Model.PAssembly) return e.contentType.isTypeOf(d.HSCatalog.ContentTypeEnum.CabinetLightBoard)
}

function V(e) {

    return !(!e  ||  !e.metadata)  &&  (e instanceof d.HSCore.Model.Obstacle  ||  !(!e.metadata.contentType  ||  !e.metadata.contentType.isTypeOf(["obstacle"])))
}
var j = t.SubObstacle = function(e, t, n) {

    var a = [];
    HSApp.App.getApp().floorplan.forEachContent((function(e) {

        if (!e.isFlagOn(d.HSCore.Model.EntityFlagEnum.removed)  &&  (V(e)  ||  e.contentType  &&  e.contentType.isTypeOf(d.HSCatalog.ContentTypeEnum.HighCabinet)  &&  "countertop"   == =  t  &&  e.z < .5  ||  n  &&  e.contentType  &&  e.contentType.isTypeOf(d.HSCatalog.ContentTypeEnum.CabinetLightBoard)  &&  e.ZSize + e.z  >=  1.5  &&  e.z < .5  &&  "countertop"   == =  t  ||  T(e)  &&  e._host  &&  e._host.contentType  &&  e._host.contentType.isTypeOf("high cabinet")  &&  !e.isFlagOn(d.HSCore.Model.EntityFlagEnum.hidden))) {

            w(e, void 0, void 0);
            var o = B(JSON.parse(JSON.stringify(e.profile)));
            if (!V(e)  &&  e.contentType  &&  e.contentType.isTypeOf(d.HSCatalog.ContentTypeEnum.CabinetLightBoard)) o = E(e, !1, !0, !0, t).profile;
            a.push(B(JSON.parse(JSON.stringify(o))))
        }
}));
var o = [];
if ("room"   == =  t) return e.forEach((function(e) {

    e = d.HSCore.Util.Collision.ClipPolygon([e], a, {

        operation: d.HSCore.Util.Collision.ClipType.diff
    });
for (var t = 0; t < e.length; t++) {

    var n = e[t];
    0   == =  t ? o.push(n) : d.HSCore.Util.Math.isPolygonInPolygon(n, e[0])  ||  o.push(n)
}
})),
o;
return e.forEach((function(e) {

    var n = JSON.parse(JSON.stringify(a));
    e.length > 0  &&  HSApp.App.getApp().floorplan.forEachContent((function(a) {

        var o, i = (a.contentType.isTypeOf(d.HSCatalog.ContentTypeEnum.ext_CabinetWithToeKick)  &&  (o = a, !(d.HSCore.Util.PAssemblyBody.isFiveCornerCabinet(o)  ||  d.HSCore.Util.PAssemblyBody.isStrightCornerCabinet(o)))  ||  a.contentType.isTypeOf(d.HSCatalog.ContentTypeEnum.CabinetLightBoard)  &&  u.default.MathUtils.larger(e[0].z, a.z, 1e-4))  &&  "countertop"   == =  t  &&  u.default.MathUtils.larger(a.ZSize + a.z, e[0].z, 1e-4),
        r = a.contentType.isTypeOf(d.HSCatalog.ContentTypeEnum.ext_TopWardrobe)  &&  "topline"   == =  t  &&  d.HSCore.Util.Math.nearlyEquals(a.z, e[0].z, 1e-4);
        if (i  ||  r)
        if (a.contentType.isTypeOf(d.HSCatalog.ContentTypeEnum.CabinetLightBoard)) {

            var l = E(a, !1, !0, !0, t).profile;
            l = B(JSON.parse(JSON.stringify(l))), n.push(l)
        } else {

        w(a, void 0, void 0);
        var s = -a.XSize / 2,
        c = a.XSize / 2,
        p = -a.YSize / 2,
        g = a.YSize / 2,
        f = new Array(4);
        f[3] = {

            x: s,
            y: g
        }, f[2] = {

        x: c,
        y: g
    }, f[1] = {

    x: c,
    y: p - .042
}, f[0] = {

x: s,
y: p - .042
}, a.contentType.isTypeOf(d.HSCatalog.ContentTypeEnum.CabinetLightBoard)  &&  (f[1] = {

x: c,
y: p
}, f[0] = {

x: s,
y: p
});
for (var h = 0; h < 4; ++h) f[h] = d.HSCore.Util.Math.rotatePointCW({

    x: 0,
    y: 0
}, f[h], a.rotation).add(a);
var m = f;
m = B(JSON.parse(JSON.stringify(m))), n.push(m)
}
}));
var i = JSON.parse(JSON.stringify(e));
1  ! ==   (e = d.HSCore.Util.Collision.ClipPolygon([e], n, {

    operation: d.HSCore.Util.Collision.ClipType.diff
})).length ? e = [i] : N([i], e), e.forEach((function(e) {

return o.push(e)
}))
})),
o
};
t.calcAddRoomPath = function(e, t, n, a) {

    var o = Ke(t);
    o = j(o, "room", !0);
    for (var i = function(t) {

        var i = e[t].map((function(e) {

            return {

                x: e.x,
                y: e.y,
                z: a[t]
            }
    }));
d.HSCore.Util.Collision.ClipPolygon(o, [i], {

    operation: d.HSCore.Util.Collision.ClipType.diff
}).forEach((function(a) {

var o = Math.abs(u.default.PolygonUtils.getArea(a)),
i = a.slice(0);
d.HSCore.Util.Math.isSamePoint(i[0], i[i.length - 1], d.HSConstants.Constants.CABINET_HEIGHT_EQUAL_TOL)  ||  i.push(i[0]);
var r = d.HSCore.Util.Math.isClockwise(i),
l = d.HSCore.Util.Math.getBounds(a);
if (Array.isArray(l)  &&  (l[2] < .005  ||  l[3] < .005));
else if (o < .5  &&  !r  ||  o < .1) {

    var s = [e[t]];
    s.push(a);
    var c = d.HSCore.Util.Collision.ClipPolygon([], s, {

        operation: d.HSCore.Util.Collision.ClipType.union
    });
"lightLine"  ==  n  &&  c.length > 0  &&  N([e[t]], [c[0]]), e[t] = c[0], e[t]  ||  (e[t] = [])
}
})), e[t] = e[t].map((function(e) {

return "lightLine"  ==  n ? {

    x: e.x,
    y: e.y,
    z: a[t],
    doorThickness: e.doorThickness  ||  0
} : {

x: e.x,
y: e.y,
z: a[t]
}
}))
}, r = 0, l = e.length; r < l; r++) i(r);
return j(e, n, void 0)
},
t.calcAddRoomPathHighLowCountertop = function(e, t, n, a) {

    var o = Ke(t);
    o = j(o, "room", !0);
    for (var i = function(t) {

        var n = e[t].map((function(e) {

            return {

                x: e.x,
                y: e.y,
                z: a[t]
            }
    }));
d.HSCore.Util.Collision.ClipPolygon(o, [n], {

    operation: d.HSCore.Util.Collision.ClipType.diff
}).forEach((function(n) {

var a = Math.abs(u.default.PolygonUtils.getArea(n));
if (a < .5  &&  !d.HSCore.Util.Math.isClockwise(n)  ||  a < .1) {

    var o = [e[t]];
    o.push(n), e[t] = d.HSCore.Util.Collision.ClipPolygon([], o, {

        operation: d.HSCore.Util.Collision.ClipType.union
    })[0], e[t]  ||  (e[t] = [])
}
})), e[t] = e[t].map((function(e) {

return {

    x: e.x,
    y: e.y,
    z: a[t]
}
}))
}, r = 0, l = e.length; r < l; r++) i(r);
return e = e.filter((function(e) {

    return 0  ! ==   e.length
}))
};

function q(e, t) {

    for (var n = -1, a = -1, o = -1, i = 0; i < t.length; i++) Math.abs(t[i][0] - e.x) < 1e-4  &&  Math.abs(t[i][1] - e.y) < 1e-4  &&  (n = i);
    return -1  ==  n ? "1" : (n % 2  ==  0 ? (a = n, o = n + 1) : (a = n, o = n - 1), Math.abs(t[a][0] - t[o][0]) < 1e-4 ? "3" : Math.abs(t[a][1] - t[o][1]) < 1e-4 ? "2" : void 0)
}
var G = t.calcOffsetWithoutDiffCountertop = function(e, t) {

    var n = new p.Vector2;

    function a(e, t, a, o) {

        return (t  &&  a ? (new p.Vector2).addVectors(t, a).normalize().divideScalar(Math.sin(Math.PI / 4)) : (t  ||  a).clone()).rotateAround(n, Math.PI / 2).multiplyScalar(o).add(e)
    }
return e.reduce((function(e, o) {

    if (0  ==  o.length) return e;
    e.length;
    var i, r = o.length,
    l = o[0].jointRay,
    s = d.HSCore.Util.Math.isSamePoint(o[0], o[r - 1], d.HSConstants.Constants.CABINET_HEIGHT_EQUAL_TOL);
    s  &&  (l = n.clone().subVectors(o[r - 1], o[r - 2]).normalize());
    for (var c = 1; c < r; c++) {

        var u = n.clone().subVectors(o[c], o[c - 1]).normalize(),
        p = a(o[c - 1], l, u, t);
        i  &&  e.push([i, p]), i = p, l = u
    }
return s ? e.push([i, e[0][0]]) : e.push([i, a(o[r - 1], l, o[r - 1].jointRay, t)]), e
}), [])
},
Q = function(e, t, n, a, o, i) {

    var r;
    if (t  &&  n) {

        var l = {

            x: 0,
            y: 0
        },
    s = d.HSCore.Util.Math.lineLineAngle(t, l, n, l);
    r = d.HSCore.Util.Math.nearlyEquals(s, 0, .01) ? (new p.Vector2).addVectors(t, n).normalize() : d.HSCore.Util.Math.nearlyEquals(s, 45, .01) ? (new p.Vector2).addVectors(t, n).normalize().divideScalar(Math.cos(Math.PI / 180 * 22.5)) : (new p.Vector2).addVectors(t, n).normalize().divideScalar(Math.cos(Math.PI / 180 * (s / 2)))
} else r = (t  ||  n).clone();
var c = function(e, t, n) {

    return e.x = e.x * t,
    e.y = e.y * n,
    e
}(r.rotateAround(i, Math.PI / 2).clone(), a, o).clone();
return new p.Vector2(c.x + e.x, c.y + e.y).clone()
},
Y = t.calcOffset = function(e, t, n, a) {

    var o = new p.Vector2;
    return e.reduce((function(e, i) {

        if (0  ==  i.length) return e;
        var r, l;
        l = 1.5 * t, (r = i).length < 3  ||  (d.HSCore.Util.Math.getDistance(r[0], r[1]) < l  &&  r.shift(), d.HSCore.Util.Math.getDistance(r[r.length - 1], r[r.length - 2]) < l  &&  r.pop());
        var s, c = (i = r).length,
        u = i[0].jointRay,
        p = d.HSCore.Util.Math.isSamePoint(i[0], i[c - 1], d.HSConstants.Constants.CABINET_HEIGHT_EQUAL_TOL);
        p  &&  (u = o.clone().subVectors(i[c - 1], i[c - 2]).normalize());
        for (var g = 1; g < c; g++) {

            t  ||  (t = i[g - 1].doorThickness);
            var f = o.clone().subVectors(i[g], i[g - 1]).normalize(),
            h = void 0;
            h = n  &&  0  !=  n.length ? "3"  ==  q(i[g - 1], n) ? Q(i[g - 1], u, f, t, a, o) : "2"  ==  q(i[g - 1], n) ? Q(i[g - 1], u, f, a, t, o) : (q(i[g - 1], n), Q(i[g - 1], u, f, t, t, o)) : Q(i[g - 1], 1  ==  g  &&  i[g - 1].jointRay ? void 0 : u, f, t, t, o), s  &&  e.push([s, h]), s = h, u = f
        }
    return p ? e.push([s, e[0][0]]) : e.push([s, Q(i[c - 1], u, i[c - 1].jointRay, t, t, o)]), e
}), [])
},
Z = t.unionPaths = function(e) {

    var t = [];
    return e.forEach((function(e) {

        if (0  ==  e.length) return [];
        for (var n = e.length, a = 0; a < n - 1; a++) {

            var o = new p.Vector2(e[a].x, e[a].y),
            i = new p.Vector2(e[a + 1].x, e[a + 1].y);
            t.push([o, i])
        }
})),
t
},
X = function(e, t) {

    return e.map((function(e) {

        for (var n = JSON.parse(JSON.stringify(e.map((function(e) {

            return e.doorThickness  ||  t
        })))), a = new Array, o = 0; o < n.length; ++o) {

        0  ==  n[o + 1  ==  n.length ? 0 : o + 1]  ||  0  ==  n[o] ? a.push(0) : a.push(n[o])
    }
return d.HSCore.Util.Polygon.indexOffset(e, a), e
}))
},
K = (t.calcWaterBar = function(e, t, n, a) {

    for (var o = arguments.length > 4  &&  void 0  ! ==   arguments[4]  &&  arguments[4], i = arguments.length > 5  &&  void 0  ! ==   arguments[5]  &&  arguments[5], r = arguments.length > 6 ? arguments[6] : void 0, l = [], s = function() {

        var s, u = t[c];
        switch (a) {

            case d.HSCore.Model.CabinetMoldingEnum.Backsplash:
            s = oe(e[c], n, u, o, i, a).intersections.reverse().map((function(e) {

                return e.reverse()
            }));
        break;
        case d.HSCore.Model.CabinetMoldingEnum.NoDripEdge:
        s = oe(e[c], n, u, o, i, a).free;
        break;
        case d.HSCore.Model.CabinetMoldingEnum.ToeKick:
        s = oe(e[c], n, u, o, i, a), s = ae(s.free, e[c], n, u, d.HSCore.Model.CabinetMoldingEnum.ToeKick).free;
        break;
        case d.HSCore.Model.CabinetMoldingEnum.WrapToekick:
        s = oe(e[c], n, u, o, i, a), s = ae(s.free, e[c], n, u, d.HSCore.Model.CabinetMoldingEnum.WrapToekick).free;
        break;
        case d.HSCore.Model.CabinetMoldingEnum.TopLine:
        s = oe(e[c], n, u, o, i, a), s = ae(s.free, e[c], n, u, d.HSCore.Model.CabinetMoldingEnum.TopLine).free;
        break;
        case d.HSCore.Model.CabinetMoldingEnum.LightLine:
        s = oe(e[c], n, u, o, i, a), s = ae(s.free, e[c], n, u, a).free
    }
var g = d.HSCore.Util.Math.mergePaths(s),
f = void 0  ! ==   r ? r : d.HSConstants.Constants.CABINET_TOP_LINE_OFFSET,
h = 1   == =  g.length  &&  d.HSCore.Util.Math.isSamePoint(g[0][0], g[0][g[0].length - 1], d.HSConstants.Constants.CABINET_HEIGHT_EQUAL_TOL);
a  ! ==   d.HSCore.Model.CabinetMoldingEnum.ToeKick  &&  a  ! ==   d.HSCore.Model.CabinetMoldingEnum.TopLine  &&  a  ! ==   d.HSCore.Model.CabinetMoldingEnum.LightLine  ||  (a   == =  d.HSCore.Model.CabinetMoldingEnum.ToeKick  &&  (f = d.HSConstants.Constants.CABINET_TOE_KICK_OFFSET), h  ||  (a  ! ==   d.HSCore.Model.CabinetMoldingEnum.TopLine  &&  a  ! ==   d.HSCore.Model.CabinetMoldingEnum.LightLine  ||  (g = Xe(g)), a   == =  d.HSCore.Model.CabinetMoldingEnum.LightLine ? (g = i ? G(g, f) : X(g, void 0), s = i ? G(g, f) : Y(g, f, void 0, void 0)) : s = i ? G(g, f) : Z(X(g, f)))), !h  ||  a  ! ==   d.HSCore.Model.CabinetMoldingEnum.ToeKick  &&  a  ! ==   d.HSCore.Model.CabinetMoldingEnum.TopLine  &&  a  ! ==   d.HSCore.Model.CabinetMoldingEnum.LightLine ? s = s.map((function(e) {

    return e.forEach((function(e) {

        e.z = u
    })), {

    start: e[0],
    end: e[1]
}
})).map((function(e) {

return [(new p.Vector3).copy(e.start), (new p.Vector3).copy(e.end)]
})) : (s = d.HSCore.Util.Collision.OffsetPolygon(g, -f)).length > 0  &&  s[0].push(s[0][0]), s = (s = d.HSCore.Util.Math.mergePaths(s)).map((function(e) {

if (0   == =  e.length) return e;
B(e);
var t = d.HSCore.Util.Math.isSamePoint(e[0], e[e.length - 1], d.HSConstants.Constants.CABINET_HEIGHT_EQUAL_TOL),
n = d.HSCore.Util.Math.removeDuplicatePoints(e);
return t  &&  n.length > 0  &&  n.push(n[0]), n
})), l.push(s)
}, c = 0, u = e.length; c < u; c++) s();
return l
}, function(e, t) {

return function(n) {

    var a = e.filter((function(e) {

        return d.HSCore.Util.Math.isPointInLineSegment(n, e.line[0], e.line[1], .003)
    }));
return "lightLine"  ==  t ? {

    pt: {

        x: n.x,
        y: n.y,
        doorThickness: n.doorThickness  ||  0
    },
ptInPaths: a
} : {

pt: {

    x: n.x,
    y: n.y
},
ptInPaths: a
}
}
}),
J = function(e, t) {

    var n,
    a,
    o = t[0],
    i = t[1];
    if (o.ptInPaths.length  ||  i.ptInPaths.length)
    if (n = o.ptInPaths, a = i.ptInPaths, n.some((function(e) {

        return a.includes(e)
    }))) e.intersections.push([o.pt, i.pt]);
else {

    var r = (new p.Vector2).subVectors(i.pt, o.pt).normalize(),
    l = r.clone().negate(),
    s = o.ptInPaths.find((function(e) {

        return d.HSCore.Util.Math.isSamePoint(r, e.ray, d.HSConstants.Constants.CABINET_HEIGHT_EQUAL_TOL)  &&  !d.HSCore.Util.Math.isSamePoint(o.pt, e.line[1], d.HSConstants.Constants.CABINET_HEIGHT_EQUAL_TOL)
    })),
c = o.pt;
if (s) {

    var u = {

        x: s.line[1].x,
        y: s.line[1].y,
        doorThickness: s.line[1].doorThickness  ||  0
    };
e.intersections.push([c, u]),
(c = u).jointRay = r.clone().rotateAround({

    x: 0,
    y: 0
}, Math.PI / 2)
} else c.jointRay = (o.ptInPaths.find((function(e) {

return !d.HSCore.Util.Math.isSamePoint(r, e.ray, d.HSConstants.Constants.CABINET_HEIGHT_EQUAL_TOL)  &&  !d.HSCore.Util.Math.isSamePoint(l, e.ray, d.HSConstants.Constants.CABINET_HEIGHT_EQUAL_TOL)  &&  !d.HSCore.Util.Math.isSamePoint(c, e.line[1], d.HSConstants.Constants.CABINET_HEIGHT_EQUAL_TOL)
}))  ||  {
}).ray,
c.jointRay  &&  (c.jointRay = c.jointRay.clone().negate());
if (s = i.ptInPaths.find((function(e) {

    return d.HSCore.Util.Math.isSamePoint(r, e.ray, d.HSConstants.Constants.CABINET_HEIGHT_EQUAL_TOL)  &&  !d.HSCore.Util.Math.isSamePoint(i.pt, e.line[0], d.HSConstants.Constants.CABINET_HEIGHT_EQUAL_TOL)
}))) e.intersections.push([s.line[0], i.pt]),
d.HSCore.Util.Math.isSamePoint(c, s.line[0], d.HSConstants.Constants.CABINET_HEIGHT_EQUAL_TOL)  ||  e.free.push([c, {

        x: s.line[0].x,
        y: s.line[0].y,
        doorThickness: s.line[0].doorThickness  ||  0,
        jointRay: r.clone().rotateAround({

            x: 0,
            y: 0
        }, -Math.PI / 2)
}]);
else if (!d.HSCore.Util.Math.isSamePoint(c, i.pt, d.HSConstants.Constants.CABINET_HEIGHT_EQUAL_TOL)) {

    var g = (i.ptInPaths.find((function(e) {

        return !d.HSCore.Util.Math.isSamePoint(r, e.ray, d.HSConstants.Constants.CABINET_HEIGHT_EQUAL_TOL)  &&  !d.HSCore.Util.Math.isSamePoint(l, e.ray, d.HSConstants.Constants.CABINET_HEIGHT_EQUAL_TOL)  &&  !d.HSCore.Util.Math.isSamePoint(i.pt, e.line[0], d.HSConstants.Constants.CABINET_HEIGHT_EQUAL_TOL)
    }))  ||  {
}).ray;
e.free.push([c, {

        x: i.pt.x,
        y: i.pt.y,
        doorThickness: i.pt.doorThickness  ||  0,
        jointRay: g ? g.clone().negate() : void 0
    }])
}
}
else e.free.push([o.pt, i.pt]);
return e
},
$ = function(e, t, n) {

    var a = e,
    o = [];
    HSApp.App.getApp().floorplan.forEachContent((function(e) {

        e.isFlagOn(d.HSCore.Model.EntityFlagEnum.removed)  ||  (V(e)  ||  function(e, t) {

            return "backsplash"   == =  t  &&  (e.contentType  &&  e.contentType.isTypeOf(d.HSCatalog.ContentTypeEnum.HighCabinet)  ||  W(e)  &&  e._host  &&  e._host.contentType  &&  e._host.contentType.isTypeOf("high cabinet"))
        }(e, n))  &&  t  >=  e.z  &&  e.z + e.ZSize  >=  t  &&  o.push(e.profile  ||  [])
}));
var i = [a],
r = d.HSCore.Util.Collision.ClipPolygon(i, o, {

    operation: d.HSCore.Util.Collision.ClipType.diff
});
return "lightLine"  ==  n  &&  N(i, r),
r
},
ee = [d.HSCatalog.ContentTypeEnum.WallCabinet,
    d.HSCatalog.ContentTypeEnum.CornerWallCabinet,
    d.HSCatalog.ContentTypeEnum.TopWardrobe,
    d.HSCatalog.ContentTypeEnum.TopCornerWardrobe,
    d.HSCatalog.ContentTypeEnum.TopOpenWardrobe],
te = [d.HSCatalog.ContentTypeEnum.CabinetZipBoardL,
    d.HSCatalog.ContentTypeEnum.CabinetZipBoardI,
    d.HSCatalog.ContentTypeEnum.CloseBoardL,
    d.HSCatalog.ContentTypeEnum.CabinetDecoPanel],
ne = function(e, t, n, a) {

    var o = [];
    return HSApp.App.getApp().floorplan.forEachPAssembly((function(e) {

        (e.contentType.isTypeOf(ee)  ||  e.contentType.isTypeOf(te))  &&  function(e, t, n) {

            return !(n  ! ==   d.HSCore.Model.CabinetMoldingEnum.TopLine  ||  !t.contentType.isTypeOf(ee)  &&  !t.contentType.isTypeOf(te))  &&  (u.default.MathUtils.larger(e, t.z)  ||  d.HSCore.Util.Math.nearlyEquals(t.z, e, .001))  &&  e < L(t)
        }(n, e, a)  &&  e.isContentInRoom(t)  &&  o.push(e)
})),
o
},
ae = function(e, t, n, a, o) {

    var i = {

        intersections: [],
        free: []
    };
if (!e  ||  0   == =  e.length) return i;
var r = [],
l = !0;
o  ! ==   d.HSCore.Model.CabinetMoldingEnum.TopLine ? (l = !1, HSApp.App.getApp().floorplan.forEachPAssembly((function(e) {

    (e.contentType.isTypeOf(d.HSCatalog.ContentTypeEnum.ext_CabinetWithToeKick)  ||  e.contentType.isTypeOf(d.HSCatalog.ContentTypeEnum.CabinetLightBoard)  &&  d.HSCore.Util.Math.nearlyEquals(e.z, 0, .001))  &&  r.push(e)
}))) : r = ne(0, n, a, o),
o  !=  d.HSCore.Model.CabinetMoldingEnum.WrapToekick  &&  o  !=  d.HSCore.Model.CabinetMoldingEnum.ToeKick  ||  (r = [], HSApp.App.getApp().floorplan.forEachContent((function(e) {

    (e.contentType.isTypeOf(te)  ||  e.contentType.isTypeOf(d.HSCatalog.ContentTypeEnum.CabinetLightBoard))  &&  d.HSCore.Util.Math.nearlyEquals(e.z, 0, .001)  &&  !r.includes(e)  &&  r.push(e)
})));
var s = r.reduce((function(e, t) {

    w(t, l, void 0);
    var n = (t = E(t, !1, !0, !1, void 0)).profile.map((function(e) {

        return new p.Vector2(e.x, e.y)
    }));
n.push(n[0]);
for (var a = 0, o = n.length - 1; a < o; a++) e.push({

    ray: (new p.Vector2).subVectors(n[a], n[a + 1]).normalize(),
    line: n.slice(a, a + 2).reverse()
});
return e
}), []),
c = K(s, o);
return e.map((function(e) {

    return e.map(c)
})).reduce(J, i)
},
oe = function(e, t, n, a, o, i) {

    var r = [];
    if (t) {

        var s = {
        };
    t.forEachWall((function(e) {

        return s[e.id] = e
    }));
var c = function(e, t) {

    var n = (new p.Vector2).subVectors(e.to, e.from).normalize(),
    a = n.clone().rotateAround(new p.Vector2, Math.PI / 2).multiplyScalar(t / 2);
    r.push({

        ray: n,
        line: [e.from, e.to].map((function(e) {

            return a.clone().add(e)
        }))
})
},
g = HSApp.App.getApp().geometryManager.getFaceRoomInfo(t);
g  &&  g.wallFaces  &&  g.wallFaces.loop  &&  g.wallFaces.loop.loopEdges  &&  g.wallFaces.loop.loopEdges.length > 0 ? g.wallFaces.loop.loopEdges.forEach((function(e) {

    var t = 0;
    e.edgeID  &&  (t = s[e.edgeID] ? s[e.edgeID].width : 0), console.assert(0  ! ==   t, "can not get wall width"), c(e, t)
})) : t.forEachWall((function(e) {

return c(e, e.width)
}));
var f = r[r.length - 1];
r.forEach((function(e) {

    if (!d.HSCore.Util.Math.isSamePoint(f.ray, e.ray, d.HSConstants.Constants.CABINET_HEIGHT_EQUAL_TOL)  &&  !d.HSCore.Util.Math.isSamePoint(f.ray, e.ray.clone().negate(), d.HSConstants.Constants.CABINET_HEIGHT_EQUAL_TOL)) {

        var t = d.HSCore.Util.Math.lineLineIntersection(f.line[0], f.line[1], e.line[0], e.line[1], d.HSConstants.Constants.CABINET_HEIGHT_EQUAL_TOL);
        t  &&  (f.line[1].x = t.x, e.line[0].x = t.x, f.line[1].y = t.y, e.line[0].y = t.y)
    }
f = e
}), []),
HSApp.App.getApp().floorplan.forEachContent((function(e) {

    if (!e.isFlagOn(d.HSCore.Model.EntityFlagEnum.removed)) {

        var t = V(e)  ||  e instanceof d.HSCore.Model.SewerPipe;
        if (t  ||  a  ||  o) {

            var s = e.contentType.isTypeOf(d.HSCatalog.ContentTypeEnum.HighCabinet)  &&  (i   == =  d.HSCore.Model.CabinetMoldingEnum.NoDripEdge  ||  i   == =  d.HSCore.Model.CabinetMoldingEnum.Backsplash),
            c = e.contentType.isTypeOf(d.HSCatalog.ContentTypeEnum.CabinetLightBoard)  &&  e.ZSize - n > .5  &&  (i   == =  d.HSCore.Model.CabinetMoldingEnum.NoDripEdge  ||  i   == =  d.HSCore.Model.CabinetMoldingEnum.Backsplash),
            g = i   == =  d.HSCore.Model.CabinetMoldingEnum.ToeKick  &&  e.contentType.isTypeOf(d.HSCatalog.ContentTypeEnum.BaseCabinet)  &&  u.default.MathUtils.larger(e.ZSize + e.z, n, 1e-4);
            if (t  ||  s  ||  c  ||  g) {

                w(e, !1, void 0);
                var f = e.profile.slice(0).reverse(),
                h = f[f.length - 1];
                f.forEach((function(e) {

                    var t = new p.Vector2(e.x, e.y),
                    n = new p.Vector2(h.x, h.y),
                    a = (new p.Vector2).subVectors(t, n).normalize();
                    r.push({

                        ray: a,
                        line: [n, t]
                    }), h = e
            }))
    }
} else {

var m = !o  &&  e.contentType.isTypeOf(d.HSCatalog.ContentTypeEnum.ext_CabinetWithToeKick)  &&  u.default.MathUtils.larger(R(e.ZLength + e.z, 2), n, .001)  &&  i   == =  d.HSCore.Model.CabinetMoldingEnum.NoDripEdge,
y = i   == =  d.HSCore.Model.CabinetMoldingEnum.ToeKick  &&  d.HSCore.Util.Math.nearlyEquals(e.z, 0, .001)  &&  e.contentType.isTypeOf(d.HSCatalog.ContentTypeEnum.ext_CustomizedFurniture)  &&  !e.contentType.isTypeOf(d.HSCatalog.ContentTypeEnum.BarCounter),
_ = e.contentType.isTypeOf(d.HSCatalog.ContentTypeEnum.CabinetLightBoard)  &&  u.default.MathUtils.larger(R(e.ZLength + e.z, 2), n, .001)  &&  u.default.MathUtils.larger(n, e.z, 1e-4)  &&  i   == =  d.HSCore.Model.CabinetMoldingEnum.NoDripEdge,
v = e.contentType.isTypeOf(d.HSCatalog.ContentTypeEnum.CustomizedWardrobe)  &&  u.default.MathUtils.larger(R(e.ZLength + e.z, 2), n, .001)  &&  i   == =  d.HSCore.Model.CabinetMoldingEnum.TopLine,
C = e.contentType.isTypeOf(d.HSCatalog.ContentTypeEnum.CloseBoardL)  &&  i   == =  d.HSCore.Model.CabinetMoldingEnum.WrapToekick  &&  d.HSCore.Util.Math.nearlyEquals(e.z, 0, .001),
b = e.contentType.isTypeOf([d.HSCatalog.ContentTypeEnum.WardrobeFrame, d.HSCatalog.ContentTypeEnum.BaseArcCornerWardrobe])  &&  ("wraptoekick"   == =  i  ||  "toekick"   == =  i)  &&  d.HSCore.Util.Math.nearlyEquals(e.z, 0, .001),
S = e.contentType.isTypeOf([d.HSCatalog.ContentTypeEnum.CustomizedCabinet, d.HSCatalog.ContentTypeEnum.CabinetLightBoard])  &&  u.default.MathUtils.larger(R(e.ZLength + e.z, 2), n, .001)  &&  i   == =  d.HSCore.Model.CabinetMoldingEnum.TopLine,
I = e.contentType.isTypeOf(d.HSCatalog.ContentTypeEnum.CabinetLightBoard)  &&  u.default.MathUtils.larger(R(e.ZLength + e.z, 2), n, .001)  &&  u.default.MathUtils.larger(n, e.z, 1e-4)  &&  i   == =  d.HSCore.Model.CabinetMoldingEnum.Backsplash;
if (m  ||  y  ||  _  ||  I  ||  v  ||  S  ||  C  ||  b) {

    var M;
    w(e, i  ! ==   d.HSCore.Model.CabinetMoldingEnum.ToeKick, void 0);
    var A = e.profile.slice(0).reverse();
    if (i   == =  d.HSCore.Model.CabinetMoldingEnum.ToeKick  &&  d.HSCore.Util.Math.nearlyEquals(e.z, 0, .001)) {

        var T = -e.XSize / 2,
        x = e.XSize / 2,
        E = -e.YSize / 2,
        k = e.YSize / 2,
        P = new Array(4),
        H = .022;
        e.contentType.isTypeOf(d.HSCatalog.ContentTypeEnum.CabinetLightBoard)  &&  (H = 0), P[3] = {

            x: T,
            y: k
        }, P[2] = {

        x,
        y: k
    }, P[1] = {

    x,
    y: E - H
}, P[0] = {

x: T,
y: E - H
};
for (var D = 0; D < 4; ++D) P[D] = d.HSCore.Util.Math.rotatePointCW({

    x: 0,
    y: 0
}, P[D], e.rotation).add(e);
A = P
}
var z = function(e) {

    if (!e  ||  !e.length) return [];
    var t = [],
    n = e[e.length - 1];
    return e.forEach((function(e) {

        var a = new p.Vector2(e.x, e.y),
        o = new p.Vector2(n.x, n.y),
        i = (new p.Vector2).subVectors(a, o).normalize();
        n = e, t.push({

            ray: i,
            line: [o, a]
        })
})), t
};
if (i   == =  d.HSCore.Model.CabinetMoldingEnum.Backsplash  &&  I) {

    var B, L = e.profile.slice(0);
    (B = r).push.apply(B, (0, l.default)(z(L)))
}
var U = z(A);
(M = r).push.apply(M, (0, l.default)(U))
}
}
}
})),
HSApp.App.getApp().floorplan.forEachWall((function(e) {

    var n = t.toDiscretePolygon ? t.toDiscretePolygon() : t.toPolygon(),
    a = (new p.Vector2).addVectors(e.to, e.from).multiplyScalar(.5);
    if (d.HSCore.Util.Math.isPointInPolygon(a, n, !0)) {

        var o = (new p.Vector2).subVectors(e.to, e.from).normalize(),
        i = o.clone().rotateAround(new p.Vector2, Math.PI / 2).multiplyScalar(e.width / 2),
        l = [e.from, e.to].map((function(e) {

            return i.clone().add(e)
        })),
    s = [e.to, e.from].map((function(e) {

        return i.clone().negate().add(e)
    }));
r.push({

    ray: o,
    line: l
}), r.push({

ray: i.clone().negate().normalize(),
line: [l[1], s[0]]
}), r.push({

ray: o.clone().negate(),
line: s
}), r.push({

ray: i.clone().normalize(),
line: [s[1], l[0]]
})
}
})),
r.forEach((function(e) {

    Array.isArray(e.line)  &&  e.line.forEach((function(e) {

        z(e)
    })), e.ray  &&  z(e.ray)
})),
r = function(e) {

    for (var t, n, a = e.slice(), o = 0, i = a.length; o < i; o++)
    for (var r = void 0, l = o + 1; l < i; l++)
    if (d.HSCore.Util.Math.isSamePoint(a[o].ray, a[l].ray, d.HSConstants.Constants.CABINET_HEIGHT_EQUAL_TOL)  &&  (t = a[o], n = a[l], r = d.HSCore.Util.Math.isSamePoint(t.line[1], n.line[0], d.HSConstants.Constants.CABINET_HEIGHT_EQUAL_TOL) ? {

        ray: t.ray,
        line: [t.line[0], n.line[1]]
    } : d.HSCore.Util.Math.isSamePoint(n.line[1], t.line[0], d.HSConstants.Constants.CABINET_HEIGHT_EQUAL_TOL) ? {

    ray: t.ray,
    line: [n.line[0], t.line[1]]
} : void 0)) {

a[o] = r,
i--,
o--,
a.splice(l, 1);
break
}
return a
}(r);
var h = $(e, n, i),
m = {

    intersections: [],
    free: []
};
return h.forEach((function(e) {

    var t = e.map(K(r, i)),
    n = t[t.length - 1];
    t.map((function(e) {

        var t = [n, e];
        return n = e, t
    })).reduce(J, m)
})),
m
}
return {

    intersections: [],
    free: []
}
},
ie = t.getParentPAssembly = function(e) {

    if (e  &&  e.parents) {

        var t = Object.values(e.parents)[0];
        return t instanceof d.HSCore.Model.PAssembly ? t : e._host  &&  e._host instanceof d.HSCore.Model.PAssembly  &&  e.metadata.contentType.isTypeOf(d.HSCatalog.ContentTypeEnum.ext_CabinetAppliance) ? e._host : t instanceof d.HSCore.Model.PContent  &&  Object.values(t.parents)[0] instanceof d.HSCore.Model.PAssembly ? Object.values(t.parents)[0] : void 0
    }
};
t.getTopPAssembly = function(e) {

    var t = null;
    if (e.parents  &&  Object.values(e.parents)[0] instanceof d.HSCore.Model.Floorplan) return e;
    for (; e = ie(e);) t = e;
    return t
};

function re(e, t, n) {

    if (!t) return !1;
    var a = Array.isArray(n) ? n : [n],
    o = t.find((function(t) {

        var n = t.equation.split(" ").join("").toLowerCase(),
        o = (e + "_opening").toLowerCase();
        return a.map((function(e) {

            return "".concat(o, "=").concat(e)
        })).includes(n)
}));
return !!o
}

function le(e, t, n, a) {

    if (!isNaN(e)) {

        var o = {
        };
    o[t] = e;
    var i = a.createCommand(HSFPConstants.CommandType.ResizeContents, [n, o, function() {

            return HSFPConstants.RequestType.ResizeContent
        }]);
a.execute(i),
a.complete(i)
}
}
var se = .001;
var ce = {

    x: "x",
    y: "y",
    z: "z"
};

function de(e) {

    return !!Object.values(e.children).find((function(e) {

        return e.contentType  &&  e.contentType.isTypeOf(d.HSCatalog.ContentTypeEnum.CabinetFrontSplashUp)
    }))
}

function ue(e, t) {

    return e.reduce((function(e, t) {

        return e  &&  e[t] ? e[t] : null
    }), t)
}

function pe(e, t, n, a) {

    var o = a,
    i = n,
    r = {

        x: 0,
        y: 0,
        z: 0
    },
l = null,
s = t;
if (n) {

    l = d.HSCore.Util.Math.rotatePointCW({

        x: 0,
        y: 0
    }, {

    x: n.x,
    y: n.y
}, s.ZRotation)
} else l = {

x: s.x,
y: s.y
};
var c = s.z + s.ZLength * s.ZScale;
if (o  &&  t) {

    var u = t.getChild(o);
    u  &&  u instanceof d.HSCore.Model.PExtruding  &&  (c = ge(u))
}
r = {

    x: s.x,
    y: s.y,
    z: c
};
var g = e.contentType,
f = ue(["metadata", "extension", "objInfo", "planes", "cbnt_snap_plane", "points", "0", "z"], e);
if (e instanceof d.HSCatalog.Meta  &&  (f = ue(["extension", "objInfo", "planes", "cbnt_snap_plane", "points", "0", "z"], e)), f ? r.z  -=  f : g.isTypeOf([d.HSCatalog.ContentTypeEnum.Cabinet, d.HSCatalog.ContentTypeEnum.Sink])  &&  (r.z  -=  .194), g.isTypeOf([d.HSCatalog.ContentTypeEnum.VentilationWallAttached, d.HSCatalog.ContentTypeEnum.VentilationCeilingAttached])) {

    f ? r.z = s.z - f : i ? r.z  +=  i.z : g.isTypeOf([d.HSCatalog.ContentTypeEnum.VentilationWallAttached]) ? r.z = s.z - e.ZLength / 2 : r.z = s.z;
    var h = t.getHost();
    if (h.instanceOf(d.HSConstants.ModelClass.NgWall)) {

        var m = (new p.Vector2).subVectors(h.to, h.from).normalize().clone().rotateAround({

            x: 0,
            y: 0
        }, .5 * Math.PI),
    y = new p.Vector2(t.x, t.y).add(m.clone().multiplyScalar(e.YLength / 2 - t.YLength / 2));
    r.x = y.x,
    r.y = y.y
}
} else i  &&  (r.x  +=  l.x, r.y  +=  l.y, r.z  +=  i.z);
return r
}

function ge(e) {

    var t = e.getPaths(),
    n = ie(e),
    a = e.z + e.height;
    return t  &&  t[0]  &&  t[0][0]  &&  (a  +=  t[0][0].z),
    n  &&  (a  +=  n.z),
    a
}

function fe(e) {

    if (e  &&  e instanceof d.HSCore.Model.PAssembly) {

        var t = e.getStateById("ID_active_shape");
        if (t  &&  t.value) {

            if ("cornercuttingleft"   == =  t.value.toString().toLowerCase()) return "left";
            if ("cornercuttingright"   == =  t.value.toString().toLowerCase()) return "right"
        }
}
return ""
}

function he(e, t) {

    var n = [];
    return e.forEachChild((function(e) {

        e instanceof d.HSCore.Model.PContent  &&  e.getContent()  &&  e.getContent().contentType.isTypeOf(t)  &&  n.push(e)
    })),
n
}

function me(e) {

    var t = [];
    e.forEachChild((function(e) {

        e instanceof d.HSCore.Model.PAssembly  &&  e.contentType  &&  e.contentType.isTypeOf(d.HSCatalog.ContentTypeEnum.ParamSwingDoor)  &&  t.push(e)
    }));
var n = [];
return t.forEach((function(e) {

    e.forEachChild((function(e) {

        n.push(e)
    }))
})),
n
}

function ye(e) {

    var t = [];
    return e.forEachChild((function(e) {

        e instanceof d.HSCore.Model.PAssembly  &&  e.contentType  &&  e.contentType.isTypeOf(d.HSCatalog.ContentTypeEnum.ParamDrawer)  &&  t.push(e)
    })),
t
}

function _e(e) {

    return e  &&  e.parents  &&  Object.values(e.parents)[0]
}

function ve() {

    var e = HSApp.App.getApp(),
    t = (e.selectionManager, e.pluginManager.getPlugin(HSFPConstants.PluginType.UserInput)),
    n = e.pluginManager.getPlugin(HSFPConstants.PluginType.Toolbar),
    a = e.pluginManager.getPlugin(HSFPConstants.PluginType.ContextualTools);
    n.getItem("toobar_selection_mode").setData({

        label: "柜体选择"
    }),
e.hotkey.unregisterHotkey("delete"),
e.hotkey.unregisterHotkey("backspace"),
e.hotkey.unregisterHotkey("esc"),
e.hotkey.registerHotkey({

    win: "delete",
    mac: "delete"
}, t.actions.deleteSelectedItems),
e.hotkey.registerHotkey({

    win: "backspace",
    mac: "backspace"
}, t.actions.deleteSelectedItems),
e.hotkey.registerHotkey({

    win: "esc",
    mac: "esc"
}, t.actions.quit),
be(),
a._handler.clearTip(),
LiveHint.hide()
}

function Ce() {

    var e = HSApp.App.getApp(),
    t = e.cmdManager,
    n = t.current;
    if (n  &&  n.type  ! ==   HSFPConstants.CommandType.MoveCamera3D) t.cancel();
    else {

        var a = e.selectionManager;
        a  &&  (a.count > 0 ? a.unselectAll() : ve())
    }
}

function be() {

    var e = HSApp.App.getApp();
    e.cmdManager.current,
    e.selectionManager.getCurrentFilter()
}

function Se() {

    var e = HSApp.App.getApp(),
    t = e.pluginManager.getPlugin(HSFPConstants.PluginType.Toolbar),
    n = e.pluginManager.getPlugin(HSFPConstants.PluginType.ContextualTools);
    t.getItem("toobar_selection_mode").setData({

        label: "部件选择"
    }),
e.hotkey.unregisterHotkey("delete"),
e.hotkey.unregisterHotkey("backspace"),
LiveHint.show("已进入部件选择，如需选择台面或柜体，请按 Esc 或 Alt + V 返回柜体选择", 6e3, null, {

    canclose: !0,
    status: LiveHint.statusEnum.canops
}),
e.hotkey.registerHotkey({

    win: "delete",
    mac: "delete"
}, we),
e.hotkey.registerHotkey({

    win: "backspace",
    mac: "backspace"
}, we),
e.hotkey.unregisterHotkey("Esc"),
e.hotkey.registerHotkey("Esc", Ce),
n._handler.setTip("已进入部件选择, 可以按 Esc 或Alt+V返回柜体选择。"),
be()
}

function we() {

    HSApp.App.getApp().cmdManager
}

function Ie() {
}

function Me(e, t, n, a) {

    var o = !(arguments.length > 4  &&  void 0  ! ==   arguments[4])  ||  arguments[4],
    i = e.localId;
    if (o  &&  (i = e.localId + "_eq"), !a.constraints[i]) {

        var r = new d.HSCore.Constraint.EquationConstraint,
        l = {

            equation: e.localId + "=" + t,
            localId: i,
            type: "position",
            _des: n
        };
    return r.init(l, a.states),
    a.addConstraint(r),
    r
}
return a.constraints[i]
}

function Ae(e, t, n, a) {

    if (a.states[e]) return a.states[e];
    var o = new d.HSCore.State.State;
    return o.localId = e,
    o.__value = t,
    o.name = n,
    o.isEditable = void 0,
    a.addState(o),
    o
}

function Te(e, t) {

    var n = e.x - t.x,
    a = e.y - t.y,
    o = e.z - t.z,
    i = d.HSCore.Util.Math.rotatePointCW({

        x: 0,
        y: 0
    }, {

    x: n,
    y: a
}, -t.rotation);
return {

    x: i.x,
    y: i.y,
    z: o
}
}

function xe(e, t) {

    var n = d.HSCore.Util.Math.rotatePointCW({

        x: 0,
        y: 0
    }, {

    x: e.x,
    y: e.y
}, t.rotation),
a = n.x,
o = n.y,
i = e.z;
return {

    x: a + t.x,
    y: o + t.y,
    z: i + t.z
}
}

function Ee(e) {

    var t = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : void 0,
    n = e.getUniqueParent();
    return !!(n  &&  n.contentType  &&  n.contentType.isTypeOf(d.HSCatalog.ContentTypeEnum.ParamDrawer))  &&  (!t  ||  n   == =  t)
}

function ke(e) {

    if (e) {

        var t = e.paths[0].__children,
        n = e.getUniqueParent();
        return n  &&  n.contentType  &&  n.contentType.isTypeOf(d.HSCatalog.ContentTypeEnum.ParamDrawer) ? n.z : e.z + t[0].z
    }
}

function Pe(e) {

    var t = e.z;
    return e instanceof d.HSCore.Model.PExtruding  &&  (t = ke(e)),
    t
}

function He(e) {

    if (e) {

        var t = e.getUniqueParent();
        return t  &&  t.contentType  &&  t.contentType.isTypeOf(d.HSCatalog.ContentTypeEnum.ParamDrawer) ? t.z : e.z
    }
}

function De(e, t) {

    var n = arguments.length > 2  &&  void 0  ! ==   arguments[2] ? arguments[2] : void 0;

    function a(e, t, n, a) {

        var o = d.HSCore.Util.Math.rotatePointCW({

            x: e.x,
            y: e.y
        }, t, n);
    o.z = t.z;
    var i = new p.Vector3(o.x, o.y, o.z).sub(e).normalize(),
    r = HSApp.View.T3d.Util.ModelSpaceToViewSpace(i);
    return new p.Vector3(r.x, r.y, r.z)
}

function o(e, t, n, a) {

    var o = new b({

        origin: e,
        direction: t.normalize()
    }).intersectObjects(n);
if (o.length > 0) return a.get(o[0].object).entity
}
var i = [],
r = new Map;
! function e(t, a) {

    Object.values(t.children).forEach((function(t) {

        var o = !n  ||  n  &&  !Ee(t, n);
        (t instanceof d.HSCore.Model.PBox  ||  t instanceof d.HSCore.Model.PExtruding)  &&  o  &&  a.push(t), t instanceof d.HSCore.Model.PAssembly  &&  e(t, a)
    }))
}(e, i);
var l = HSApp.App.getApp().getActive3DView(),
s = [],
c = [];
i.forEach((function(e) {

    s.push(l.displayList[e.ID])
})),
s.forEach((function(e) {

    e.node  &&  (c = c.concat(e.node.children), e.node.children.forEach((function(t) {

        r.set(t, e)
    })))
}));
var u = e.rotation,
g = t.x,
f = t.y,
h = t.z,
m = new p.Vector3(g, f, h),
y = HSApp.View.T3d.Util.ModelSpaceToViewSpace(m),
_ = new p.Vector3(y.x, y.y, y.z),
v = o(_, a(m, new p.Vector3(g - .01, f, h), u), c, r),
C = o(_, a(m, new p.Vector3(g + .01, f, h), u), c, r),
S = o(_, a(m, new p.Vector3(g, f + .01, h), u), c, r),
w = o(_, a(m, new p.Vector3(g, f - .01, h), u), c, r);
return {

    leftEntity: v,
    rightEntity: C,
    upEntity: o(_, a(m, new p.Vector3(g, f, h + .01), u), c, r),
    downEntity: o(_, a(m, new p.Vector3(g, f, h - .01), u), c, r),
    frontEntity: S,
    backEntity: w,
    cabinet: e
}
}

function Re(e, t, n, a, o, i, r) {

    var l = void 0;
    l = o ? Object.values(n.children)[0] : n;
    var s = e + "_y",
    c = e + "_z",
    d = e + "_w",
    u = e + "_d",
    p = e + "_h",
    g = Ae(e + "_x", 0, "x postion", t),
    f = Ae(s, 0, "y postion", t),
    h = Ae(c, 0, "Z postion", t),
    m = Ae(d, 0, "width w", t),
    y = Ae(u, 0, "depth d", t),
    _ = Ae(p, 0, "height h", t);
    (a ? (g.__value = r.x, f.__value = r.y, h.__value = r.z, m.__value = r.w, y.__value = r.d, _.__value = r.h) : (Me(g, i.x, "position x", t), Me(f, i.y, "position y", t), Me(h, i.z, "position z", t), Me(m, i.w, "width w", t), Me(y, i.d, "depth d", t), Me(_, i.h, "height h", t)), o)  &&  (HSApp.Selection.Manager.unselect(n), n.removeChild(l.ID), n.assignTo(null), Object.values(n.parents)[0].removeChild(n.ID, !0, !0), l.localId = e, t.addChild(l));
    l.__x = t.states[g.localId],
    l.__y = t.states[f.localId],
    l.__z = t.states[h.localId],
    l.__XLength = t.states[m.localId],
    l.__YLength = t.states[y.localId],
    l.__ZLength = t.states[_.localId],
    l.__x.bindObjectFieldChanged(l, "x"),
    l.__y.bindObjectFieldChanged(l, "y"),
    l.__z.bindObjectFieldChanged(l, "z"),
    l.__XLength.bindObjectFieldChanged(l, "XLength"),
    l.__YLength.bindObjectFieldChanged(l, "YLength"),
    l.__ZLength.bindObjectFieldChanged(l, "ZLength"),
    t.compute()
}

function ze(e, t) {

    var n = arguments.length > 2  &&  void 0  ! ==   arguments[2] ? arguments[2] : 0,
    a = t.leftEntity,
    o = t.rightEntity,
    i = t.upEntity,
    r = t.downEntity,
    l = t.cabinet,
    s = l.states.ID_board_thickness ? l.states.ID_board_thickness.__value : .02,
    c = i instanceof d.HSCore.Model.PBox ? i.z : ke(i),
    u = r instanceof d.HSCore.Model.PBox ? r.z : ke(r),
    p = Math.abs(a.x - o.x) - a.XLength / 2 - o.XLength / 2,
    g = e.YLength,
    h = c - u - s,
    m = (a.x + o.x) / 2,
    y = (a.y, a.YLength > a.XLength ? a.YLength : a.XLength, Pe(r) + s);
    return {

        x: m,
        y: (function(e) {

            var t, n, a = f(e);
            try {

                for (a.s(); !(n = a.n()).done;) {

                    var o = n.value;
                    if (o) {

                        var i = o.y - o.YLength / 2;
                        (void 0   == =  t  ||  t > i)  &&  (t = i)
                    }
            }
    } catch (e) {

    a.e(e)
} finally {

a.f()
}
return t
}([a, o, i, r])  ||  -l.YLength / 2) + s / 2 - n,
z: y,
w: p,
d: g,
h
}
}

function Be(e, t) {

    var n = t.leftEntity,
    a = t.rightEntity,
    o = t.upEntity,
    i = t.downEntity,
    r = t.cabinet,
    l = r.states.ID_board_thickness ? r.states.ID_board_thickness.__value : .02,
    s = "(" + n.localId + "_x + (" + n.localId + "_w) / 2)",
    c = "(" + a.localId + "_x - (" + a.localId + "_w) / 2)",
    u = "(" + s + "+" + c + ") / 2",
    p = "(" + c + "-" + s + ")",
    g = void 0;
    if (o instanceof d.HSCore.Model.PExtruding  &&  r.states[o.localId + "_pt1_z"]) {

        var h = o.getUniqueParent();
        g = h  &&  h.contentType  &&  h.contentType.isTypeOf(d.HSCatalog.ContentTypeEnum.ParamDrawer) ? h.localId + "_z" : o.localId + "_pt1_z",
        r.states[o.localId + "_z"]  &&  (g = o.localId + "_pt1_z + " + o.localId + "_z")
    } else g = o.localId + "_z";
var m = void 0;
r.states[i.localId + "_pt1_z"] ? (m = i.localId + "_pt1_z", r.states[i.localId + "_z"]  &&  (m = i.localId + "_pt1_z + " + i.localId + "_z")) : m = i.localId + "_z";
var y = "(" + m + "+" + l + ")",
_ = "(" + g + "-" + m + ")-" + l,
v = "(" + (function(e) {

    var t, n, a = void 0,
    o = f(e);
    try {

        for (o.s(); !(n = o.n()).done;) {

            var i = n.value;
            if (i) {

                var r = i.y - i.YLength / 2;
                (void 0   == =  t  ||  t > r)  &&  (t = r, a = "(" + i.localId + "_y - (" + i.localId + "_d) / 2)")
            }
    }
} catch (e) {

o.e(e)
} finally {

o.f()
}
return a
}([n, a, o, i])  ||  "(-DEPTH / 2)") + "+ (" + e.localId + "_d) / 2)+(-" + e.localId + "_indent_front)";
r.states.ID_door_thickness;
return {

    x: u,
    y: v,
    z: y,
    w: p,
    d: void 0,
    h: _
}
}

function Le(e) {

    return e  &&  e.metadata  &&  e.metadata.contentType  &&  e.metadata.contentType.isTypeOf(d.HSCatalog.ContentTypeEnum.ParamSwingDoor)
}

function Ue(e) {

    return e  &&  e.metadata  &&  e.metadata.contentType  &&  e.metadata.contentType.isTypeOf(d.HSCatalog.ContentTypeEnum.ParamSwingDoorLeaf)
}

function Oe(e, t) {

    var n = arguments.length > 2  &&  void 0  ! ==   arguments[2] ? arguments[2] : 0,
    a = t.leftEntity,
    o = t.rightEntity,
    i = t.upEntity,
    r = t.downEntity,
    l = t.cabinet,
    s = Ne(l),
    c = We(l),
    d = Math.abs(o.x - a.x) - a.XLength / 2 - o.XLength / 2,
    u = l.YLength - s - c,
    p = (a.x + o.x) / 2,
    g = -n,
    h = l.YLength / 2 - s - c - .05,
    m = function(e) {

        var t,
        n,
        a = f(e);
        try {

            for (a.s(); !(n = a.n()).done;) {

                var o = n.value;
                if (o) {

                    var i = o.y - o.YLength / 2;
                    (void 0   == =  t  ||  t > i)  &&  (t = i)
                }
        }
} catch (e) {

a.e(e)
} finally {

a.f()
}
return t
}([a, o, i, r])  ||  -l.YLength / 2;
return h > m  &&  (u = h - m, g = (m + h) / 2 - n),
{

    x: p,
    y: g,
    w: d,
    d: u
}
}

function Fe(e, t) {

    var n = t.leftEntity,
    a = t.rightEntity,
    o = t.upEntity,
    i = t.downEntity,
    r = t.cabinet,
    l = "(" + n.localId + "_x + (" + n.localId + "_w) / 2)",
    s = "(" + a.localId + "_x - (" + a.localId + "_w) / 2)",
    c = "(" + l + "+" + s + ") / 2",
    d = "(" + s + "-" + l + ")",
    u = "ID_board_thickness";
    r.states.ID_backboard_thickness  &&  (u = "ID_backboard_thickness");
    var p = "0";
    r.states.ID_backboard_offset_d  &&  (p = "ID_backboard_offset_d");
    var g = "((DEPTH / 2)-" + u + "-" + p + "-0.05)",
    h = function(e) {

        var t,
        n,
        a = void 0,
        o = f(e);
        try {

            for (o.s(); !(n = o.n()).done;) {

                var i = n.value;
                if (i) {

                    var r = i.y - i.YLength / 2;
                    (void 0   == =  t  ||  t > r)  &&  (t = r, a = "(" + i.localId + "_y - (" + i.localId + "_d) / 2)")
                }
        }
} catch (e) {

o.e(e)
} finally {

o.f()
}
return a
}([n, a, o, i])  ||  "(-DEPTH / 2)";
return {

    x: c,
    y: "(" + h + "+ (" + e.localId + "_d) / 2)+(-" + e.localId + "_indent_front)",
    w: d,
    d: g + "-" + h
}
}

function Ne(e) {

    var t = e.states.ID_board_thickness ? e.states.ID_board_thickness.__value : .02;
    return e.states.ID_backboard_thickness  &&  (t = e.states.ID_backboard_thickness.__value),
    t
}

function We(e) {

    var t = 0;
    return e.states.ID_backboard_offset_d  &&  (t = e.states.ID_backboard_offset_d.__value),
    t
}

function Ve(e) {

    return e  &&  e.metadata  &&  e.metadata.contentType  &&  e.metadata.contentType.isTypeOf(d.HSCatalog.ContentTypeEnum.ParamDrawer)
}

function je(e, t, n) {

    var a = arguments.length > 3  &&  void 0  ! ==   arguments[3] ? arguments[3] : null;
    return n = n  ||  [],
    e.forEach((function(e) {

        qe(e, t, n, a)
    })),
n
}

function qe(e, t, n) {

    var a = arguments.length > 3  &&  void 0  ! ==   arguments[3] ? arguments[3] : null;
    return n = n  ||  [],
    e.contentType  &&  e.contentType.isTypeOf(t) ? a  &&  a(e)  ||  n.push(e) : e.children  &&  Object.values(e.children).length  &&  e.forEachChild((function(e) {

        qe(e, t, n, a)
    })),
n
}

function Ge(e, t) {

    return d.HSCore.Util.Entity.isChildOf(e, t)
}

function Qe(e) {

    return e instanceof d.HSCore.Model.PAssembly  &&  (e.contentType  &&  e.contentType.isTypeOf(d.HSCatalog.ContentTypeEnum.ParamSwingDoor))
}

function Ye(e, t, n) {

    if (!C.includes(e.localId)) return !1;
    var a = t,
    o = e.states.ID_circle_x.value,
    i = e.states.ID_circle_y.value,
    r = e.states.ID_circle_r.value,
    l = [],
    s = e.states.ID_body_flip.value;
    l.push({

        x: 1   == =  s ? e.XLength / 2 : -e.XLength / 2,
        y: e.YLength / 2
    }),
l.push({

    x: 1   == =  s ? -e.XLength / 2 - a : -e.XLength / 2,
    y: 1   == =  s ? e.YLength / 2 : -e.YLength / 2 - a
});
var c = 16;
e.states.ID_pathSegment_count  &&  (c = e.states.ID_pathSegment_count.value);
for (var d = 2; d < c - 1; d++) {

    var u = 90 * (d - 2) / (c - 4);
    l.push({

        x: 1   == =  s ? o - Math.cos(u * Math.PI / 180) * (r + a) : o + Math.sin(u * Math.PI / 180) * (r + a),
        y: 1   == =  s ? i - Math.sin(u * Math.PI / 180) * (r + a) : i - Math.cos(u * Math.PI / 180) * (r + a)
    })
}
return l.push({

    x: 1   == =  s ? e.XLength / 2 : e.XLength / 2 + a,
    y: 1   == =  s ? -e.YLength / 2 - a : e.YLength / 2
}),
l
}

function Ze(e) {

    var t = -e.XSize / 2,
    n = e.XSize / 2,
    a = -e.YSize / 2,
    o = e.YSize / 2,
    i = !0;
    e.states.ID_body_flip  &&  (i = -1  ! ==   e.states.ID_body_flip.__value);
    var r = [];
    r = i ? [{

            x: n,
            y: o
        },
    {

        x: n,
        y: a
    }] : [{

    x: t,
    y: a
},
{

    x: t,
    y: o
}];
for (var l = 0; l < r.length; ++l) r[l] = d.HSCore.Util.Math.rotatePointCW({

    x: 0,
    y: 0
}, r[l], e.rotation).add(e);
var s = null,
c = null,
u = [d.HSCatalog.ContentTypeEnum.BaseArcCornerWardrobe,
    d.HSCatalog.ContentTypeEnum.TopArcCornerWardrobe];
return HSApp.App.getApp().floorplan.forEachPAssembly((function(t) {

    if (e  ! ==   t  &&  !t.contentType.isTypeOf(u)  &&  null   == =  s) {

        var n = t.profile;
        w(t, !0, void 0);
        var a = t.profile;
        if (a  &&  d.HSCore.Util.Math.nearlyEquals(e.z + e.ZLength, t.ZLength + t.z)) {

            for (var o, i, l = 0; l < a.length; l++) o = a[l], i = a[(l + 1) % a.length], d.HSCore.Util.Math.isPointInLineSegment(r[0], o, i, .001)  &&  d.HSCore.Util.Math.isPointInLineSegment(r[1], o, i, .001)  &&  (s = Math.hypot(o.x - i.x, o.y - i.y), c = t);
            t.profile = n
        }
}
})),
{

    dist: s,
    pAssembly: c
}
}

function Xe(e) {

    var t = .02001;
    return e.map((function(e) {

        var n = e.slice(0);
        if (n.length < 4  ||  d.HSCore.Util.Math.isSamePoint(n[0], n[n.length - 1], t)) return n;
        for (var a = null, o = 1; o < n.length - 2  &&  (d.HSCore.Util.Math.isSamePoint(n[o], n[o - 1], t)  &&  d.HSCore.Util.Math.isSamePoint(n[o + 1], n[o + 2], t)  &&  (a = o), null   == =  a); o++);
        return null  ! ==   a  &&  n.splice(a, 2), n
    }))
}

function Ke(e) {

    var t = HSApp.App.getApp().geometryManager.getGeometry(e),
    n = t.floor ? t.floor : Array.isArray(t) ? t : [];
    return [B(n.map((function(e) {

            return {

                x: e.x,
                y: e.y,
                z: e.z
            }
    })))]
}
var Je = function() {

    function e() {

        (0, i.default)(this, e)
    }
return (0, r.default)(e, null, [{

        key: "processPointsForExtend",
        value: function(t, n, a) {

            for (var o = arguments.length > 3  &&  void 0  ! ==   arguments[3]  &&  arguments[3], i = new p.Vector2(n[0].x - n[1].x, n[0].y - n[1].y).normalize(), r = new p.Vector2(n[1].x - n[2].x, n[1].y - n[2].y).normalize(), l = new p.Vector2(n[2].x - n[3].x, n[2].y - n[3].y).normalize(), s = new p.Vector2(n[3].x - n[0].x, n[3].y - n[0].y).normalize(), c = g.default.cloneDeep(t), d = [], u = 0; u < t.length; u++) {

                var f = (u + 1) % t.length,
                h = new p.Vector2(c[u].x - c[f].x, c[u].y - c[f].y).normalize();
                e._acos90(i, h)  &&  (t[u].y = c[u].y - a.front, t[f].y = c[f].y - a.front, d.push(u), d.push(f)), e._acos90(r, h)  &&  (t[u].x = c[u].x + a.right, t[f].x = c[f].x + a.right), e._acos90(l, h)  &&  (t[u].y = c[u].y + a.back, t[f].y = c[f].y + a.back), e._acos90(s, h)  &&  (t[u].x = c[u].x - a.left, t[f].x = c[f].x - a.left)
            }
        if (o)
        for (var m = 0; m < d.length - 1; m++) {

            var y = t[d[m]].y,
            _ = t[d[m + 1]].y,
            v = Math.abs(y - _);
            (d[m] + 1) % t.length  ==  d[m + 1]  &&  v > .001  &&  (t[d[m]].x = c[d[m]].x - a.front, t[d[m + 1]].x = c[d[m + 1]].x - a.front)
        }
}
}, {

key: "_acos90",
value: function(e, t) {

    var n = (e.x * t.x + e.y * t.y) / Math.sqrt(e.x * e.x + e.y * e.y) / Math.sqrt(t.x * t.x + t.y * t.y);
    return 180 * Math.acos(n) / Math.PI < 80
}
}])
}()
}
