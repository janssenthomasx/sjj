/**
 * Module: InteractiveModel
 * Original ID: 35832
 * Exports: InteractiveModel
 */

(e, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.InteractiveModel = void 0,
t.InteractiveModel = class {

    constructor(e = "") {

        this._id = "",
        this._flag = 0,
        this._tempFlag = 0,
        this.signalFlagChanged = new HSCore.Util.Signal(this),
        this.signalDirty = new HSCore.Util.Signal(this),
        this._id = e,
        this.generateId()
    }
get id() {

    return this._id
}
generateId() {

    this._id = HSCore.Util.IDGeneratorType.Temp + HSCore.Util.IDGenerator.generate(void 0, HSCore.Util.IDGeneratorType.Temp)
}
dirty(e, t = {
}) {

(e = e  ||  {

    type: HSCore.Model.EntityEventType.Display
}).options = t,
this.signalDirty.dispatch(e)
}
canEdit() {

    return !this.isFlagOn(HSCore.Model.EntityFlagEnum.freezed)
}
canSelect() {

    return !this.isFlagOn(HSCore.Model.EntityFlagEnum.removed | HSCore.Model.EntityFlagEnum.unselectable)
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
destroy() {

    this.signalDirty.dispose(),
    this.signalFlagChanged.dispose()
}
}
}
