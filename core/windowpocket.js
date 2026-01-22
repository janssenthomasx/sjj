/**
 * Module: WindowPocket
 * Original ID: 36385
 * Exports: WindowPocket_IO, WindowPocket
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
t.WindowPocket_IO = t.WindowPocket = void 0;
const n = o(48961),
r = o(24567),
a = o(97842),
s = o(9742);
class l extends n.ParametricModel_IO {

    load(e, t, o = {
    }) {

    super.load(e, t, o),
    e.parameters.outerMoldingSizeX  ||  (e.parameters.outerMoldingSizeX = t.parameters.profileData.profileSizeX),
    e.parameters.outerMoldingSizeY  ||  (e.parameters.outerMoldingSizeY = t.parameters.profileSizeY)
}
}
t.WindowPocket_IO = l;
class c extends n.ParametricModel {

    constructor(e = "", t) {

        super(e, t)
    }
initByParameters(e) {

    super.initByParameters(e),
    this.parameters.outerMoldingSizeX = e.profileData.profileSizeX,
    this.parameters.outerMoldingSizeY = e.profileData.profileSizeY
}
getDefaultSide() {

    let e = s.PocketSideType.Both;
    const t = this.getFirstParentOfNonTypes([HSCore.Model.Layer]),
    o = t  &&  t.getHost();
    if (o instanceof HSCore.Model.Wall) {

        const t = HSCore.Doc.getDocManager().geometryManager.getWallInfo(o);
        t  &&  !t.shared  &&  t.outerWallSide  &&  (e = s.PocketSideType.Inner)
    }
return e
}
getIO() {

    return l.instance()
}
}
i([(0, a.EntityField)()], c.prototype, "parameters", void 0),
i([(0, a.EntityField)({

        get() {

            return this.parameters.side  ||  s.PocketSideType.Inner
        },
    partialSet(e) {

        this.parameters.side = e, this.getFirstParentOfNonTypes([HSCore.Model.Layer]).buildPartsInfo()
    }
})], c.prototype, "side", void 0),
t.WindowPocket = c,
r.Entity.registerClass(HSConstants.ModelClass.NgParametricWindowPocket, c)
}
