/**
 * Module: DocManager
 * Original ID: 43874
 * Exports: DocManager
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.DocManager = void 0;
const i = o(20926);
let n;
class r {

    constructor() {

        this.wallCachedData = new Map,
        this.geometries = new Map,
        this.wallProviderMap = new Map,
        this.slabProviderMap = new Map
    }
static instance() {

    return n  ||  (n = new r),
    n
}
clear() {

    this.scene = void 0,
    this.wallCachedData.clear(),
    this.geometries.clear(),
    this.wallProviderMap.clear(),
    this.slabProviderMap.clear(),
    i.AssociationManager.instance().clear()
}
}
t.DocManager = r
}
