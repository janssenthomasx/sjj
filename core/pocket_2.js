/**
 * Module: Pocket
 * Original ID: 37354
 * Exports: Pocket_IO, Pocket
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
t.Pocket_IO = t.Pocket = void 0;
const n = o(14502),
r = o(24567),
a = o(40747),
s = o(97842),
l = o(9742);
class c extends n.Molding_IO {

    dump(e, t, o = !0, i = {
    }) {

    const n = super.dump(e, void 0, o, i),
    r = n[0];
    return r.side = e.side,
    r.outerXSize = e.outerThickness,
    r.outerYSize = e.outerHeight,
    t  &&  t(n, e),
    n
}
load(e, t, o) {

    super.load(e, t, o);
    const i = e;
    i.side = t.side,
    i.outerThickness = t.outerXSize  ||  t.XSize,
    i.outerHeight = t.outerYSize  ||  t.YSize
}
}
t.Pocket_IO = c;
class d extends n.Molding {

    constructor(e = "", t) {

        super(e, t)
    }
static create(e) {

    const t = new d;
    return e  &&  (t.initByMeta(e), t.outerThickness = t.XSize, t.outerHeight = t.YSize),
    t
}
get thickness() {

    return this.XSize
}
set thickness(e) {

    this.XSize = e
}
get height() {

    return this.YSize
}
set height(e) {

    this.YSize = e
}
get defaultThickness() {

    return this.XLength
}
get defaultHeight() {

    return this.YLength
}
verify() {

    return this.material  ||  (log.error(`${
        this.tag
    }'s material is missing.`, "HSCore.Verify.Error"), this.material = a.Material.create(HSConstants.Constants.DEFAULT_POCKET_MATERIAL)),
!0
}
getDefaultSide() {

    let e = l.PocketSideType.Both;
    const t = this.getFirstParentOfNonTypes([HSCore.Model.Layer]);
    if (t instanceof HSCore.Model.Door  ||  t instanceof HSCore.Model.Window)
    if (t.contentType.isTypeOf(HSCatalog.ContentTypeEnum.BayWindow)) e = l.PocketSideType.Inner;
    else if (t.getHost() instanceof HSCore.Model.Wall) {

        const o = HSCore.Doc.getDocManager().geometryManager.getWallInfo(t.getHost());
        o  &&  !o.shared  &&  o.outerWallSide  &&  (e = l.PocketSideType.Inner)
    }
return e
}
onFieldChanged(e, t, o) {

    super.onFieldChanged(e, t, o),
    "XSize"  ! ==   e  &&  "YSize"  ! ==   e  ||  this.onSizeChanged()
}
onSizeChanged() {

    const e = this.getUniqueParent();
    e  &&  e.onPocketSizeChanged  &&  e.onPocketSizeChanged()
}
getIO() {

    return c.instance()
}
}
i([(0, s.EntityField)({

        get() {

            return this.__outerXSize
        },
    partialSet(e) {

        this.__outerXSize = e, this.dirtyGeometry()
    }
})], d.prototype, "outerThickness", void 0),
i([(0, s.EntityField)({

        get() {

            return this.__outerYSize
        },
    partialSet(e) {

        this.__outerYSize = e, this.dirtyGeometry()
    }
})], d.prototype, "outerHeight", void 0),
i([(0, s.EntityField)({

        get() {

            return this.__side  ||  (this.__side = this.getDefaultSide()), this.__side
        },
    partialSet(e) {

        this.__side  ! ==   e  &&  (this.__side = e, this.dirtyGeometry())
    }
})], d.prototype, "side", void 0),
t.Pocket = d,
r.Entity.registerClass(HSConstants.ModelClass.NgPocket, d)
}
