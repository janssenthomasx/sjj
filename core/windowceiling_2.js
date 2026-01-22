/**
 * Module: WindowCeiling
 * Original ID: 94142
 * Exports: WindowCeiling
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.WindowCeiling = void 0;
const i = o(65238);
class n extends i.ExtrudedBody {

    constructor(e, t, o, i) {

        super(e, t, o, i)
    }
onUpdate() {

    super.onUpdate()
}
toGraphicsDataAsync() {

    return super.toGraphicsDataAsync().catch((e => ({

        meshDefs: [],
        objects: []
    })))
}
toGraphicsData() {

    return super.toGraphicsData()
}
}
t.WindowCeiling = n
}
