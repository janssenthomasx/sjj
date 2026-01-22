/**
 * Module: MixPaintUpdaterProxy
 * Original ID: 83037
 * Exports: MixPaintUpdaterProxy
 */

(e, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.MixPaintUpdaterProxy = void 0;
class o {

    static getInstance() {

        return o._ins  ||  (o._ins = new o)
    }
static registerUpdater(e) {

    const t = o.getInstance();
    t._updaterConstructor = e,
    t._updater = void 0
}
getUpdater() {

    if (this._updater) return this._updater;
    const e = this._updaterConstructor;
    return e  &&  (this._updater = new e),
    this._updater
}
updateFromDump(e, t, o) {

    const i = this.getUpdater();
    i  &&  i.updateFromDump(e, t, o)
}
updateFromPaintData(e, t, o) {

    const i = this.getUpdater();
    i  &&  i.updateFromPaintData(e, t, o)
}
postUpdateFloorplan(e, t) {

    const o = this.getUpdater();
    o  &&  o.postUpdateFloorplan(e, t)
}
}
t.MixPaintUpdaterProxy = o
}
