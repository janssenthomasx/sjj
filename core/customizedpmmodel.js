/**
 * Module: CustomizedPMModel
 * Original ID: 97088
 * Exports: CustomizedPMModel
 */

function (e, t, o) {

    "use strict";
    var i = this  &&  this.__awaiter  ||  function (e, t, o, i) {

        return new (o  ||  (o = Promise))((function (n, r) {

            function a(e) {

                try {

                    l(i.next(e))
                } catch (e) {

                r(e)
            }
    }

function s(e) {

    try {

        l(i.throw(e))
    } catch (e) {

    r(e)
}
}

function l(e) {

    var t;
    e.done ? n(e.value) : (t = e.value, t instanceof o ? t : new o((function (e) {

        e(t)
    }))).then(a, s)
}
l((i = i.apply(e, t  ||  [])).next())
}))
};
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.CustomizedPMModel = void 0;
const n = o(75312),
r = o(20549);
class a extends n.BaseObject {

    constructor(e, t, o) {

        super(e, t, o)
    }
createViewModel(e) {

    if (e) {

        if (!e.instanceOf(HSConstants.ModelClass.CustomizedPMInstanceModel)) return super.createViewModel(e);
        {

            const t = new r.CustomizedPMInstanceModel(e, this.context, this);
            this.childNodes  &&  this.childNodes.set(e.id, t)
        }
}
}
onInit() {

    Object.values(this.entity.children).forEach((e => {

        this.createViewModel(e)
    }), this)
}
onChildAdded(e) {

    const t = e.data.entity;
    t  &&  (this.createViewModel(t), this.geometryDirty = !0, this.context.dirtyObjectMap.set(this.getEntityID(), this))
}
onChildRemoved(e) {

    super.onChildRemoved(e),
    this.geometryDirty = !0,
    this.context.dirtyObjectMap.set(this.getEntityID(), this)
}
toGraphicsDataAsync() {

    return i(this, void 0, void 0, (function* () {

        return {

            objects: [],
            meshDefs: [],
            edgeInfos: []
        }
}))
}
toGraphicsData() {

    return {

        objects: [],
        meshDefs: []
    }
}
onCleanup() {

    super.onCleanup()
}
}
t.CustomizedPMModel = a
}
