/**
 * Module: MetaUtil
 * Original ID: 78224
 * Exports: MetaUtil
 */

function (e, t, o) {

    "use strict";
    var i = this  &&  this.__awaiter  ||  function (e, t, o, i) {

        return new (o  ||  (o = Promise))((function (n, r) {

            function a(e) {

                try {

                    l(i.next(e))
                } catch (e) {

                r(e)
            }
    }

function s(e) {

    try {

        l(i.throw(e))
    } catch (e) {

    r(e)
}
}

function l(e) {

    var t;
    e.done ? n(e.value) : (t = e.value, t instanceof o ? t : new o((function (e) {

        e(t)
    }))).then(a, s)
}
l((i = i.apply(e, t  ||  [])).next())
}))
};
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.MetaUtil = void 0;
const n = o(67171),
r = o(67171),
a = o(20198),
s = log.logger("MetaUtil"),
l = {

    getRefreshMaterialSeekIds: e => {

        const t = new Set,
        o = e  &&  e.meta;
        if (o  &&  HSCore.Util.Version.isEarlierThan(o.version, "0.29")) {

            const o = HSConstants.ClassLNameToSName.get(HSConstants.ModelClass.NgMaterial);
            for (const i of e.data) {

                const e = i.l  ||  i.Class,
                n = i.seekId;
                switch (e) {

                    case o:
                    case HSConstants.ModelClass.NgMaterial:
                    HSCore.Util.Entity.isValidSeekId(n)  &&  t.add(n)
                }
        }
}
return Array.from(t)
},
getFreshIds: e => {

    if (!e  ||  !e.products) return [];
    let t = [];
    e.products.forEach((e => {

        if ((e => {

            const t = [r.ProductTypeEnum.PAssemblyPackage];
            return !(e  &&  t.includes(e.productType)  ||  !HSCore.Util.Entity.isValidSeekId(e.id  ||  e.seekId))
        })(e)) {

        const o = e.id  ||  e.seekId;
        o  &&  t.push(o)
    }
})),
HSCore.Util.Version.isEarlierThan(e.meta.version, "0.28")  &&  HSCore.Util.Meta.collectPaveIds(e, t);
const o = l.getRefreshMaterialSeekIds(e);
return t = t.concat(o),
t = t.filter(HSCore.Util.Entity.isValidSeekId),
t
},
getProductsMap: e => i(void 0, void 0, void 0, (function* () {

    const t = new Map,
    o = r.Manager.instance(),
    i = yield o.getProductsBySeekIds(e, !0, !0);
    return Object.entries(i).forEach((e => {

        const o = e[0],
        i = e[1];
        t.set(o, i)
    })), t
})),
getDesignProductsMap: (e, t) => i(void 0, void 0, void 0, (function* () {

    const o = new Map;
    if (!e) return o;
    const i = HSCore.Util.DocCrypto.toDecodeContent(e, t),
    n = (e, t) => {

        if (!e  ||  "string"  !=  typeof e) return t  ||  "";
        let o = e;
        const i = e.split("/");
        return i.length  >=  3  &&  (o = i[2]), o  ||  ""
    };
if (!i  ||  !i.products) return o;
const a = e => {

    const t = Object.keys(e);
    return t.sort(), JSON.stringify(["id", "seekId"])   == =  JSON.stringify(t)
};
for (const e of i.products) {

    const t = n(e.id, e.seekId);
    if (t  &&  !o.get(t)  &&  !a(e))
    if (e.productType   == =  r.ProductTypeEnum.DAssembly) {

        const n = {

            data: e,
            version: i.meta.version
        },
    a = r.Manager.instance().getProductBySeekIdSync(t, n, r.OriginalMetaCreatorType.TPZZ, r.MetaCreatorType.TPZZ);
    o.set(t, a)
} else {

const i = r.Manager.instance().getProductBySeekIdSync(t, {

    data: e
});
o.set(t, i)
}
}
const l = HSCore.Util.Meta.getFreshIds(i),
c = yield HSCore.Util.Meta.getProductsMap(l);
for (const [e, t] of c.entries()) {

    const i = o.get(e);
    i ? Object.assign(i, t) : o.set(e, t)
}
for (const e of i.products) {

    const t = n(e.id, e.seekId);
    t  &&  !o.get(t)  &&  s.warning(`Failed to get meta of ${
        t
    }`)
}
return o
})),
collectPaveIds: (e, t) => {

    e  &&  e.data  &&  e.data.forEach((o => {

        var i, n, r;
        if (o.Class   == =  HSConstants.ModelClass.Polygon  ||  o.Class   == =  HSConstants.ModelClass.Region  ||  o.Class   == =  HSConstants.ModelClass.MixBlock) {

            if (o.material) {

                const e = o.material.seekId  ||  o.material.id;
                e  &&  e  ! ==   HSCore.Material.MaterialIdEnum.generated  &&  !t.includes(e)  &&  t.push(e)
            }
    } else if (o.Class   == =  HSConstants.ModelClass.NgMaterial) {

    const e = null   == =  (i = o.paintData)  ||  void 0   == =  i ? void 0 : i.mixpaint;
    !o.mixpaint  &&  e  &&  e.data  &&  "normal"  ! ==   e.data.type  &&  HSCore.Util.Meta.collectPaintDataIds(e.data, t)
} else if ("WatJTile"   == =  o.l  ||  o.Class   == =  HSConstants.ModelClass.WaterJetTile) {

const e = o.templateInfo.materials;
e  &&  Object.values(e).forEach((e => {

    e.id  &&  t.push(e.id)
}))
} else if (o.Class   == =  HSConstants.ModelClass.Boundary  &&  HSCore.Util.Version.isEarlierThan(e.meta.version, "0.14")) {

const e = null   == =  (n = o.boundaryMaterial)  ||  void 0   == =  n ? void 0 : n.seekId;
e  &&  t.push(e);
const i = null   == =  (r = o.cornerMaterial)  ||  void 0   == =  r ? void 0 : r.seekId;
i  &&  t.push(i)
}
}))
},
collectPaintDataIds: (e, t) => {

    const o = function (e, t) {

        if (e) {

            const o = e.seekId  ||  e.id;
            o  &&  o  ! ==   HSCore.Material.MaterialIdEnum.generated  &&  !t.includes(o)  &&  t.push(o)
        }
};
o(e.backgroundMaterial, t);
const i = e.paints;
if (!i  ||  !Array.isArray(i)) return;
const n = function (e, t) {

    if (o(e.material, t), e.grid  &&  e.grid.gridPolygons)
    for (const i of e.grid.gridPolygons) o(i.material  ||  i.originalMaterial, t);
    if (e.pattern) {

        const o = typeof e.pattern,
        i = "object"   == =  o ? e.pattern.seekId : "string"   == =  o ? e.pattern : void 0;
        i  &&  !t.includes(i)  &&  t.push(i)
    }
};
for (let e = 0, o = i.length; e < o; ++e) {

    const o = i[e];
    if (n(o, t), o.waistline  &&  Array.isArray(o.waistline.waistlinePolygons)) {

        const e = o.waistline.waistlinePolygons;
        for (let o = 0, i = e.length; o < i; ++o) n(e[o], t)
    }
}
const r = e.boundaries;
r  &&  r.forEach((e => {

    var i, n;
    o(null   == =  (i = e.wallPolygons[0])  ||  void 0   == =  i ? void 0 : i.material, t), o(null   == =  (n = e.wallCorners[0])  ||  void 0   == =  n ? void 0 : n.material, t)
}))
},
createPaveMetaFromGeneratedMaterial(e) {

    const t = `${
        a.PaveMetaPrefix
    }${
    (0, a.createPaveMetaUUID)()
}`,
o = n.Util._getMetaDataFromMaterial(e);
return o.id = t,
o.seekId = t,
r.Manager.instance().getProductBySeekIdSync(t, {

    data: o
})
}
};
t.MetaUtil = l
}
