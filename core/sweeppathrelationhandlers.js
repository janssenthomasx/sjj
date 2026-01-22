/**
 * Module: SweepPathRelationHandlers
 * Original ID: 30239
 * Exports: SweepPathRelation, SweepPathRelationHandlers
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.SweepPathRelation = t.SweepPathRelationHandlers = void 0;
const i = o(30522),
n = o(16294);
class r {

    static registerHandler(e, t) {

        this._handlers.set(e, t)
    }
static getHandler(e) {

    return this._handlers.get(e)
}
}
t.SweepPathRelationHandlers = r,
r._handlers = new Map,
t.SweepPathRelation = class {

    constructor(e) {

        this._type = n.RelationshipType.SweepPath,
        this._data = new Map,
        this._manager = e,
        this._init()
    }
_init() {

    this._manager.registerConfigs(this._type, [{

            targetTypes: [HSCore.Model.Face],
            actionTypes: [n.SupportedSignalTypes.Dirty],
            callback: e => {

                var t;
                const o = null  ==  e ? void 0 : e.target;
                o instanceof HSCore.Model.Face  &&  (null   == =  (t = e.data)  ||  void 0   == =  t ? void 0 : t.type)   == =  i.EntityEventType.Geometry  &&  Object.values(o.moldings).forEach((e => {

                    null  ==  e  ||  e.forEach((e => {

                        this.clear(e)
                    }))
            }))
    }
}, {

targetTypes: [HSCore.Model.Face],
actionTypes: [n.SupportedSignalTypes.ChildRemoved],
callback: e => {

    var t;
    const o = null   == =  (t = null  ==  e ? void 0 : e.data)  ||  void 0   == =  t ? void 0 : t.entity;
    (o instanceof HSCore.Model.Baseboard  ||  o instanceof HSCore.Model.Cornice)  &&  this.clear(o)
}
}, {

targetTypes: [HSCore.Model.WallMolding],
actionTypes: [n.SupportedSignalTypes.Dirty],
callback: e => {

    this.clear(null  ==  e ? void 0 : e.target)
}
}])
}
getData(e) {

    const t = this._data.get(e.id);
    if (t) return t;
    const o = r.getHandler(e.Class);
    if (o) {

        const t = o(e);
        return this._data.set(e.id, t),
        t
    }
}
clear(e) {

    this._data.delete(null  ==  e ? void 0 : e.id)
}
clearAll() {

    this._data.clear()
}
}
}
