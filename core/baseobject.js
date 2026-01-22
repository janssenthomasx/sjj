/**
 * Module: BaseObject
 * Original ID: 67889
 * Exports: BaseObject
 */

(e, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.BaseObject = void 0,
t.BaseObject = class {

    constructor(e, t) {

        this._dirty = !0,
        this.eventHook = new HSCore.Util.SignalHook(this),
        this.entity = e,
        this.context = t,
        this.geomMgr = t.manager  ||  HSCore.Doc.getDocManager().geometryManager,
        this.eventHook.listen(this.entity.signalDirty, this.onEntityDirty).listen(this.entity.signalRemoved, this.onEntityRemoved)
    }
onEntityDirty(e) {

}
onEntityRemoved() {

    this.geomMgr.removeItem(this.entity)
}
clear() {

    this.entity = void 0,
    this.context = void 0,
    this.eventHook.dispose(),
    this.eventHook = void 0
}
}
}
