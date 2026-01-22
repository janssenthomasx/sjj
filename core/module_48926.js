/**
 * Module: module_48926
 * Original ID: 48926
 */

(e, t, o) => {

    "use strict";
    o.r(t),
    o.d(t, {

        PSlidingDoor: () => s,
        PSlidingDoor_IO: () => a
    }),
o(60537),
o(61227),
o(4968);
var i = o(69470),
n = o(24567),
r = o(97842);
class a extends i.PAssembly_IO {

    dump(e, t) {

        let o = !(arguments.length > 2  &&  void 0  ! ==   arguments[2])  ||  arguments[2],
        i = arguments.length > 3  &&  void 0  ! ==   arguments[3] ? arguments[3] : {
        };
    const n = super.dump(e, void 0, o, i),
    a = n[0];
    return (0, r.traverseObject)(e.idsMap, ((t, o, i, n) => {

        a[i] = e[i]
    }), !0),
t  &&  t(n, e),
n
}
load(e, t, o) {

    e.hasLoadComplete = !1,
    super.load(e, t, o),
    (0, r.traverseObject)(e.idsMap, ((i, n, r, a) => {

        e[r] = t[r], e[i] = o.productsMap.get(e[r])
    }), !0),
e.hasLoadComplete = !0
}
}
class s extends i.PAssembly {

    constructor() {

        super(arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : "", arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : void 0),
        this.idsMap = {

            upTrackSeekId: "upTrackMetaData",
            downTrackSeekId: "downTrackMetaData",
            mullionSeekId: "mullionMetaData",
            upTransomSeekId: "upTransomMetaData",
            middleTransomSeekId: "middleTransomMetaData",
            downTransomSeekId: "downTransomMetaData",
            slidingDoorLeafSeekId: "slidingDoorLeafMetaData",
            doorLeafBorderMaterial: "doorLeafBorderMaterialMetaData"
        };
    const e = {
    };
(0, r.traverseObject)(this.idsMap, ((t, o, i, n) => {

    this[i] = "", e[t] = {

        readonly: !1,
        changed: this.onLoftMetaChanged
    }
}), !0),
(0, r.defineFields)(this, e),
this.hasLoadComplete = !0
}
static create(e, t) {

    const o = new s;
    return e  &&  t  &&  o.initByMeta(e, t),
    o
}
initByMeta(e, t) {

    super.initByMeta(e, t),
    t  &&  ((0, r.traverseObject)(this.idsMap, ((o, i, n, r) => {

        this[n] = t[n], this[o] = e.productDataById[this[n]]
    }), !0), this.updateLoftStates())
}
getIO() {

    return a.instance()
}
setMaterial(e) {

}
onLoftMetaChanged(e, t, o, i) {

    if (this.hasLoadComplete) {

        (0, r.traverseObject)(this.idsMap, ((e, i, n, r) => {

            e   == =  o  &&  (this[n] = t.id)
        }), !0);
    const e = {
    };
e[o] = t,
this.setLoftMetas(e)
}
}
updateLoftStates() {

    const e = {
    };
(0, r.traverseObject)(this.idsMap, ((t, o, i, n) => {

    e[t] = this[t]
}), !0),
this.updateLoftStatesFromMetas(e, !0)
}
setLoftMetas(e) {

    this.setSelfLoftMetas(e),
    this.setChildrenLoftMetas(e)
}
setSelfLoftMetas(e) {

    const {

        upTrackMetaData: t,
        downTrackMetaData: o
    } = e,
i = (e, t) => {

    e.forEach((e => {

        e.update(t)
    }))
};
t  &&  i(this.getLoftsByContentType(HSCatalog.ContentTypeEnum.ParamUpTrack), t),
o  &&  i(this.getLoftsByContentType(HSCatalog.ContentTypeEnum.ParamDownTrack), o),
this.updateSelfLoftStatesFromMetas(e, !0)
}
setChildrenLoftMetas(e) {

    this.getSlidingDoorLeafs().forEach((t => {

        t.setLoftMetas(e)
    }))
}
updateLoftStatesFromMetas(e) {

    let t = !(arguments.length > 1  &&  void 0  ! ==   arguments[1])  ||  arguments[1];
    this.updateSelfLoftStatesFromMetas(e, t),
    this.updateChildrenLoftStatesFromMetas(e, t)
}
updateSelfLoftStatesFromMetas(e) {

    let t = !(arguments.length > 1  &&  void 0  ! ==   arguments[1])  ||  arguments[1];
    const {

        upTrackMetaData: o,
        downTrackMetaData: i,
        mullionMetaData: n
    } = e,
r = !!(o  ||  i  ||  n);
o  &&  this.updateUpTrackStatesFromMeta(o, !1),
i  &&  this.updateDownTracksStatesFromMeta(i, !1),
n  &&  (this.states.ID_doorleaf_doublication.__value = n.profileSizeX),
t  &&  r  &&  this.compute()
}
updateChildrenLoftStatesFromMetas(e) {

    let t = !(arguments.length > 1  &&  void 0  ! ==   arguments[1])  ||  arguments[1];
    this.getSlidingDoorLeafs().forEach((o => {

        o.updateLoftStatesFromMetas(e, t)
    }))
}
updateUpTrackStatesFromMeta(e) {

    let t = !(arguments.length > 1  &&  void 0  ! ==   arguments[1])  ||  arguments[1];
    if (e) {

        if (this.states.ID_UPTRACK_D.__value = e.profileSizeX, this.states.ID_UPTRACK_H.__value = e.profileSizeY, e.slotsMap) {

            const t = e.slotsMap;
            this.states.ID_UPTRACK_SLOT1_X.__value = t.slot1.x,
            this.states.ID_UPTRACK_SLOT1_Y.__value = t.slot1.y,
            this.states.ID_UPTRACK_SLOT1_W.__value = t.slot1.width,
            this.states.ID_UPTRACK_SLOT1_H.__value = t.slot1.height,
            this.states.ID_UPTRACK_SLOT2_X.__value = t.slot2.x,
            this.states.ID_UPTRACK_SLOT2_Y.__value = t.slot2.y,
            this.states.ID_UPTRACK_SLOT2_W.__value = t.slot2.width,
            this.states.ID_UPTRACK_SLOT2_H.__value = t.slot2.height
        }
    t  &&  this.compute()
}
}
updateDownTracksStatesFromMeta(e) {

    let t = !(arguments.length > 1  &&  void 0  ! ==   arguments[1])  ||  arguments[1];
    e  &&  (this.states.ID_DOWNTRACK_D.__value = e.profileSizeX, this.states.ID_DOWNTRACK_H.__value = e.profileSizeY, t  &&  this.compute())
}
getSlidingDoorLeafs() {

    const e = [],
    t = HSCatalog.ContentTypeEnum.ParamSlidingDoorLeaf;
    return this.forEachChild((o => {

        o.contentType  &&  o.contentType.isTypeOf(t)  &&  e.push(o)
    })),
e
}
getSegmentLofts() {

    const e = [];
    return HSCore.Util.Entity.traverseApplyFuncForEntity(this, (t => {

        t.contentType  &&  t.contentType.isTypeOf(PSegmentLoft.getPSegmentLoftContentTypes())  &&  e.push(t)
    })),
e
}
getLoftsByContentType(e) {

    const t = [];
    return HSCore.Util.Entity.traverseApplyFuncForEntity(this, (o => {

        o.contentType  &&  o.contentType.isTypeOf(e)  &&  t.push(o)
    })),
t
}
getRelatedMetaDatas() {

    const e = super.getRelatedMetaDatas();
    return (0, r.traverseObject)(this.idsMap, ((t, o, i, n) => {

        (this[t] instanceof HSCatalog.Meta  ||  this[t]  &&  this[t].contentType)  &&  e.push(this[t])
    }), !0),
e
}
getMetadataFilterKeys() {

    return null
}
}
n.Entity.registerClass(HSConstants.ModelClass.NgPSlidingDoor, s)
}
