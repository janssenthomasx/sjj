/**
 * Module: WallBoardWaistLine
 * Original ID: 69346
 * Exports: WallBoardWaistLine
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
t.WallBoardWaistLine = void 0;
const n = o(8302),
r = o(14502),
a = o(24567),
s = o(97842);
class l extends n.WallMolding {

    constructor(e = "", t) {

        super(e, t),
        this.__offset = 0,
        this.__autoFit = !0,
        this.type = r.MoldingTypeEnum.WallBoardWaistLine,
        this.setFlagOn(HSCore.Model.EntityFlagEnum.unselectable)
    }
clone() {

    const e = new l;
    return e._copyFrom(this),
    e
}
getMetadataFilterKeys() {

    const e = super.getMetadataFilterKeys();
    return ["profileHigh"].forEach((t => {

        e.add(t)
    })),
e
}
onFieldChanged(e, t, o) {

    switch (e) {

        case "autoFit":
        this.doAutoFit();
        break;
        case "offset":
        this.dirtyPosition()
    }
super.onFieldChanged(e, t, o)
}
doAutoFit() {

    this.autoFit
}
}
i([(0, s.EntityField)()], l.prototype, "offset", void 0),
i([(0, s.EntityField)()], l.prototype, "autoFit", void 0),
t.WallBoardWaistLine = l,
a.Entity.registerClass(HSConstants.ModelClass.NgWallBoardWaistLine, l)
}
