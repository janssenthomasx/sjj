/**
 * Module: HintBox
 * Original ID: 339258
 * Exports: HintBox
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.HintBox = void 0;
const o = n(815362);
t.HintBox = class {

    constructor(e) {

        this.marginedBox = e.marginedBox,
        this.box = e.box,
        this.type = e.type
    }
logBox() {

    o.Log.d(new o.Loop(this.box.getCornerPts()))
}
}
}
