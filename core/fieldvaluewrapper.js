/**
 * Module: FieldValueWrapper
 * Original ID: 74106
 * Exports: FieldValueWrapper
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.FieldValueWrapper = void 0;
const i = o(41861),
n = o(24567),
r = o(40193);
class a {

    constructor(e, t = r.FieldValueType.Generic) {

        this.type = r.FieldValueType.Generic,
        this.type = t,
        this.value = e
    }
static dumpValue(e, t, o) {

    let s;
    const l = typeof e;
    return e instanceof n.Entity  &&  i.Logger.console.assert(t   == =  r.FieldValueType.Entity, "unexpected value type!"),
    null  ==  e  ||  ["number",
        "string",
        "boolean"].includes(l) ? s = e : t   == =  r.FieldValueType.Entity ? s = e  &&  e.id : t   == =  r.FieldValueType.EntityArray ? s = (e  ||  []).map((e => e.id)) : t   == =  r.FieldValueType.EntityMap ? s = Object.keys(e  ||  {
    }) : t   == =  r.FieldValueType.KeyEntityMap ? (s = {
}, Object.keys(e  ||  {
}).forEach((t => {

s[t] = e[t].id
}))) : t   == =  r.FieldValueType.MaterialDataField ? (s = e  &&  e.id, e  &&  HSCore.Material.MaterialData.dumpMaterialData(e, o)) : t   == =  r.FieldValueType.StateField ? (s = e  &&  e.id, e  &&  HSCore.State.State.dumpState(e, o)) : t   == =  r.FieldValueType.MaterialData  ||  t   == =  r.FieldValueType.State  ||  t   == =  r.FieldValueType.Metadata ? s = e : Array.isArray(e) ? s = e.slice() : e instanceof Map ? s = new Map(e) : "object"   == =  l ? s = e : i.Logger.console.assert(!1, "value type not supported yet!"),
new a(s, t)
}
loadValue(e, t) {

    const o = this.value;
    if (null  ==  o) return o;
    if (this.type   == =  r.FieldValueType.Entity) return this._loadEntity(o, e, e.data[o], t);
    if (this.type   == =  r.FieldValueType.EntityArray) {

        const i = [];
        return (o  ||  []).forEach((o => {

            const n = this._loadEntity(o, e, e.data[o], t);
            n  &&  i.push(n)
        })),
    i
}
if (this.type   == =  r.FieldValueType.EntityMap) {

    const i = {
    };
return (o  ||  []).forEach((o => {

    const n = this._loadEntity(o, e, e.data[o], t);
    n  &&  (i[o] = n)
})),
i
}
if (this.type   == =  r.FieldValueType.KeyEntityMap) {

    const i = Object.keys(o  ||  {
    }),
n = {
};
return i.forEach((i => {

    const r = o[i],
    a = this._loadEntity(r, e, e.data[r], t);
    a  &&  (n[i] = a)
})),
n
}
return this.type   == =  r.FieldValueType.MaterialDataField ? HSCore.Material.MaterialData.loadFromDumpById(o, e, !0) : this.type   == =  r.FieldValueType.StateField ? HSCore.State.State.loadFromDumpById(o, e, !0) : Array.isArray(o) ? o.slice() : o instanceof Map ? new Map(o) : o
}
_loadEntity(e, t, o, r) {

    const a = t.txnStates.get(e);
    if (a) return a.restore(t, o, r),
    t.getEntityById(e);
    let s = t.getEntityById(e);
    return s  ||  (s = n.Entity.loadFromDumpById(e, t, !0)),
    s  ||  i.Logger.console.assert(!1, `failed to restore entity ${
        e
    }`),
s
}
}
t.FieldValueWrapper = a
}
