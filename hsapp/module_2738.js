/**
 * Module: module_2738
 * Original ID: 2738
 */

(e, t, i) => {

    "use strict";
    i.d(t, {

        P: () => n
    });
const n = new class {

    constructor() {

        this._typeMaxId = new Map,
        this._typeEntityIdMaps = new Map,
        this._entityTypeIdMaps = new Map
    }
generateTypeId(e, t) {

    const i = (this._typeMaxId.get(e)  ||  0) + 1;
    this._typeMaxId.set(e, i);
    const n = `${
        e
    }/${
    i
}`;
return this._typeEntityIdMaps.set(n, t),
this._entityTypeIdMaps.set(t, n),
n
}
getEntityId(e) {

    return this._typeEntityIdMaps.get(e)
}
getTypeId(e) {

    return this._entityTypeIdMaps.get(e)
}
getSnapshot() {

    return new Map(this._typeMaxId)
}
reset() {

    this._typeMaxId.clear(),
    this._typeEntityIdMaps.clear(),
    this._entityTypeIdMaps.clear()
}
}
}
