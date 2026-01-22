/**
 * Module: MixPaintCache
 * Original ID: 4718
 * Exports: MixPaintCache
 */

(e, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.MixPaintCache = void 0,
t.MixPaintCache = class {

    constructor() {

        this._mixPaintCache = new Map,
        this._lastClearTime = new Date
    }
getCacheData(e, t) {

    if (!e.faceGroupId  ||  !t) return null;
    this._clearCache();
    const o = this._mixPaintCache.get(e.id);
    if (!o) return null;
    const i = o.time;
    if (!i) return null;
    if ((new Date).getTime() - i.getTime() > 5e3) return this.removeCacheData(e),
    null;
    if (o.dataVersion  ! ==   e.dataVersion) return this.removeCacheData(e),
    null;
    const n = o.idMap;
    let r = !0;
    for (const e of n)
    if (!n.get(e)) {

        r = !1;
        break
    }
return r ? (this.removeCacheData(e), null) : (n.set(t, !0), o.data)
}
setCacheData(e, t, o) {

    if (!e.faceGroupId  ||  !o) return;
    this._clearCache();
    const i = e.faceGroupId.split(";
    ");
    if (!i  ||  !i.length) return;
    const n = new Map;
    i.forEach((e => {

        n.set(e, e   == =  o)
    }));
const r = {

    mixData: e,
    data: t,
    idMap: n,
    time: new Date,
    dataVersion: e.dataVersion
};
this._mixPaintCache.set(e.id, r)
}
_clearCache() {

    const e = new Date;
    if (!(e.getTime() - this._lastClearTime.getTime() < 3e5)) {

        for (const t of this._mixPaintCache.keys()) {

            const o = this._mixPaintCache.get(t);
            if (!o) return;
            e.getTime() - o.time.getTime() < 5e3  ||  this.removeCacheData(o.mixData)
        }
    this._lastClearTime = e
}
}
removeCacheData(e) {

    if (!e) return;
    const t = this._mixPaintCache.get(e.id);
    t  &&  t.mixData  &&  this._mixPaintCache.delete(e.id)
}
}
}
