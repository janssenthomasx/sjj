/**
 * Module: ContentUtil
 * Original ID: 46276
 * Exports: ContentUtil, Class
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ContentUtil = void 0;
const i = o(62266),
n = o(20551),
r = o(82625),
a = o(93611),
s = o(94828),
l = o(41464),
c = o(86866),
d = o(26502),
h = o(64144),
u = (0, d.makeObj)(h.ContentUtil, {

    isNearToFloor: e => !!e  &&  (!!HSCore.Util.Math.isZero(e.z)  ||  e.z + .5 * e.ZLength < .5 * HSCore.Doc.getDocManager().activeDocument.scene.activeLayer.height),
    isCeiling(e) {

        return this.isContentOfType(e, [HSCatalog.ContentTypeEnum.ext_Ceiling, HSCatalog.ContentTypeEnum.GeneralAttachToCeiling])
    },
isFeatureWall(e) {

    if (e instanceof i.NCPBackgroundWallSubpart  ||  e instanceof i.NCPBackgroundWallContent  ||  e instanceof i.NCPBackgroundWallArray) {

        let t = e.getUniqueParent();
        for (; t;) {

            if (t.Class  &&  (t.Class   == =  HSConstants.ModelClass.NCPBackgroundWallUnit  ||  t.Class   == =  HSConstants.ModelClass.NCustomizedParametricBackgroundWall)) return !0;
            t = t.getUniqueParent()
        }
}
return this.isContentOfType(e, [HSCatalog.ContentTypeEnum.ExtrusionCustomizedBackgroundWall, HSCatalog.ContentTypeEnum.ExtrusionCustomizedPMBackgroundWall, HSCatalog.ContentTypeEnum.SmartCustomizedBackgroundWall, HSCatalog.ContentTypeEnum.BackgroundWallUnit])
},
isPlantform(e) {

    return this.isContentOfType(e, [HSCatalog.ContentTypeEnum.ExtrusionCustomizedPlatform, HSCatalog.ContentTypeEnum.ExtrusionCustomizedPMPlatform])
},
isCustomizedFeatureModel: e => e instanceof i.CustomizedFeatureModel,
isAirConditioningVent(e) {

    return this.isContentOfType(e, HSCatalog.ContentTypeEnum.AirConditionerVent)
},
isCeilingLight(e) {

    return this.isContentOfType(e, HSCatalog.ContentTypeEnum.ext_CeilingAttachedLighting)
},
isKitchenVentilation(e) {

    return this.isContentOfType(e, HSCatalog.ContentTypeEnum.ext_kitchenVentilation)
},
isCeilingDecoration(e) {

    return this.isContentOfType(e, HSCatalog.ContentTypeEnum.CeilingDecoration)
},
isWindow(e) {

    return this.isContentOfType(e, HSCatalog.ContentTypeEnum.ext_window)
},
isOpening: e => e instanceof HSCore.Model.Opening  &&  !!e.contentType  &&  e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_opening),
isKnob(e) {

    return this.isContentOfType(e, HSCatalog.ContentTypeEnum.ext_knob)
},
isSwitchSocket(e) {

    return this.isContentOfType(e, [HSCatalog.ContentTypeEnum.Switch, HSCatalog.ContentTypeEnum.Socket])
},
isPowerSwitch(e) {

    return this.isContentOfType(e, HSCatalog.ContentTypeEnum.Switch)
},
isSocket(e) {

    return this.isContentOfType(e, HSCatalog.ContentTypeEnum.Socket)
},
isStrongSocket(e) {

    return this.isContentOfType(e, HSCatalog.ContentTypeEnum.StrongSocket)
},
isWeakSocket(e) {

    return this.isContentOfType(e, HSCatalog.ContentTypeEnum.WeakSocket)
},
isWaterHole(e) {

    return this.isContentOfType(e, HSCatalog.ContentTypeEnum.Water)
},
isCWUniqueContent(e) {

    const t = [HSCatalog.ContentTypeEnum.Switch, HSCatalog.ContentTypeEnum.Socket, HSCatalog.ContentTypeEnum.ColdHotWater, HSCatalog.ContentTypeEnum.ColdWater, HSCatalog.ContentTypeEnum.HotWater, HSCatalog.ContentTypeEnum.DistributionBox, HSCatalog.ContentTypeEnum.WeakBox, HSCatalog.ContentTypeEnum.ColdWaterValve, HSCatalog.ContentTypeEnum.WaterSupply];
    return this.isContentOfType(e, t)
},
isConcealedWorkContent(e) {

    return this.isContentOfType(e, HSCatalog.ContentTypeEnum.ext_ConcealedWork)  &&  !this.isContentOfType(e, [HSCatalog.ContentTypeEnum.DeskLamp, HSCatalog.ContentTypeEnum.FloorLamp])
},
isRoofObstacle(e) {

    return this.isContentOfType(e, HSCatalog.ContentTypeEnum.Beam)
},
isColumnOrFlue(e) {

    return this.isContentOfType(e, [HSCatalog.ContentTypeEnum.Column, HSCatalog.ContentTypeEnum.ColumnDiyRound, HSCatalog.ContentTypeEnum.ColumnDiySquare, HSCatalog.ContentTypeEnum.Flue, HSCatalog.ContentTypeEnum.Riser])
},
isBackgroundFurniture(e) {

    const t = null  ==  e ? void 0 : e.contentType;
    return !!t  &&  (t.isTypeOf(HSCatalog.ContentTypeEnum.OutdoorFurniture)  &&  t.isTypeOf("outdoor furniture - floor-based")  ||  t.isTypeOf(HSCatalog.ContentTypeEnum.BuildElement)  &&  t.isTypeOf("background wall model")  ||  t.isTypeOf(HSCatalog.ContentTypeEnum.CustomizedContent)  &&  t.isTypeOf("customized background model"))
},
isElectricalAppliances(e) {

    var t;
    return null   == =  (t = null  ==  e ? void 0 : e.contentType)  ||  void 0   == =  t ? void 0 : t.isTypeOf(HSCatalog.ContentTypeEnum.ext_ElectricalAppliances)
},
isFurnitureLight(e) {

    var t;
    return null   == =  (t = null  ==  e ? void 0 : e.contentType)  ||  void 0   == =  t ? void 0 : t.isTypeOf(HSCatalog.ContentTypeEnum.ext_FurnitureLight)
},
isFurniture(e) {

    if (this.isFurnitureLight(e)) return !0;
    if (this.isElectricalAppliances(e)) return !0;
    if (this.isDiy1Content(e)) return !1;
    if (!(e instanceof HSCore.Model.Content)) return !1;
    if (e instanceof HSCore.Model.PAssembly) return !0;
    if (e instanceof HSCore.Model.DAssembly) return !1;
    if (e instanceof HSCore.Model.DContent) return !1;
    if (e.contentType  &&  e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.CustomizedPersonalizedModel)) return this.isNearToFloor(e);
    if (e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_OnTopOfOthers)  ||  e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_Accessory)  ||  e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.Accessory)  ||  e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.Rug)  ||  e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_ncustomized)  ||  e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.SmartCustomizedBackgroundWall)  ||  e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.BackgroundWallUnit)) return !1;
    if (e instanceof i.NCPBackgroundWallSubpart  ||  e instanceof i.NCPBackgroundWallContent  ||  e instanceof i.NCPBackgroundWallArray) {

        let t = e.getUniqueParent();
        for (; t;) {

            if (t.Class  &&  (t.Class   == =  HSConstants.ModelClass.NCPBackgroundWallUnit  ||  t.Class   == =  HSConstants.ModelClass.NCustomizedParametricBackgroundWall)) return !1;
            t = t.getUniqueParent()
        }
}
return !(e instanceof i.ParametricOpening  ||  this.isCeiling(e)  ||  this.isCeilingLight(e)  ||  this.isConcealedWorkContent(e)  ||  this.isCustomizedFeatureModel(e)  ||  this.isOpening(e)  ||  this.isWindow(e)  ||  this.isRoofObstacle(e)  ||  this.isKnob(e))
},
isDiy1Content: e => !!((null  ==  e ? void 0 : e.contentType)  &&  e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.CustomizedContent)  &&  (e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.CustomizedFeaturewall)  ||  e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.CustomizedFloor)  ||  e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.CustomizedFixedFurniture)  ||  e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.CustomizedCeiling)  ||  e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.CustomizedPlatform)  ||  e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.CustomizedFurniture)  ||  e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.CustomizedPersonalizedModel))),
isDiy2Content: e => !(!(null  ==  e ? void 0 : e.contentType)  ||  !(e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.CustomizedPMInstancePersonal)  ||  e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.CustomizedPMInstanceWall)  ||  e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.CustomizedPMInstanceCeiling)  ||  e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.CustomizedPMInstancePlatform))),
isDIYContent(e) {

    return this.isDiy2Content(e)  ||  this.isDiy1Content(e)
},
isCustomizedFurniture(e) {

    if (!(e instanceof HSCore.Model.Content)) return !1;
    if (e instanceof HSCore.Model.PAssembly  ||  e instanceof HSCore.Model.DAssembly) return !0;
    const t = e.getUniqueParent(),
    o = HSCore.Util.Object.getValueByPaths(["master", "soul", "interactType"], e);
    return e instanceof HSCore.Model.DContent  &&  1   == =  o  &&  t instanceof HSCore.Model.Layer
},
isCustomizedAccessory(e) {

    if (!(e instanceof HSCore.Model.Content)) return !1;
    const t = HSCore.Util.Object.getValueByPaths(["master", "soul", "interactType"], e);
    return [51, 52, 60].includes(t)  ||  e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_OnTopOfOthers)  ||  e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_Accessory)  ||  e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.Accessory)  ||  e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.Rug)
},
isDrawerPanel(e) {

    var t, o;
    const i = null   == =  (o = null   == =  (t = e.getProxyObject())  ||  void 0   == =  t ? void 0 : t.getMaster)  ||  void 0   == =  o ? void 0 : o.call(t, e);
    if (i  &&  i.soulData) {

        const e = i.soulData.categories;
        return Array.isArray(e)  &&  e.includes("a2")
    }
return !1
},
isCustomDrawer(e) {

    var t, o;
    const i = null   == =  (o = null   == =  (t = e.getProxyObject())  ||  void 0   == =  t ? void 0 : t.getMaster)  ||  void 0   == =  o ? void 0 : o.call(t, e);
    if (i  &&  i.soulData) {

        const e = i.soulData.categories;
        return Array.isArray(e)  &&  e.includes("a1")
    }
return !1
},
isDrawerAncestor(e) {

    let t = !1;
    return e.traverse((e => !this.isCustomDrawer(e)  ||  (t = !0, !1))), t
},
isDrawerChild(e) {

    let t = !1;
    return e.getParentsInPath().forEach((e => {

        e instanceof HSCore.Model.DAssembly  &&  this.isCustomDrawer(e)  &&  (t = !0)
    })), t
},
isDoorInDAssemblyCabinet(e) {

    var t, o;
    const i = ["leftHand", "rightHand", "tiltUp", "turnDown", "sliding", "topCover"],
    n = [40, 41];
    if (!(e instanceof HSCore.Model.Content)) return !1;
    if (this.isDrawerAncestor(e)  ||  this.isDrawerChild(e)) return !1;
    const r = null   == =  (o = null   == =  (t = e.getProxyObject())  ||  void 0   == =  t ? void 0 : t.getMaster)  ||  void 0   == =  o ? void 0 : o.call(t, e);
    if (r  &&  r.soulData) {

        const t = r.soulData.doorScene,
        o = r.soulData.interactType,
        a = r.soulData.linkageRelatedType;
        return t  &&  i.includes(t)  ||  e.isSJJCabinetDoor  ||  n.includes(o)  ||  "door"   == =  a
    }
return !1
},
isContentOfType(e, t) {

    if (!(e instanceof HSCore.Model.Content  ||  e instanceof HSCore.Model.CustomizedPMInstanceModel)) return !1;
    const o = e.contentType;
    return !!o  &&  o.isTypeOf(t)
},
isCornerWindow(e) {

    if (!e  ||  !e.contentType) return !1;
    const t = e.contentType;
    return !(!t  ||  !t.isTypeOf(HSCatalog.ContentTypeEnum.CornerWindow)  &&  (!(t.isTypeOf(HSCatalog.ContentTypeEnum.BayWindow)  ||  t.isTypeOf(HSCatalog.ContentTypeEnum.CornerFlatWindow)  ||  t.isTypeOf(HSCatalog.ContentTypeEnum.POrdinaryWindow))  ||  _.isEmpty(e.userFreeData)))
},
isParametricIsBay: e => !(!u.isParametricWindow(e)  ||  !e.contentType.isTypeOf("bay window")  &&  !e.contentType.isTypeOf("corner bay window")),
isParametricWindow(e) {

    if (!e  ||  !e.contentType) return !1;
    const t = e.contentType;
    return !!t  &&  !!t.isTypeOf("param window")
},
isParametricDoor(e) {

    if (!e  ||  !e.contentType) return !1;
    const t = e.contentType;
    return !!t  &&  !t.isTypeOf("door plate")  &&  (!("param window/door window"  ! ==   t.getTypeString()  &&  !t.isTypeOf("param door"))  ||  t.isTypeOf("param door"))
},
isParametricOpening(e) {

    if (!e  ||  !e.contentType) return !1;
    const t = e.contentType;
    return !!t  &&  (t.isTypeOf("param window")  ||  t.isTypeOf("param door"))
},
isStructure: e => e instanceof HSCore.Model.NCustomizedStructure,
getRootContent(e) {

    let t = !1,
    o = e;
    for (; !t  &&  o;) o.parent ? !o.parent  ||  o.parent instanceof a.Layer ? t = !0 : o = o.parent : t = !0;
    return o
},
isDoorInCabinet(e) {

    if (!(e instanceof n.Content)) return !1;
    if (!(e.getFirstParent() instanceof HSCore.Model.PContent)) return !1;
    const t = [HSCatalog.ContentTypeEnum.CabinetDoor, HSCatalog.ContentTypeEnum.CabinetDrawer, HSCatalog.ContentTypeEnum.DrawerDoor, HSCatalog.ContentTypeEnum.CabinetFlipDoor, HSCatalog.ContentTypeEnum.CabinetHandleType0, HSCatalog.ContentTypeEnum.CabinetHandleType1];
    return !!e.contentType  &&  e.contentType.isTypeOf(t)
},
isElecticBox(e) {

    return this.isContentOfType(e, [HSCatalog.ContentTypeEnum.WeakBox, HSCatalog.ContentTypeEnum.DistributionBox])
},
getCeilingContentIn(e, t, o = !1) {

    if (!(t  &&  t instanceof a.Layer)) return;
    let i = [];
    return t.forEachCeilingSlab((e => {

        const t = e.getFaces(s.SlabFaceType.bottom);
        t  &&  (i = i.concat(Object.values(t)))
    })), i = i.filter((t => this.isContentInFloor(e, t))), i  &&  0  ! ==   i.length ? (i.filter((e => o ? e.isSplitCeiling : !e.isSplitCeiling)), i.length > 1  &&  (i = i.sort(((e, t) => HSCore.Util.Math.isPolygonInSidePolygon(e.outerLoop.toPolygon(), t.outerLoop.toPolygon(), !0) ? -1 : 1))), i[0]) : void 0
},
getHostedFace(e) {

    if (!e) return;
    const t = e.getHost();
    if (t instanceof r.Face) return t;
    if (t instanceof l.Wall) {

        if (e instanceof HSCore.Model.CustomizedBackgroundWall) {

            const o = [];
            return t.forEachFace((e => o.push(e))), o.find((t => HSCore.Util.Paints.isCustomizedBackgroundWallOnFace(e, t)))
        }
    return HSCore.Util.Math.isPoint2dLeft(e, t.from, t.to) ? Object.values(t.faces.left)[0] : Object.values(t.faces.right)[0]
}
},
addContent(e) {

    const t = e.content;
    t.setFlagOff(HSCore.Model.EntityFlagEnum.removed, !1, !1);
    const o = e.parent;
    o  &&  o.addChild(t), t.assignTo(e.host), (e.guests  ||  []).forEach((e => {

        e.assignTo(t)
    }))
},
removeContent(e, t = !0, o = !0) {

    const i = e.getUniqueParent(),
    n = e.getHost(),
    r = [];
    return e.forEachContent  &&  e.forEachContent((function (e) {

        r.push(e)
    })), r.forEach((function (e) {

    const t = HSCore.Util.Room.getRoomContentIn(e);
    t  &&  e.assignTo(t)
})), e.setFlagOn(HSCore.Model.EntityFlagEnum.removed), i  &&  i.removeChild(e, t, o), e.assignTo(null), {

content: e,
host: n,
guests: r,
parent: i
}
},
addGroup(e) {

    const t = e.group;
    t.setFlagOff(HSCore.Model.EntityFlagEnum.removed), e.members.forEach((e => {

        t.add(e)
    })), (e.excludedMembers  ||  []).forEach((function (e) {

    e.setFlagOn(HSCore.Model.EntityFlagEnum.removed)
})), (e.hiddenMembers  ||  []).forEach((function (e) {

e.setFlagOn(HSCore.Model.EntityFlagEnum.hidden)
})), e.parent  &&  e.parent.addChild(t);
const o = e.host;
t.assignTo(o), "none"   == =  t.metadata.id  &&  (t.metadata.XLength = t.XLength, t.metadata.YLength = t.YLength, t.metadata.ZLength = t.ZLength)
},
removeGroup(e) {

    const t = e.members.slice(0),
    o = [],
    i = [],
    n = e.getUniqueParent();
    n  &&  n.removeChild(e), t.forEach((function (t) {

        t.isFlagOn(HSCore.Model.EntityFlagEnum.removed) ? o.push(t) : (t.isFlagOn(HSCore.Model.EntityFlagEnum.hidden)  &&  (i.push(t), t.setFlagOff(HSCore.Model.EntityFlagEnum.hidden)), e.remove(t))
    }));
const r = e.getHost();
return e.assignTo(null), e.setFlagOn(HSCore.Model.EntityFlagEnum.removed, !1), {

    group: e,
    members: t,
    excludedMembers: o,
    hiddenMembers: i,
    parent: n,
    host: r
}
},
getCustomizedCabinetSpec(e) {

    const t = HSCore.Model.CustomizedCabinetPartEnum,
    o = {

        cabinet: e,
        parts: {
        },
    counterTop: e.getCounterTop(),
    moldings: [],
    parent: e.getUniqueParent(),
    host: e.getHost()
};
return Object.values(t).forEach((function (t) {

    e.hasSubPart(t)  &&  (o.parts[t] = {
    })
})), e.forEachPart((function (e, t, i) {

t  ! ==   HSCore.Model.CustomizedCabinetPartEnum.Body  &&  (i ? o.parts[t][i] = e : o.parts[t] = e)
})), e.forEachMolding((function (e) {

o.moldings.push(e)
})), o
},
addCustomizedCabinet(e) {

    const t = e.cabinet;
    t.setFlagOff(HSCore.Model.EntityFlagEnum.removed);
    const o = e.parts  ||  {
    };
Object.entries(o).forEach((function (e) {

    const i = e[0],
    n = e[1];
    t.hasSubPart(i) ? Object.entries(o[i]).forEach((function (e) {

        t.setPart(i, e[1], e[0])
    })) : t.setPart(i, n)
})), e.counterTop  &&  t.setCounterTop(e.counterTop), e.moldings.forEach((function (e) {

t.setMolding(e)
})), e.parent.addChild(t), t.assignTo(e.host)
},
removeCustomizedCabinet(e) {

    const t = u.getCustomizedCabinetSpec(e),
    o = t.parts  ||  {
    };
return Object.entries(o).forEach((function (t) {

    const i = t[0];
    e.hasSubPart(i) ? Object.entries(o[i]).forEach((function (t) {

        e.setPart(i, null, t[0])
    })) : e.setPart(i, null)
})), t.parent.removeChild(e.ID), e.assignTo(null), e.setFlagOn(HSCore.Model.EntityFlagEnum.removed), t
},
addCustomizedModel(e) {

    const t = e.content;
    t.setFlagOff(HSCore.Model.EntityFlagEnum.removed), e.parent.addChild(t), t.assignTo(e.host), e.guests.forEach((function (o) {

        o.setFlagOff(HSCore.Model.EntityFlagEnum.removed), e.parent.addChild(o), o.assignTo(t)
    })), e.parent.onEntityDirty()
},
removeCustomizedModel(e) {

    const t = e.getUniqueParent(),
    o = e.getHost(),
    i = [];
    return e.forEachContent((function (e) {

        i.push(e)
    })), i.forEach((function (e) {

    (function (e) {

        return e  &&  e.contentType  &&  (e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_tubeLamp)  ||  e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.KitchenCeiling3d))
    })(e)  &&  (e.assignTo(null), e.remove())
})), e.setFlagOn(HSCore.Model.EntityFlagEnum.removed), t  &&  t.removeChild(e.ID, !0, !1), e.assignTo(null), {

content: e,
host: o,
guests: i,
parent: t
}
},
addCustomizedModelMolding(e) {

    const t = e.molding;
    t.setFlagOff(HSCore.Model.EntityFlagEnum.removed, !1, !1);
    const o = e.parent;
    o  &&  o.addMoldingEntity(t)
},
removeCustomizedModelMolding(e) {

    const t = e.getUniqueParent();
    return e.setFlagOn(HSCore.Model.EntityFlagEnum.removed), t  &&  t.removeMoldingEntity(e), {

        molding: e,
        parent: t
    }
},
addNCustomizedModelMolding(e) {

    if (!e) return;
    const t = e.molding;
    t.setFlagOff(HSCore.Model.EntityFlagEnum.removed, !1);
    const o = e.parent;
    o  &&  o.addChild(t)
},
removeNCustomizedModelMolding(e) {

    const t = e.getUniqueParent();
    return e.setFlagOn(HSCore.Model.EntityFlagEnum.removed), t  &&  t.removeChild(e), {

        molding: e,
        parent: t
    }
},
removeNCustomizedModelLightSlot(e) {

    const t = e.getUniqueParent();
    return e.setFlagOn(HSCore.Model.EntityFlagEnum.removed), t  &&  (t.removeChild(e), t.dirtyGeometry(), t.dirtyChildModels(!0)), {

        lightSlot: e,
        parent: t
    }
},
addCustomizedModelLightSlot(e) {

    const t = e.lightSlot;
    t.setFlagOff(HSCore.Model.EntityFlagEnum.removed, !1, !1);
    const o = e.parent;
    o  &&  o.addLightSlotEntity(t)
},
removeCustomizedModelLightSlot(e) {

    const t = e.getUniqueParent();
    return e.setFlagOn(HSCore.Model.EntityFlagEnum.removed), t  &&  t.removeLightSlotEntity(e), {

        lightSlot: e,
        parent: t
    }
},
addNCustomizedModelLightBand(e) {

    const t = e.lightBand;
    t.setFlagOff(HSCore.Model.EntityFlagEnum.removed, !1, !1);
    const o = e.parent;
    o  &&  o.addChild(t)
},
removeNCustomizedModelLightBand(e) {

    const t = e.getUniqueParent();
    return e.setFlagOn(HSCore.Model.EntityFlagEnum.removed), t  &&  t.removeChild(e), {

        lightBand: e,
        parent: t
    }
},
addCustomizedModelLightBand(e) {

    const t = e.lightBand;
    t.setFlagOff(HSCore.Model.EntityFlagEnum.removed, !1, !1);
    const o = e.parent;
    o  &&  o.addLightBandEntity(t)
},
removeCustomizedModelLightBand(e) {

    const t = e.getUniqueParent();
    return e.setFlagOn(HSCore.Model.EntityFlagEnum.removed), t  &&  t.removeLightBandEntity(e), {

        lightBand: e,
        parent: t
    }
},
restoreRemovedLightBand(e, t) {

    e.setFlagOff(HSCore.Model.EntityFlagEnum.removed), t  &&  t.addChild(e)
},
getCornerWindowSpec: e => ({

    cornerWindow: e,
    models: Object.values(e.children),
    parent: e.getUniqueParent(),
    host: e.getHost()
}),
addCornerWindow(e) {

    const t = e.cornerWindow;
    t.setFlagOff(HSCore.Model.EntityFlagEnum.removed, !1), e.models.forEach((function (e) {

        t.addChild(e)
    })), t.buildPartsInfo(), e.parent  &&  e.parent.addChild(t), t.assignTo(e.host)
},
removeCornerWindow(e) {

    const t = u.getCornerWindowSpec(e);
    return e.assignTo(null), t.parent.removeChild(e.ID), e.setFlagOn(HSCore.Model.EntityFlagEnum.removed, !1), t
},
getCornerFlatWindowSpec: e => ({

    cornerFlatWindow: e,
    models: Object.values(e.children),
    parent: e.getUniqueParent(),
    host: e.getHost()
}),
addCornerFlatWindow(e) {

    const t = e.cornerFlatWindow;
    t.setFlagOff(HSCore.Model.EntityFlagEnum.removed), e.models.forEach((function (e) {

        t.addChild(e)
    })), t.buildPartsInfo(), e.parent  &&  e.parent.addChild(t), t.assignTo(e.host)
},
removeCornerFlatWindow(e) {

    const t = u.getCornerWindowSpec(e);
    return e.assignTo(null), t.parent.removeChild(e.ID), e.setFlagOn(HSCore.Model.EntityFlagEnum.removed, !1), t
},
getParametricOpeningSpec: e => ({

    parametricOpening: e,
    models: Object.values(e.children),
    parent: e.getUniqueParent(),
    host: e.getHost()
}),
addParametricOpening(e) {

    const t = e.parametricOpening;
    t.setFlagOff(HSCore.Model.EntityFlagEnum.removed), e.models.forEach((function (e) {

        t.addChild(e)
    })), t.buildPartsInfo(), e.parent  &&  e.parent.addChild(t), t.assignTo(e.host)
},
removeParametricOpening(e) {

    const t = u.getParametricOpeningSpec(e);
    return e.assignTo(null), t.parent.removeChild(e.ID), e.setFlagOn(HSCore.Model.EntityFlagEnum.removed, !1), t
},
getPOrdinaryWindowSpec: e => ({

    pOrdinaryWindow: e,
    models: Object.values(e.children),
    parent: e.getUniqueParent(),
    host: e.getHost()
}),
addPOrdinaryWindow(e) {

    const t = e.pOrdinaryWindow;
    t.setFlagOff(HSCore.Model.EntityFlagEnum.removed), e.models.forEach((function (e) {

        t.addChild(e)
    })), t.buildPartsInfo(), e.parent  &&  e.parent.addChild(t), t.assignTo(e.host)
},
removePOrdinaryWindow(e) {

    const t = u.getCornerWindowSpec(e);
    return e.assignTo(null), t.parent.removeChild(e.ID), e.setFlagOn(HSCore.Model.EntityFlagEnum.removed, !1), t
},
getBayWindowSpec: e => ({

    bayWindow: e,
    models: Object.values(e.children),
    parent: e.getUniqueParent(),
    host: e.getHost()
}),
addBayWindow(e) {

    const t = e.bayWindow;
    t.setFlagOff(HSCore.Model.EntityFlagEnum.removed), e.models.forEach((function (e) {

        t.addChild(e)
    })), t.buildPartsInfo(), e.parent  &&  e.parent.addChild(t), t.assignTo(e.host)
},
removeBayWindow(e) {

    const t = u.getBayWindowSpec(e);
    return e.assignTo(null), t.parent.removeChild(e.ID), e.setFlagOn(HSCore.Model.EntityFlagEnum.removed, !1), t
},
addPAssembly(e) {

    const t = e.pAssembly,
    o = e.childrenMap,
    i = e => {

        o[e.ID]  &&  o[e.ID].length > 0  &&  o[e.ID].forEach((t => {

            i(t), e.addChild(t)
        }))
};
if (e.models.forEach((function (e) {

    t.addChild(e), i(e)
})), t.setFlagOff(HSCore.Model.EntityFlagEnum.removed, !1, !0), e.parent  &&  e.parent instanceof HSCore.Model.Entity) {

e.parent.addChild(t), t.assignTo(e.host);
const {

    attachedContents: o
} = e;
o.forEach((t => {

    i(t), e.parent.addChild(t)
}))
}
},
removePAssembly(e) {

    const t = u.getPAssemblySpec(e);
    if (e.setFlagOn(HSCore.Model.EntityFlagEnum.removed), e.assignTo(null), !t  ||  !t.parent) return;
    t.parent.removeChild(e.ID);
    const {

        attachedContents: o
    } = t;
return o.forEach((e => {

    const t = Object.values(e.parents)[0];
    t  &&  t.removeChild(e.ID)
})), t
},
getPAssemblySpec(e) {

    const t = {
    };
let o = [];
const i = (e, t = {
}) => {

t[e.ID] = [], e.forEachChild((o => {

    t[e.ID].push(o), Object.values(o.children).length > 0  &&  i(o, t)
})), e.contents  &&  (o = o.concat(Object.values(e.contents)))
};
return i(e, t), e.contents  &&  (o = o.concat(Object.values(e.contents))), o = Array.from(new Set(o)), o.forEach((e => {

    i(e, t)
})), {

pAssembly: e,
models: Object.values(e.children),
childrenMap: t,
attachedContents: o,
parent: e.getUniqueParent(),
host: e.getHost()
}
},
addWaterjetTile(e) {

    const t = e.waterjetTile;
    e.waterjetBlocks.forEach((e => {

        t.addChild(e)
    })), t.setFlagOff(HSCore.Model.EntityFlagEnum.removed, !1), e.parent.addChild(t), t.assignTo(e.host)
},
removeWaterjetTile(e) {

    const t = u.getWaterjetTileSpec(e);
    if (e.setFlagOn(HSCore.Model.EntityFlagEnum.removed), e.assignTo(null), t  &&  t.parent) return t.parent  &&  (t.parent.removeChild(e), t.parent.onEntityDirty()), t
},
getWaterjetTileSpec: e => ({

    waterjetTile: e,
    waterjetBlocks: Object.values(e.children),
    parent: e.getUniqueParent(),
    host: e.getHost()
}),
autoFitToWall(e, t, o) {

    const i = t;
    let n, r = o  ||  HSCore.Util.Math.getPerpendicularIntersect(i, e.to, e.from);
    const a = HSCore.Util.Math.getAngleHorizontaleCCW({

        x: 0,
        y: -1
    }, {

    x: 0,
    y: 0
});
let s = -e.transRotation;
if (HSCore.Util.Content.isWallNiche(i)) {

    const t = GeLib.VectorUtils.toTHREEVector3(e.from),
    o = (new THREE.Vector3).subVectors({

        x: i.x,
        y: i.y,
        z: 0
    }, t),
n = GeLib.VectorUtils.toTHREEVector3(e.transDirection),
r = (new THREE.Vector3).crossVectors(n, o);
i.swing = r.z > 0 ? 0 : 1, HSCore.Util.Face.autoFitContentToFace(e, i)
} else if (HSCore.Util.Content.isWallOpening(i)) {

if (HSCore.Util.Wall.isArcWall(e)) {

    const t = e.center;
    r = (new THREE.Vector2).subVectors(i, t).normalize().multiplyScalar(e.radius).add(t);
    const o = (new THREE.Vector2).subVectors(r, t).rotateAround(new THREE.Vector2, Math.PI / 2);
    s = HSCore.Util.Math.getAngleHorizontaleCCW(new THREE.Vector2, o)
}
i.x = r.x, i.y = r.y, n = a - s - 90, i.thickness = e.width
} else if (i instanceof HSCore.Model.Beam) i.x = r.x, i.y = r.y, n = -s - 90;
else {

    if (HSCore.Util.Wall.isArcWall(e)) {

        const t = e.center;
        r = (new THREE.Vector2).subVectors(i, t).normalize().multiplyScalar(e.radius).add(t)
    }
n = a - HSCore.Util.Math.getAngleHorizontaleCCW(i, r), i.contentType  &&  i.contentType.isTypeOf(HSCatalog.ContentTypeEnum.CabinetLightBoard)  &&  t.XLength > t.YLength  &&  (n  -=  90)
}
return (i instanceof HSCore.Model.CornerWindow  ||  HSCore.Util.Content.isWallNiche(i)  ||  HSCore.Util.Content.isWallOpening(i))  &&  (this.resizeContent(i, e), i.instanceOf(HSConstants.ModelClass.NgPOrdinaryWindow)  &&  (i.thickness = e.width)), void 0  ! ==   n  &&  (i.rotation = n, !0)
},
resizeContent(e, t, o = void 0) {

    if (HSCore.Util.Wall.isArcWall(t)) return;
    const i = t.rawPath,
    n = {

        innerPath: [i[0].getStartPt(), i[0].getEndPt()],
        outerPath: [i[2].getStartPt(), i[2].getEndPt()]
    },
r = HSCore.Util.Object.getValueByPaths(["fitOpeningTop"], o, !1),
a = n.innerPath,
s = n.outerPath,
l = t.from,
d = t.to,
h = HSCore.Util.Math.Vec2.distance(l, d),
u = HSCore.Util.Math.getLerpNumber,
g = Math.min(u(l, d, a[0]), u(l, d, a[1])),
p = Math.max(u(l, d, a[0]), u(l, d, a[1])),
f = Math.min(u(l, d, s[0]), u(l, d, s[1])),
m = Math.max(u(l, d, s[0]), u(l, d, s[1])),
y = (Math.min(p, m) > 1 ? 1 : Math.min(p, m)) - (Math.max(g, f) < 0 ? 0 : Math.max(g, f));
if (y < 0) return;
const _ = y * h;
if (HSCore.Util.Content.isWallOpening(e)) {

    const o = e.getPocket();
    let i = 0,
    n = 0;
    o  &&  o instanceof HSCore.Model.Pocket  &&  (i = o.XSize, n = o.YSize), _ < e.XLength * e.XScale + i  &&  (e instanceof c.Opening  &&  e.supportPM() ? (e.XLength = _ - i, e.updateByPM()) : e.XScale = (_ - i) / e.XLength), r  &&  t.height3d < e.ZLength * e.ZScale + e.z + n  &&  (e instanceof c.Opening  &&  e.supportPM() ? (e.ZScale = t.height3d - e.z - n, e.updateByPM()) : e.ZScale = (t.height3d - e.z - n) / e.ZLength)
} else e.instanceOf(HSConstants.ModelClass.NgCornerWindow)  &&  (_ < e.parameters.sideB  &&  (e.parameters.sideB = _), e.buildPartsInfo(), e._dirtyGeometry())
},
getGroupContentType(e) {

    let t = !1,
    o = !1,
    i = !1,
    n = !1,
    r = new HSCatalog.ContentType(HSCatalog.ContentTypeEnum.GeneralAttachToCeiling),
    a = new HSCatalog.ContentType(HSCatalog.ContentTypeEnum.GeneralAttachToWall),
    s = new HSCatalog.ContentType(HSCatalog.ContentTypeEnum.GeneralOnTheFloor),
    l = new HSCatalog.ContentType(HSCatalog.ContentTypeEnum.GeneralOnTopOfOthers);
    e  &&  e.length  &&  e.length > 0  &&  e.forEach((function (e) {

        const c = e.contentType;
        c  &&  (c.isTypeOf(HSCatalog.ContentTypeEnum.ext_CeilingAttached) ? (t = !0, r = c) : c.isTypeOf(HSCatalog.ContentTypeEnum.ext_WallAttached) ? (o = !0, a = c) : c.isTypeOf(HSCatalog.ContentTypeEnum.ext_OnTopOfOthers) ? (n = !0, l = c) : (i = !0, s = c))
    }));
let c = s;
return i ? c = s : o ? c = a : t ? c = r : n  &&  (c = l), c
},
getWainscotsOnWall(e) {

    if (!e.contents) return [];
    const t = [],
    o = HSCore.Util.Content.getCoWall.bind(HSCore.Util.Content);
    for (const i in e.contents)
    if (Object.prototype.hasOwnProperty.call(e.contents, i)) {

        const n = e.contents[i];
        if (!n  ||  !n.contentType  ||  !n.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_Wainscot)) continue;
        const r = o(n);
        r  &&  r.wall   == =  e  &&  !r.isOuterRoom  &&  t.push(n)
    }
return t
},
getContentsInRoom(e) {

    if (!e) return;

    function t(t) {

        if (!t) return !1;
        if (t.isContentInRoom) return t.isContentInRoom(e);
        {

            const o = HSCore.Util.Room.getRoomContentIn(t);
            return o  &&  o.ID   == =  e.ID
        }
}
const o = HSCore.Util.Layer.getEntityLayer(e);
if (!o) return [];
const i = [];
return o.forEachContent((e => {

    e instanceof HSCore.Model.Content  &&  !e.instanceOf(HSConstants.ModelClass.NgOpening)  &&  !e.group  &&  !e.instanceOf(HSConstants.ModelClass.NgCornerWindow)  &&  t(e)  &&  i.push(e)
})), o.forEachGroup((e => {

t(e)  &&  !e.group  &&  i.push(e)
})), i
},
isGenerateModel(e) {

    const t = [HSCatalog.ContentTypeEnum.BaseMolding, HSCatalog.ContentTypeEnum.CrownMolding, HSCatalog.ContentTypeEnum.Countertop, HSCatalog.ContentTypeEnum.LightMolding];
    return e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.Unknown) ? e.Class   == =  HSConstants.ModelClass.DMolding : e.contentType.isTypeOf(t)
},
isCustomizationEntity: e => [HSConstants.ModelClass.DAssembly, HSConstants.ModelClass.DExtruding, HSConstants.ModelClass.DContent, HSConstants.ModelClass.DHole, HSConstants.ModelClass.DMolding, HSConstants.ModelClass.DOpening, HSConstants.ModelClass.DSweep, HSConstants.ModelClass.DWindow].includes(e.Class)
});
t.ContentUtil = u
}
