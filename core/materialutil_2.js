/**
 * Module: MaterialUtil
 * Original ID: 39562
 * Exports: MaterialUtil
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
t.MaterialUtil = void 0;
const n = o(24567),
r = o(15150),
a = o(78224);
t.MaterialUtil = class {

    static cloneFromJson(e) {

        return i(this, void 0, void 0, (function* () {

            const t = yield a.MetaUtil.getDesignProductsMap(e).catch((e => {

                log.error("MaterialUtil cloneFromJson throws exception 'getDesignProductsMap'", "HSCore.Load.Error")
            }));
        if (!t) return;
        const o = e.meta,
        i = {
        },
    s = new Map,
    l = new Map,
    c = new Map,
    d = {

        version: o.version,
        data: i,
        entities: {
        },
    materials: new Map,
    materialsData: c,
    productsMap: t,
    idGenerator: r.EntityUtil.createIDGeneratorForClone(s, HSCore.Util.IDGeneratorType.Entity),
    materialIdGenerator: r.EntityUtil.createIDGeneratorForClone(l, HSCore.Util.IDGeneratorType.Material)
};
return e.data  &&  e.data.forEach((e => {

    i[e.id] = e
})), e.materials  &&  e.materials.forEach((e => {

c.set(e.id, e)
})), n.Entity.loadFromDumpById(e.entryId, d)
}))
}
}
}
