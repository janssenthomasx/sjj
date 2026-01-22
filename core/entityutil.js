/**
 * Module: EntityUtil
 * Original ID: 15150
 * Exports: EntityUtil
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.EntityUtil = void 0;
const i = o(24567),
n = o(18439),
r = o(48855),
a = o(41861);
class s {

    static cloneEntityFromJSON(e) {

        const t = e.meta  ||  {
        },
    o = {
    },
a = new Map,
l = {
},
c = new Map,
d = new Map,
h = new Map,
u = new Map,
g = new Map,
p = new Map,
f = {

    version: t.version,
    entryId: e.entryId,
    data: o,
    materialsData: a,
    statesData: l,
    constraintsData: c,
    entities: {
    },
materials: new Map,
states: {
},
constraints: {
},
productsMap: d,
idGenerator: s.createIDGeneratorForClone(h, HSCore.Util.IDGeneratorType.Entity),
materialIdGenerator: s.createIDGeneratorForClone(g, HSCore.Util.IDGeneratorType.Material),
stateIdGenerator: s.createIDGeneratorForClone(u, HSCore.Util.IDGeneratorType.State),
constraintIdGenerator: s.createIDGeneratorForClone(p, HSCore.Util.IDGeneratorType.Constraint)
};
return e.data  &&  e.data.forEach((e => {

    o[e.id] = e
})),
e.materials  &&  e.materials.forEach((e => {

    a.set(e.id, e)
})),
e.products  &&  e.products.forEach((e => {

    const t = HSCatalog.Manager.instance().getProductBySeekIdSync(e.seekId, {

        data: e
    }),
o = null  ==  t ? void 0 : t.id;
o  &&  d.set(o, t)
})),
e.states  &&  (e.states.forEach((e => {

    l[e.id] = e
})), e.states.forEach((e => {

n.State.loadFromDump(e, f)
}))),
e.constraints  &&  (e.constraints.forEach((e => {

    c.set(e.id, e)
})), e.constraints.forEach((e => {

r.Constraint.loadFromDump(e, f)
}))),
i.Entity.loadFromDumpById(f.entryId, f)
}
static isValidSeekId(e = "") {

    if ("string"  !=  typeof e) return !1;
    const t = e.split("/");
    let o = e;
    return t.length  >=  3  &&  (o = t[2]),
    "string"  ==  typeof o  &&  36   == =  o.length  &&  o.indexOf("-") > 0
}
static getMetaToDump(e, t = {

    shallowSaveMeta: !1
}) {

return !!e  &&  (t.shallowSaveMeta  &&  s.isValidSeekId(e) ? {

    id: e,
    seekId: e
} : HSCatalog.MetaManager.instance().getBuildingProductMeta(e))
}
static deepSaveMeta(e) {

    return !!(e.metadata  &&  !s.isValidSeekId(e.metadata.id)  ||  e instanceof HSCore.Model.PAssembly  ||  e instanceof HSCore.Model.WaterJetTile  ||  e instanceof HSCore.Model.CustomizedModel  ||  e instanceof HSCore.Model.NCustomizedFeatureModel)
}
static saveMetadata(e, t, o = void 0, i = !1, n = void 0) {

    if (!e  ||  o  &&  !o(e)) return;
    if (!(t instanceof Map)) return void a.Logger.console.assert(!1, "invalid productsMap!");
    const r = o => {

        if (!o  ||  t.has(o.id)) return;
        let r = o;
        if (n  &&  !n(e)  &&  (r = {

            id: o.id,
            seekId: o.seekId
        }), i) {

        const i = o instanceof HSCatalog.Meta ? e.getMetadataFilterKeys  &&  e.getMetadataFilterKeys(o) : void 0;
        t.set(r.id, {

            metadata: r,
            filter: i
        })
} else t.set(r.id, r)
};
if (e.getRelatedMetaDatas) {

    const t = e.getRelatedMetaDatas();
    t  &&  t.forEach((e => {

        r(e)
    }))
}
r(e.metadata)
}
static createIDGeneratorForClone(e, t) {

    return {

        generate(o = "") {

            let i = o  &&  e.get(o)  ||  "";
            return i  ||  (i = HSCore.Util.IDGenerator.generate(void 0, t), o = o  ||  i, e.set(o, i), i)
        },
    getNewId: t => e.get(t)  ||  ""
}
}
static getAllEntities(e) {

    e  ||  (e = HSCore.Doc.getDocManager().activeDocument);
    const t = new Map;
    return e.scene.traverse((e => {

        t.set(e.id, e)
    })),
e.forEachWall((e => {

    t.set(e.id, e)
})),
e.forEachMolding((e => {

    t.set(e.id, e)
})),
e.forEachMaterial((e => {

    t.set(e.id, e)
})),
e.forEachGroup((e => {

    for (const o of Object.keys(e.members)) t.set(e.members[o].id, e.members[o])
})),
e.forEachOpening((e => {

    t.set(e.id, e)
})),
t
}
static getRootEntity(e) {

    let t = e,
    o = t.getUniqueParent();
    for (; o  &&  !(o instanceof HSCore.Model.Layer);) t = o,
    o = o.getUniqueParent();
    return t
}
static getParentPAssembly(e) {

    if (!e) return;
    const t = e.getFirstParent();
    return t instanceof HSCore.Model.PAssembly ? t : t instanceof HSCore.Model.PContent  &&  Object.values(t.parents)[0] instanceof HSCore.Model.PAssembly ? Object.values(t.parents)[0] : void 0
}
static isChildOf(e, t) {

    let o = e.getUniqueParent();
    for (; o;) {

        if (o.contentType  &&  o.contentType.isTypeOf(t)) return !0;
        o = o.getUniqueParent()
    }
return !1
}
static getParentByContentType(e, t) {

    let o = e.getUniqueParent();
    for (; o;) {

        if (o.contentType  &&  o.contentType.isTypeOf(t)) return o;
        o = o.getUniqueParent()
    }
return null
}
static traverseApplyFuncForEntity(e, t) {

    t(e),
    e.forEachChild  &&  e.forEachChild((e => {

        s.traverseApplyFuncForEntity(e, t)
    })),
e.forEachContent  &&  e.forEachContent((e => {

    s.traverseApplyFuncForEntity(e, t)
})),
e.forEachMember  &&  e.forEachMember((e => {

    s.traverseApplyFuncForEntity(e, t)
}))
}
static traverseApplyFuncForEntities(e, t) {

    e.forEach((e => {

        s.traverseApplyFuncForEntity(e, t)
    }))
}
static traverseGetEntitiesByContentType(e, t, o, i) {

    return o = o  ||  [],
    s.traverseApplyFuncForEntity(e, (e => {

        e.contentType  &&  e.contentType.isTypeOf(t)  &&  (i  &&  !i(e)  ||  o.push(e))
    })),
o
}
static traverseGetEntitiesByContentTypeFromEntities(e, t, o, i) {

    return o = o  ||  [],
    e.forEach((e => {

        s.traverseGetEntitiesByContentType(e, t, o, i)
    })),
o
}
static traverseGetPContentByContentType(e, t, o, i) {

    return o = o  ||  [],
    s.traverseApplyFuncForEntity(e, (e => {

        e instanceof HSCore.Model.PContent  &&  e.getContent()  &&  e.getContent().contentType  &&  e.getContent().contentType.isTypeOf(t)  &&  (i  &&  !i(e)  ||  o.push(e))
    })),
o
}
static traverseGetPContentByContentTypeFromEntities(e, t, o, i) {

    return o = o  ||  [],
    e.forEach((e => {

        s.traverseGetPContentByContentType(e, t, o, i)
    })),
o
}
static hasLightStrip(e) {

    let t = !1;
    return s.traverseApplyFuncForEntity(e, (e => {

        !t  &&  e.contentType  &&  e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.LightMolding)  &&  "lightstrip"   == =  e.localId  &&  (t = !0)
    })),
t
}
static getLightStrips(e) {

    const t = [];
    return s.traverseApplyFuncForEntity(e, (e => {

        e.contentType  &&  e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.LightMolding)  &&  "lightstrip"   == =  e.localId  &&  t.push(e)
    })),
t
}
static getChildLights(e) {

    const t = [];
    return s.traverseApplyFuncForEntity(e, (e => {

        e.contentType  &&  e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.RibbonLampOnBoard)  &&  t.push(e)
    })),
t
}
static isStructureBody(e) {

    return e instanceof HSCore.Model.Wall  ||  e instanceof HSCore.Model.NCustomizedStructure  ||  e instanceof HSCore.Model.NCustomizedBeam  ||  e instanceof HSCore.Model.ParametricOpening  ||  e instanceof HSCore.Model.Opening
}
}
t.EntityUtil = s
}
