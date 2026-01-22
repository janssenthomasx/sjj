/**
 * Module: Util
 * Original ID: 220642
 * Exports: Util
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Util = void 0,
t.dataURItoBlob = function(e) {

    for (var t = window.atob(e.split(", ")[1]), n = e.split(", ")[0].split(":")[1].split(";")[0], i = new ArrayBuffer(t.length), a = new Uint8Array(i), o = 0; o < t.length; o  +=  1) a[o] = t.charCodeAt(o);
    try {

        return new Blob([i], {

            type: n
        })
} catch (e) {

var r = new(window.WebKitBlobBuilder  ||  window.MozBlobBuilder);
return r.append(i),
r.getBlob(n)
}
};
var a = i(n(684190)),
o = i(n(999944));
t.Util = function() {

    return (0, o.default)((function e() {

        (0, a.default)(this, e)
    }), null, [{

        key: "floorNumberToName",
        value: function(e) {

            var t = e < 0 ? ResourceManager.getString("active_layer_basement_prefix") : ResourceManager.getString("active_layer_floor_prefix"),
            n = e < 0 ? ResourceManager.getString("active_layer_basement_suffix") : ResourceManager.getString("active_layer_floor_suffix");
            return "".concat(t).concat(Math.abs(e)).concat(n)
        }
}, {

key: "floorNameToNumber",
value: function(e) {

    var t = (e.match(/\d+/)  ||  [])[0];
    switch ((e.match(/[BF]/)  ||  [])[0]) {

        case "F":
        return parseInt(t);
        case "B":
        return -Math.abs(parseInt(t));
        default:
        return 0
    }
}
}])
}()
}
