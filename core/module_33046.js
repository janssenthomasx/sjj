/**
 * Module: module_33046
 * Original ID: 33046
 */

(e, t, o) => {

    "use strict";
    o.r(t),
    o.d(t, {

        PSlidingDoorLeaf: () => c,
        PSlidingDoorLeafInterlaceTypeEnum: () => l
    }),
o(60537),
o(53209),
o(61227),
o(4968);
var i = o(69470),
n = o(24567),
r = o(49394),
a = o(40747),
s = o(97842);
const l = {

    InnerOuter: 1,
    Symmetry: 2
};
Object.freeze(l);
class c extends i.PAssembly {

    constructor() {

        super(arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : "", arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : void 0),
        this.idsMap = {

            mullionMetaData: {

                get: this.getMullionMetaData,
                set: this.setMullionMetaData
            },
        upTransomMetaData: {

            get: this.getUpTransomMetaData,
            set: this.setUpTransomMetaData
        },
    middleTransomMetaData: {

        get: this.getMiddleTransomMetaData,
        set: this.setMiddleTransomMetaData
    },
downTransomMetaData: {

    get: this.getDownTransomMetaData,
    set: this.setDownTransomMetaData
},
doorLeafBorderMaterialMetaData: {

    get: this.getDoorLeafBorderMaterialMetaData,
    set: this.setDoorLeafBorderMaterialMetaData
}
};
const e = {
};
(0, s.traverseObject)(this.idsMap, ((t, o, i, n) => {

    e[i] = {

        readonly: !1,
        get: t.get,
        set: t.set
    }
}), !0),
(0, s.defineFields)(this, e)
}
static create(e, t) {

    const o = new c;
    return e  &&  t  &&  o.initByMeta(e, t),
    o
}
getMullionMetaData() {

    return this.getMostMetaByContentType(HSCatalog.ContentTypeEnum.ParamMullion)
}
setMullionMetaData(e) {

    const t = {

        mullionMetaData: e
    };
this.setLoftMetas(t)
}
getUpTransomMetaData() {

    return this.getMostMetaByContentType(HSCatalog.ContentTypeEnum.ParamUpTransom)
}
setUpTransomMetaData(e) {

    const t = {

        upTransomMetaData: e
    };
this.setLoftMetas(t)
}
getMiddleTransomMetaData() {

    return this.getMostMetaByContentType(HSCatalog.ContentTypeEnum.ParamMiddleTransom)
}
setMiddleTransomMetaData(e) {

    const t = {

        middleTransomMetaData: e
    };
this.setLoftMetas(t)
}
getDownTransomMetaData() {

    return this.getMostMetaByContentType(HSCatalog.ContentTypeEnum.ParamDownTransom)
}
setDownTransomMetaData(e) {

    const t = {

        downTransomMetaData: e
    };
this.setLoftMetas(t)
}
getDoorLeafBorderMaterialMetaData() {

    const e = this.getLoftsMostMaterial();
    return e ? HSCatalog.Util.createMetaFromMaterial(e) : null
}
setDoorLeafBorderMaterialMetaData(e) {

    const t = {

        material: a.Material.create(e)
    };
this.getSegmentLofts().forEach((e => {

    e.update(t)
}))
}
getMostMetaByContentType(e) {

    const t = this.getLoftsByContentType(e),
    o = {
    };
t.forEach((e => {

    e.metadata  &&  (o[e.metadata.seekId] = o[e.metadata.seekId]  ||  {

        count: 0,
        metadata: e.metadata
    }, o[e.metadata.seekId].count++)
}));
const i = Object.values(o);
return i.sort(((e, t) => e.count < t.count  ||  e.count > t.count ? 1 : 0)),
i.length > 0 ? i[0].metadata : null
}
getLoftsMostMaterial() {

    const e = this.getSegmentLofts(),
    t = {
    };
e.forEach((e => {

    e.material  &&  (t[e.material.seekId] = t[e.material.seekId]  ||  {

        count: 0,
        material: e.material
    }, t[e.material.seekId].count++)
}));
const o = Object.values(t);
return o.sort(((e, t) => e.count < t.count  ||  e.count > t.count ? 1 : 0)),
o.length > 0 ? o[0].material : null
}
setMaterial(e) {

}
setLoftMetas(e) {

    const {

        mullionMetaData: t,
        upTransomMetaData: o,
        middleTransomMetaData: i,
        downTransomMetaData: n,
        doorLeafBorderMaterialMetaData: r
    } = e,
a = (e, t) => {

    e.forEach((e => {

        const o = {

            profileMeta: t
        };
    e.update(o)
}))
};
t  &&  a(this.getLoftsByContentType(HSCatalog.ContentTypeEnum.ParamMullion), t),
o  &&  a(this.getLoftsByContentType(HSCatalog.ContentTypeEnum.ParamUpTransom), o),
i  &&  a(this.getLoftsByContentType(HSCatalog.ContentTypeEnum.ParamMiddleTransom), i),
n  &&  a(this.getLoftsByContentType(HSCatalog.ContentTypeEnum.ParamDownTransom), n),
r  &&  (this.doorLeafBorderMaterialMetaData = r),
this.updateLoftStatesFromMetas(e, !0)
}
updateLoftStatesFromMetas(e) {

    let t = !(arguments.length > 1  &&  void 0  ! ==   arguments[1])  ||  arguments[1];
    const {

        mullionMetaData: o,
        upTransomMetaData: i,
        middleTransomMetaData: n,
        downTransomMetaData: r
    } = e,
a = !!(o  ||  i  ||  n  ||  r);
o  &&  this.updateMullionStatesFromMeta(o, !1),
i  &&  this.updateUpTransomStatesFromMeta(i, !1),
n  &&  this.updateMiddleTransomStatesFromMeta(n, !1),
r  &&  this.updateDownTransomStatesFromMeta(r, !1),
t  &&  a  &&  this.compute()
}
updateMullionStatesFromMeta(e) {

    let t = !(arguments.length > 1  &&  void 0  ! ==   arguments[1])  ||  arguments[1];
    if (e) {

        if (this.states.ID_MULLION_W.__value = e.profileSizeX, this.states.ID_MULLION_D.__value = e.profileSizeY, e.slotsMap) {

            const t = e.slotsMap;
            this.states.ID_MULLION_SLOT1_X.__value = t.slot1.x,
            this.states.ID_MULLION_SLOT1_Y.__value = t.slot1.y,
            this.states.ID_MULLION_SLOT1_W.__value = t.slot1.width,
            this.states.ID_MULLION_SLOT1_H.__value = t.slot1.height,
            this.states.ID_MULLION_SLOT2_X.__value = t.slot2.x,
            this.states.ID_MULLION_SLOT2_Y.__value = t.slot2.y,
            this.states.ID_MULLION_SLOT2_W.__value = t.slot2.width,
            this.states.ID_MULLION_SLOT2_H.__value = t.slot2.height
        }
    t  &&  this.compute()
}
}
updateUpTransomStatesFromMeta(e) {

    let t = !(arguments.length > 1  &&  void 0  ! ==   arguments[1])  ||  arguments[1];
    if (e) {

        if (this.states.ID_UPTRANSOM_D.__value = e.profileSizeX, this.states.ID_UPTRANSOM_H.__value = e.profileSizeY, e.slotsMap) {

            const t = e.slotsMap;
            this.states.ID_UPTRANSOM_SLOT1_X.__value = t.slot1.x,
            this.states.ID_UPTRANSOM_SLOT1_Y.__value = t.slot1.y,
            this.states.ID_UPTRANSOM_SLOT1_W.__value = t.slot1.width,
            this.states.ID_UPTRANSOM_SLOT1_H.__value = t.slot1.height,
            this.states.ID_UPTRANSOM_SLOT2_X.__value = t.slot2.x,
            this.states.ID_UPTRANSOM_SLOT2_Y.__value = t.slot2.y,
            this.states.ID_UPTRANSOM_SLOT2_W.__value = t.slot2.width,
            this.states.ID_UPTRANSOM_SLOT2_H.__value = t.slot2.height
        }
    t  &&  this.compute()
}
}
updateDownTransomStatesFromMeta(e) {

    let t = !(arguments.length > 1  &&  void 0  ! ==   arguments[1])  ||  arguments[1];
    if (e) {

        if (this.states.ID_DOWNTRANSOM_D.__value = e.profileSizeX, this.states.ID_DOWNTRANSOM_H.__value = e.profileSizeY, e.slotsMap) {

            const t = e.slotsMap;
            this.states.ID_DOWNTRANSOM_SLOT1_X.__value = t.slot1.x,
            this.states.ID_DOWNTRANSOM_SLOT1_Y.__value = t.slot1.y,
            this.states.ID_DOWNTRANSOM_SLOT1_W.__value = t.slot1.width,
            this.states.ID_DOWNTRANSOM_SLOT1_H.__value = t.slot1.height,
            this.states.ID_DOWNTRANSOM_SLOT2_X.__value = t.slot2.x,
            this.states.ID_DOWNTRANSOM_SLOT2_Y.__value = t.slot2.y,
            this.states.ID_DOWNTRANSOM_SLOT2_W.__value = t.slot2.width,
            this.states.ID_DOWNTRANSOM_SLOT2_H.__value = t.slot2.height
        }
    t  &&  this.compute()
}
}
updateMiddleTransomStatesFromMeta(e) {

    let t = !(arguments.length > 1  &&  void 0  ! ==   arguments[1])  ||  arguments[1];
    if (e) {

        if (this.states.ID_MIDDLETRANSOM_D.__value = e.profileSizeX, this.states.ID_MIDDLETRANSOM_H.__value = e.profileSizeY, e.slotsMap) {

            const t = e.slotsMap;
            this.states.ID_MIDDLETRANSOM_SLOT1_X.__value = t.slot1.x,
            this.states.ID_MIDDLETRANSOM_SLOT1_Y.__value = t.slot1.y,
            this.states.ID_MIDDLETRANSOM_SLOT1_W.__value = t.slot1.width,
            this.states.ID_MIDDLETRANSOM_SLOT1_H.__value = t.slot1.height,
            this.states.ID_MIDDLETRANSOM_SLOT2_X.__value = t.slot2.x,
            this.states.ID_MIDDLETRANSOM_SLOT2_Y.__value = t.slot2.y,
            this.states.ID_MIDDLETRANSOM_SLOT2_W.__value = t.slot2.width,
            this.states.ID_MIDDLETRANSOM_SLOT2_H.__value = t.slot2.height
        }
    t  &&  this.compute()
}
}
getSegmentLofts() {

    const e = [];
    return HSCore.Util.Entity.traverseApplyFuncForEntity(this, (t => {

        t.contentType  &&  t.contentType.isTypeOf(r.PSegmentLoft.getPSegmentLoftContentTypes())  &&  e.push(t)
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
}
n.Entity.registerClass(HSConstants.ModelClass.NgPSlidingDoorLeaf, c)
}
