/**
 * Module: ContentInRoomRelation
 * Original ID: 69749
 * Exports: ContentInRoomRelation
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ContentInRoomRelation = void 0;
const i = o(30522),
n = o(16294);
class r {

    constructor(e) {

        this._stepDistance = e
    }
getValue(e, t) {

    const o = t * this._stepDistance,
    i = o + this._stepDistance;
    return e - (e >> i << i) >> o
}
calcNewTarget(e, t, o = 0) {

    const i = this.getValue(o, t),
    n = t * this._stepDistance;
    return o - (i << n) + (e << n)
}
}
t.ContentInRoomRelation = class {

    constructor(e) {

        this._type = n.RelationshipType.IsContentInRoom,
        this._stepDistance = 2,
        this._optionStep = {

            true: 0,
            false: 1
        },
    this._data = new Map,
    this._manager = e,
    this._calculator = new r(this._stepDistance),
    this._init()
}
_init() {

    this._manager.registerConfigs(this._type, [{

            targetTypes: [HSCore.Model.Floor],
            actionTypes: [n.SupportedSignalTypes.Dirty],
            callback: e => {

                var t;
                (null   == =  (t = null  ==  e ? void 0 : e.data)  ||  void 0   == =  t ? void 0 : t.type)   == =  i.EntityEventType.Geometry  &&  this.clearByRoom(e.target)
            }
    }, {

    targetTypes: [HSCore.Model.Layer],
    actionTypes: [n.SupportedSignalTypes.ChildAdded, n.SupportedSignalTypes.ChildRemoved],
    callback: e => {

        var t;
        const o = null   == =  (t = null  ==  e ? void 0 : e.data)  ||  void 0   == =  t ? void 0 : t.entity;
        o instanceof HSCore.Model.Floor ? this.clearByRoom(o) : o instanceof HSCore.Model.Content  &&  this.clearByEntity(o)
    }
}, {

targetTypes: [HSCore.Model.Content, HSCore.Model.CustomizedPMInstanceModel],
actionTypes: [n.SupportedSignalTypes.Dirty],
callback: e => {

    this.clearByEntity(null  ==  e ? void 0 : e.target)
}
}, {

targetTypes: [HSCore.Model.CustomizedPMModel],
actionTypes: [n.SupportedSignalTypes.ChildRemoved],
callback: e => {

    var t;
    this.clearByEntity(null   == =  (t = null  ==  e ? void 0 : e.data)  ||  void 0   == =  t ? void 0 : t.entity)
}
}])
}
_convertValueToData(e) {

    switch (e) {

        case 1:
        return !0;
        case 2:
        return !1;
        default:
        return
    }
}
_convertDataToValue(e) {

    return e ? 1 : 2
}
_convertOptionToStep(e) {

    return !0   == =  e ? this._optionStep.true : this._optionStep.false
}
getData(e, t, o) {

    const i = this._data.get(t.id);
    if (i) {

        const t = i.get(e.id);
        if (void 0  ! ==   t) {

            const e = this._convertOptionToStep(o),
            i = this._calculator.getValue(t, e);
            return this._convertValueToData(i)
        }
}
}
setData(e, t, o, i) {

    const n = this._convertDataToValue(e),
    r = this._convertOptionToStep(i);
    let a = this._data.get(o.id);
    if (a) {

        const e = a.get(t.id),
        o = this._calculator.calcNewTarget(n, r, e);
        a.set(t.id, o)
    } else {

    const e = this._calculator.calcNewTarget(n, r);
    a = new Map,
    a.set(t.id, e),
    this._data.set(o.id, a)
}
}
clearByRoom(e) {

    this._data.delete(null  ==  e ? void 0 : e.id)
}
clearByEntity(e) {

    this._data.forEach((t => {

        t.delete(null  ==  e ? void 0 : e.id)
    }))
}
clearAll() {

    this._data.clear()
}
}
}
