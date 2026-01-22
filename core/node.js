/**
 * Module: Node
 * Original ID: 2025
 * Exports: Node
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Node = void 0;
const i = o(55995);
t.Node = class {

    constructor(e, t, o) {

        this.childNodes = new Map,
        this.signalHook = new i.SignalHook(this),
        this.entity = e,
        this.context = t,
        this.parent = o,
        this._init(),
        this.entity  &&  this.signalHook.listen(e.signalChildAdded, this.onChildAdded).listen(e.signalChildRemoved, this.onChildRemoved)
    }
getEntityID() {

    return this.entity ? this.entity.id : ""
}
_init() {

    this.onInit()
}
onInit() {

    this.entity  &&  (Object.values(this.entity.children).forEach((e => {

        this.createRelationshipModel(e)
    })), this._bindConfigActions())
}
clear() {

    this.onClear(),
    this.childNodes  &&  (this.childNodes.forEach((e => {

        e.clear()
    })), this.childNodes.clear()),
this.signalHook  &&  (this.signalHook.dispose(), this.signalHook = void 0),
this.entity = void 0
}
onClear() {

}
onChildAdded(e) {

    const t = e.data.entity;
    t  &&  this.createRelationshipModel(t)
}
onChildRemoved(e) {

    const t = e.data.entity;
    if (!t) return;
    const o = this.childNodes.get(t.id);
    o  &&  (this.childNodes.delete(t.id), o.clear())
}
createRelationshipModel(e) {

    if (!this.context.createRelationshipModel) return;
    const t = this.context.createRelationshipModel(e, this);
    t  &&  this.childNodes.set(e.id, t)
}
_bindConfigActions() {

    this.context.configRegister.getMatchedActionsByType(this.entity).forEach((e => {

        const {

            actionType: t,
            callbackSet: o
        } = e, i = this.entity  &&  this.entity[t];
    i  &&  o.forEach((e => {

        var t;
        null   == =  (t = this.signalHook)  ||  void 0   == =  t  ||  t.listen(i, e)
    }))
}))
}
_rebindHooks() {

    this.signalHook  &&  this.entity  &&  (this.signalHook.unlistenAll(), this.signalHook.listen(this.entity.signalChildAdded, this.onChildAdded).listen(this.entity.signalChildRemoved, this.onChildRemoved), this._bindConfigActions())
}
update() {

    this.context.configRegister.isAvailableType(this.entity) ? (this._rebindHooks(), this.entity  &&  Object.values(this.entity.children).forEach((e => {

        const t = this.childNodes.get(null  ==  e ? void 0 : e.id);
        t ? t.update() : this.createRelationshipModel(e)
    }))) : this.clear()
}
}
}
