/**
 * Module: DeviceComp
 * Original ID: 93608
 * Exports: DeviceComp
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.DeviceComp = void 0;
const i = o(20551),
n = o(43762),
r = o(55256),
a = o(26005);
class s extends n.NodeComp {

    constructor(e) {

        super(),
        this.offset = new r.Vector3,
        this.id = e
    }
get type() {

    return s.Type
}
get content() {

    let e;
    if (this.id) {

        const t = this._referObject.doc.getEntityById(this.id);
        t  &&  t instanceof i.Content  &&  (e = t)
    }
return e
}
clone() {

    const e = new s;
    return e.offset = this.offset.clone(),
    e.id = this.id,
    e
}
dump() {

    return {

        of: this.offset.toArray3(),
        id: this.id,
        tp: a.ComponentTypeDump.Device
    }
}
static load(e, t) {

    const o = new s(e.id);
    return o._referObject = t,
    o.offset.resetFromArray(e.of),
    o
}
}
t.DeviceComp = s,
s.Type = n.NodeCompEnum.Device
}
