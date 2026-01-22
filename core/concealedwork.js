/**
 * Module: ConcealedWork
 * Original ID: 62947
 * Exports: ConcealedWork
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ConcealedWork = void 0;
const i = o(75312),
n = o(60585);
class r extends i.BaseObject {

    onInit() {

        this.entity.tubeTrees.forEach((e => {

            this.createViewModel(e)
        }))
}
clearTubeMeshCreator() {

    n.TubeMeshCreator.instance.clear()
}
}
t.ConcealedWork = r
}
