/**
 * Module: MaterialUtils
 * Original ID: 601749
 * Exports: MaterialUtils
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.MaterialUtils = void 0;
var o = a(n(684190)),
i = a(n(999944));
t.MaterialUtils = function() {

    return (0, i.default)((function e() {

        (0, o.default)(this, e)
    }), null, [{

        key: "getMaterialInitTileSize",
        value: function(e, t, n) {

            var a, o = arguments.length > 3  &&  void 0  ! ==   arguments[3]  &&  arguments[3],
            i = {

                initTileSize_x: t.initTileSize_x,
                initTileSize_y: t.initTileSize_y
            },
        r = e.metadata;
        if (!o) return i;
        var l = ((null   == =  (a = r.extension)  ||  void 0   == =  a  ||  null   == =  (a = a.objInfo)  ||  void 0   == =  a ? void 0 : a.bounding)  ||  []).find((function(e) {

            return e.obj_name   == =  n
        }))  ||  {
    },
s = l.uSize,
c = l.vSize;
return i.initTileSize_x = s, i.initTileSize_y = c, i
}
}])
}()
}
