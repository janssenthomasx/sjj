/**
 * Module: SpaceAssembly_IO
 * Original ID: 71153
 * Exports: SpaceAssembly, SpaceAssembly_IO
 */

function (e, t, o) {

    "use strict";
    var i = this  &&  this.__decorate  ||  function (e, t, o, i) {

        var n,
        r = arguments.length,
        a = r < 3 ? t : null   == =  i ? i = Object.getOwnPropertyDescriptor(t, o) : i;
        if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) a = Reflect.decorate(e, t, o, i);
        else
        for (var s = e.length - 1; s  >=  0; s--)(n = e[s])  &&  (a = (r < 3 ? n(a) : r > 3 ? n(t, o, a) : n(t, o))  ||  a);
        return r > 3  &&  a  &&  Object.defineProperty(t, o, a),
        a
    };
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.SpaceAssembly = t.SpaceAssembly_IO = void 0;
const n = o(55256),
r = o(24567),
a = o(97842),
s = o(33797),
l = o(41861);
class c extends r.Entity_IO {

    dump(e, t, o, i) {

        const n = super.dump(e, void 0, o, i),
        r = n[0];
        return r.seekId = e.seekId,
        r.associatedIds = e.associatedIds,
        t  &&  t(n, e),
        n
    }
load(e, t, o) {

    if (super.load(e, t, o), o.productsMap  &&  t.seekId) {

        const i = o.productsMap.get(t.seekId);
        i  &&  e.initByMeta(i)
    }
const i = e,
n = [];
t.associatedIds.forEach((e => {

    const t = r.Entity.loadFromDumpById(e, o);
    t ? n.push(t) : assert(!1, "unknown space assembly associated content: " + e, "HSCore.Model.SpaceAssembly")
})),
i._updateContents(n)
}
}
t.SpaceAssembly_IO = c;
class d extends r.Entity {

    get associatedIds() {

        return this._associatedIds
    }
get position() {

    var e;
    return this._position  ||  this._refreshSizeAndPosition(),
    null  ! ==   (e = this._position)  &&  void 0  ! ==   e ? e : {

        x: 0,
        y: 0,
        z: 0
    }
}
get x() {

    return this.position.x
}
get y() {

    return this.position.y
}
get z() {

    return this.position.z
}
get size() {

    var e;
    return this._size  ||  this._refreshSizeAndPosition(),
    null  ! ==   (e = this._size)  &&  void 0  ! ==   e ? e : {

        x: 0,
        y: 0,
        z: 0
    }
}
get xSize() {

    return this.size.x
}
get ySize() {

    return this.size.y
}
get zSize() {

    return this.size.z
}
get metadata() {

    return this._metadata
}
get assets() {

    var e,
    t;
    return null  ! ==   (t = null   == =  (e = this._metadata)  ||  void 0   == =  e ? void 0 : e.assets)  &&  void 0  ! ==   t ? t : []
}
get originalSpaceBox3() {

    return this._originalSpaceBox3
}
constructor(e = "", t) {

    super(e, t),
    this._watchedFiledName = ["x",
        "y",
        "z",
        "XScale",
        "YScale",
        "ZScale",
        "XLength",
        "YLength",
        "ZLength"],
    this._seekId = "",
    this._associatedIds = [],
    this._originalSpaceBox3 = new n.Box3,
    this._associatedContents = [],
    this.associatedContents = [],
    this._signalHook = new s.SignalHook(this)
}
static create(e) {

    const t = new d;
    return e  &&  t.initByMeta(e),
    t
}
initByMeta(e) {

    this._metadata = e,
    this._seekId = this._metadata.seekId;
    const {

        xSize: t,
        ySize: o,
        zSize: i,
        originalSpaceXLength: r,
        originalSpaceYLength: a,
        originalSpaceZLength: s
    } = e,
l = {

    x: r,
    y: a,
    z: s
};
this._originalSpaceBox3 = new n.Box3([{

        x: 0,
        y: 0,
        z: 0
    }, l]),
this._size = {

    x: t,
    y: o,
    z: i
}
}
refreshBoundInternal() {

    this.boundInternal = new s.BrepBound(1 / 0, 1 / 0, 0, 0),
    this.associatedContents.forEach((e => {

        this.boundInternal.appendBound(e.bound)
    })),
this._refreshSizeAndPosition()
}
_updateContents(e) {

    this._associatedContents.forEach((e => this._signalHook.unlisten(e.signalFieldChanged, this.onContentsFieldChanged))),
    e.forEach((e => this._signalHook.listen(e.signalFieldChanged, this.onContentsFieldChanged))),
    this._associatedContents = e,
    this._associatedIds = e.map((e => e.id)),
    this.refreshBoundInternal()
}
onContentsFieldChanged(e) {

    this._watchedFiledName.indexOf(e.data.fieldName) > -1  &&  this.refreshBoundInternal()
}
_refreshSizeAndPosition() {

    if (0   == =  this.associatedContents.length) return;
    let e = 1 / 0,
    t = -1 / 0;
    const o = this.boundInternal;
    this.associatedContents.forEach((o => {

        const i = o.z,
        n = i + o.ZSize;
        t < n  &&  (t = n), i < e  &&  (e = i)
    }));
const i = o.getSize();
this._size = {

    x: i.width,
    y: i.height,
    z: t - e
};
const n = o.getCenter();
this._position = {

    x: n.x,
    y: n.y,
    z: e
}
}
getIO() {

    return c.instance()
}
}
i([(0, a.EntityField)({

        get() {

            return this._seekId  ||  (this.metadata ? this.metadata.id : "")
        },
    partialSet(e) {

        l.Logger.console.assert(!e  ||  !this.metadata  ||  !this.metadata.id  ||  e   == =  this.metadata.id, "seekId should be consistent with metadata!"), this._seekId = e
    }
})], d.prototype, "seekId", void 0),
i([(0, a.EntityField)({

        prefix: "_",
        partialSet(e) {

            this._updateContents(e)
        }
})], d.prototype, "associatedContents", void 0),
t.SpaceAssembly = d
}
