/**
 * Module: ConfigRegister
 * Original ID: 36105
 * Exports: ConfigRegister
 */

(e, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ConfigRegister = void 0,
t.ConfigRegister = class {

    constructor(e) {

        this.CONTAINER_TYPES = [HSCore.Model.Scene,
            HSCore.Model.Layer,
            HSCore.Model.CustomizedPMModel,
            HSCore.Model.Face],
        this._configs = new Map,
        this._availableNodes = new Map,
        this._context = e
    }
_updateAvailableNodesAndActions() {

    const e = new Map;
    this._configs.forEach((t => {

        t.forEach((t => {

            t.targetTypes.forEach((o => function (t, o, i) {

                const n = e.get(t);
                if (n) o.forEach((e => {

                    const t = n.get(e);
                    if (t) t.add(i);
                    else {

                        const t = new Set;
                        t.add(i), n.set(e, t)
                    }
            }));
        else {

            const n = new Map;
            o.forEach((e => {

                const t = new Set;
                t.add(i), n.set(e, t)
            })), e.set(t, n)
    }
}(o, t.actionTypes, t.callback)))
}))
})),
this._availableNodes = e
}
register(e, t) {

    var o;
    t.length > 0  &&  !this._configs.get(e)  &&  (this._configs.set(e, t), this._updateAvailableNodesAndActions(), null   == =  (o = this._context.manager.getRootNode())  ||  void 0   == =  o  ||  o.update())
}
unregister(e) {

    var t;
    this._configs.get(e)  &&  (this._configs.delete(e), this._updateAvailableNodesAndActions(), null   == =  (t = this._context.manager.getRootNode())  ||  void 0   == =  t  ||  t.update())
}
isAvailableType(e) {

    if (!e) return !1;
    if (this.CONTAINER_TYPES.some((t => e instanceof t))) return !0;
    let t = !1;
    return this._availableNodes.forEach(((o, i) => {

        !t  &&  e instanceof i  &&  (t = !0)
    })),
t
}
getMatchedActionsByType(e) {

    if (!e) return [];
    const t = [];
    return this._availableNodes.forEach(((o, i) => {

        e instanceof i  &&  o.forEach(((e, o) => {

            t.push({

                actionType: o,
                callbackSet: e
            })
    }))
})),
t
}
}
}
