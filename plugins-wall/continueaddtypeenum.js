/**
 * Module: ContinueAddTypeEnum
 * Original ID: 702598
 * Exports: ContinueAddTypeEnum
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ContinueAddTypeEnum = void 0,
t.convertJsonByImages = function(e) {

    return s.apply(this, arguments)
};
var a = i(n(796219)),
o = i(n(751224)),
r = n(572940),
l = t.ContinueAddTypeEnum = {

    none: "none",
    up: "up",
    down: "down"
};

function s() {

    return (s = (0, o.default)(a.default.mark((function e(t) {

        var n, i, o, s, c, u, d;
        return a.default.wrap((function(e) {

            for (;;) switch (e.prev = e.next) {

                case 0:
                n = HSApp.App.getApp(), i = n.floorplan.saveToJSON(), s = t.length, c = n.transManager.startSession(), n.cmdManager.cancel(), u = a.default.mark((function e() {

                    var c, u, p, g, h;
                    return a.default.wrap((function(e) {

                        for (;;) switch (e.prev = e.next) {

                            case 0:
                            if (c = t[d], u = n.cmdManager.createCommand(HSFPConstants.CommandType.UpdateUnderlay), n.cmdManager.execute(u), n.cmdManager.receive("drawunderlay", c.imageData), n.cmdManager.complete(), !c.designData) {

                                e.next = 2;
                                break
                            }
                        return e.next = 1, (0, r.newDesign)(c.designData, i);
                        case 1:
                        o = e.sent;
                        case 2:
                        c.type  ! ==   l.none  &&  d < s - 1  &&  (p = n.floorplan.scene.activeLayer, g = function(e, t) {

                            if (p  ! ==   e) {

                                var i = n.cmdManager.createCommand(HSFPConstants.CommandType.ActiveLayer, [n, e]);
                                n.cmdManager.execute(i), n.cmdManager.complete()
                            }
                        var a = n.cmdManager.createCommand(HSFPConstants.CommandType.InsertLayer, [t]);
                        n.cmdManager.execute(a), n.cmdManager.receive("fitSlab"), n.cmdManager.receive("complete"), n.cmdManager.complete()
                    }, h = p, c.type  ==  l.up ? h = n.floorplan.scene.lastLayer : c.type  ==  l.down  &&  (h = n.floorplan.scene.lowestLayer), g(h, c.type));
                case 3:
                case "end":
                return e.stop()
            }
    }), e)
})), d = 0;
case 1:
if (!(d < s)) {

    e.next = 3;
    break
}
return e.delegateYield(u(), "t0", 2);
case 2:
d++, e.next = 1;
break;
case 3:
return c.commit(), e.abrupt("return", o);
case 4:
case "end":
return e.stop()
}
}), e)
})))).apply(this, arguments)
}
}
