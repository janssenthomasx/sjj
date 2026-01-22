/**
 * Module: FaceVisibleRelation
 * Original ID: 35141
 * Exports: FaceVisibleRelation
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.FaceVisibleRelation = void 0;
const i = o(16294),
n = o(30522);
t.FaceVisibleRelation = class {

    constructor(e) {

        this._type = i.RelationshipType.FaceVisible,
        this._data = new Map,
        this._manager = e,
        this._init()
    }
_init() {

    this._manager.registerConfigs(this._type, [{

            targetTypes: [HSCore.Model.Content],
            actionTypes: [i.SupportedSignalTypes.HostChanged],
            callback: e => {

                const t = null  ==  e ? void 0 : e.target;
                t instanceof HSCore.Model.Content  &&  t.parent  &&  this.clear(t.parent.id)
            }
    }, {

    targetTypes: [HSCore.Model.Opening, HSCore.Model.ParametricOpening],
    actionTypes: [i.SupportedSignalTypes.Dirty],
    callback: e => {

        const t = null  ==  e ? void 0 : e.target;
        (t instanceof HSCore.Model.Opening  ||  t instanceof HSCore.Model.ParametricOpening)  &&  t.parent  &&  this.clear(t.parent.id)
    }
}, {

targetTypes: [HSCore.Model.Wall],
actionTypes: [i.SupportedSignalTypes.Dirty, i.SupportedSignalTypes.FieldChanged],
callback: e => {

    var t, o;
    const i = null  ==  e ? void 0 : e.target;
    i instanceof HSCore.Model.Wall  &&  i.parent  &&  ((null   == =  (t = null  ==  e ? void 0 : e.data)  ||  void 0   == =  t ? void 0 : t.type)   == =  n.EntityEventType.Geometry  ||  "height3d"   == =  (null   == =  (o = null  ==  e ? void 0 : e.data)  ||  void 0   == =  o ? void 0 : o.fieldName))  &&  this.clear(i.parent.id)
}
}, {

targetTypes: [HSCore.Model.Layer],
actionTypes: [i.SupportedSignalTypes.ChildRemoved],
callback: e => {

    var t;
    const o = null   == =  (t = null  ==  e ? void 0 : e.data)  ||  void 0   == =  t ? void 0 : t.entity;
    (o instanceof HSCore.Model.Opening  ||  o instanceof HSCore.Model.ParametricOpening  ||  o instanceof HSCore.Model.Wall)  &&  o.parent  &&  this.clear(o.parent.id)
}
}, {

targetTypes: [HSCore.Model.Slab],
actionTypes: [i.SupportedSignalTypes.Dirty],
callback: e => {

    var t;
    const o = null   == =  (t = null  ==  e ? void 0 : e.target)  ||  void 0   == =  t ? void 0 : t.parent;
    o  &&  this.clear(o.id)
}
}])
}
getData(e) {

    return this._data.get(e)
}
setData(e, t) {

    this._data.set(e, t)
}
clear(e) {

    this._data.delete(e)
}
clearAll() {

    this._data.clear()
}
}
}
