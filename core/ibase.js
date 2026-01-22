/**
 * Module: IBase
 * Original ID: 2558
 * Exports: IObject, IBase
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.IObject = t.IBase = void 0;
const i = o(55995),
n = o(97842);
class r {

    static setEntityFields(e, t) {

        e.setInternalFields(t)
    }
}
t.IBase = r;
class a extends r {

    constructor() {

        super(...arguments),
        this._id = "",
        this._oid = a._max_oid++,
        this._flag = 0,
        this._tempFlag = 0,
        this._disposed = !1,
        this.signalFlagChanged = new i.Signal(this),
        this.signalFieldChanged = new i.Signal(this),
        this.defineStateField = (e, t, o, i = !0) => {

            (0, n.defineStateField)(this, e, t, o, i)
        }
}
raiseFieldChanged(e, t, o) {

    this.onFieldChanged(e, t, o),
    this.signalFieldChanged.dispatch({

        fieldName: e,
        oldValue: t,
        newValue: o
    })
}
onFieldChanged(e, t, o) {

}
isFlagOn(e, t = !0) {

    return HSCore.Util.Flag.isFlagOn(this._flag, e)  ||  t  &&  HSCore.Util.Flag.isFlagOn(this._tempFlag, e)
}
isFlagOff(e, t = !0) {

    return HSCore.Util.Flag.isFlagOff(this._flag, e)  &&  (!t  ||  HSCore.Util.Flag.isFlagOff(this._tempFlag, e))
}
setFlagOn(e, t = !1, o = {
}) {

const i = this.isFlagOn(e);
t ? this._tempFlag = HSCore.Util.Flag.setFlagOn(this._tempFlag, e) : this._flag = HSCore.Util.Flag.setFlagOn(this._flag, e),
i  ||  this.signalFlagChanged  &&  this.signalFlagChanged.dispatch(Object.assign({

    flag: e
}, o))
}
setFlagOff(e, t = !1, o = {
}) {

const i = this.isFlagOff(e);
t ? this._tempFlag = HSCore.Util.Flag.setFlagOff(this._tempFlag, e) : this._flag = HSCore.Util.Flag.setFlagOff(this._flag, e),
i  ! ==   this.isFlagOff(e)  &&  this.signalFlagChanged  &&  this.signalFlagChanged.dispatch(Object.assign({

    flag: e
}, o))
}
resetTempFlag() {

    this._tempFlag = 0
}
getValueByPaths(e) {

    return (0, n.getValueByPaths)(e, this)
}
defineField(e, t, o = {
}) {

(0, n.defineEntityField)(this, e, t, o)
}
defineEntityMapField(e, t, o = {
}) {

(0, n.defineEntityMapField)(this, e, t, o)
}
defineKeyEntityMapField(e, t, o = {
}) {

(0, n.defineKeyEntityMapField)(this, e, t, o)
}
updateField(e, t) {

    (0, n.updateField)(this, e, t)
}
setInternalFields(e) {

    const t = this;
    return Object.keys(e).forEach((o => {

        t["__" + o] = e[o]
    })),
this
}
destroy() {

    if (this._disposed) return;
    const e = this;
    e.signalFieldChanged.dispose(),
    e.signalFieldChanged = void 0,
    e.signalFlagChanged.dispose(),
    e.signalFlagChanged = void 0,
    this._disposed = !0
}
}
t.IObject = a,
a._max_oid = 0
}
