/**
 * Module: Window_IO
 * Original ID: 93413
 * Exports: Window_IO, Window
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Window_IO = t.Window = void 0;
const i = o(85689),
n = o(99338);
class r extends i.Opening_IO {

    load(e, t, o) {

        const i = e;
        super.load(i, t, o),
        i.__indent  ||  (i.__indent = i.__thickness / 2)
    }
}
t.Window_IO = r;
class a extends i.Opening {

    constructor(e = "") {

        super(e),
        this.topView = HSConstants.Resources  &&  HSConstants.Resources.svgs.default_window_symbol,
        this.z = HSConstants.Constants.DEFAULT_WINDOW_ELEVATION
    }
getIndentVector() {

    return this.getIndentDirection().setLength(this.indent - this.thickness / 2)
}
_setThickness(e) {

    this.__thickness  !=  e  &&  (this.__indent = e / 2),
    super._setThickness(e)
}
getIO() {

    return r.instance()
}
}
t.Window = a,
n.Entity.registerClass(HSConstants.ModelClass.NgWindow, a)
}
