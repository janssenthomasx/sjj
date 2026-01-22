/**
 * Module: module_820340
 * Original ID: 820340
 */

(e, t, n) => {

    var r = n(836596),
    a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(416996)),
i = r(n(304883));
t.default = function(e) {

    var t = i.useState({

        width: 0,
        height: 0
    }),
n = (0, o.default)(t, 2),
r = n[0],
a = n[1];
return [i.useMemo((function() {

        var t = {
        };
    if (e) {

        var n = r.width,
        a = r.height;
        - 1  ! ==   e.indexOf("height")  &&  a ? t.height = a : -1  ! ==   e.indexOf("minHeight")  &&  a  &&  (t.minHeight = a), -1  ! ==   e.indexOf("width")  &&  n ? t.width = n : -1  ! ==   e.indexOf("minWidth")  &&  n  &&  (t.minWidth = n)
    }
return t
}), [e, r]),
function(e) {

    a({

        width: e.offsetWidth,
        height: e.offsetHeight
    })
}]
}
}
