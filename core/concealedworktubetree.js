/**
 * Module: ConcealedWorkTubeTree
 * Original ID: 90241
 * Exports: ConcealedWorkTubeTree
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ConcealedWorkTubeTree = void 0;
const i = o(75312),
n = o(14908);
class r extends i.BaseObject {

    onInit() {

        const e = [];
        this.entity.forEachChild((t => {

            if (t instanceof n.Model.ConcealedWorkTube) this.createViewModel(t);
            else if (t instanceof n.Model.ConcealedWorkNode) {

                const o = t.getComponent(n.Model.CWDeviceComp.Type);
                o  &&  o.content  &&  this._hasJunctionBox(o.content)  &&  !e.includes(o.content)  &&  this.createViewModel(t)
            }
    }))
}
onChildAdded(e) {

    const t = e.data.entity;
    if (t) {

        if (t instanceof n.Model.ConcealedWorkNode) {

            const e = t.getComponent(n.Model.CWDeviceComp.Type);
            if (!e  ||  !e.content  ||  !this._hasJunctionBox(e.content)) return;
            if (this.childNodes) {

                const t = [];
                for (let e of this.childNodes) {

                    const o = e[1].entity;
                    if (!(o instanceof n.Model.ConcealedWorkNode)) continue;
                    const i = o.getComponent(n.Model.CWDeviceComp.Type);
                    i  &&  i.content  &&  t.push(i.content)
                }
            if (t.includes(e.content)) return
        }
}
this.createViewModel(t)
}
}
_hasJunctionBox(e) {

    return !(e.contentType.isTypeOf([HSCatalog.ContentTypeEnum.CabinetLighting, HSCatalog.ContentTypeEnum.DeskLamp, HSCatalog.ContentTypeEnum.FloorLamp])  ||  !e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.Lighting)  &&  !e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.Switch)  &&  !e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.Socket))
}
}
t.ConcealedWorkTubeTree = r
}
