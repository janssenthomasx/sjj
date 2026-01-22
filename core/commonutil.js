/**
 * Module: CommonUtil
 * Original ID: 98283
 * Exports: CommonUtil
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CommonUtil = void 0;
const i = o(41861);
t.CommonUtil = class {

    static parseMassPropertyToKey(e, t) {

        if (!e) return i.Logger.console.assert(!1, "massProperty is undefined"),
        "";
        t  ||  i.Logger.console.assert(!1, "block localid should not be empty");
        let o = "";
        return void 0  ! ==   e.x  &&  void 0  ! ==   e.y  &&  (o = `${
            t
        }-${
        Number(e.x)
    }-${
    Number(e.y)
}`),
o
}
}
}
