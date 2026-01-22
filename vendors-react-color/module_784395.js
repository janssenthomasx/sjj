/**
 * Module: module_784395
 * Original ID: 784395
 */

(e, t) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
t.default = function(e, t, n) {

    var r = function e(r, a) {

        r.path = a  ||  "",
        r.isFile ? r.file((function(e) {

            n(e)  &&  (r.fullPath  &&  !e.webkitRelativePath  &&  (Object.defineProperties(e, {

                webkitRelativePath: {

                    writable: !0
                }
        }), e.webkitRelativePath = r.fullPath.replace(/^\//, ""), Object.defineProperties(e, {

        webkitRelativePath: {

            writable: !1
        }
})), t([e]))
})) : r.isDirectory  &&  function(e, t) {

var n = e.createReader(),
r = [];
! function e() {

    n.readEntries((function(n) {

        var a = Array.prototype.slice.apply(n);
        r = r.concat(a), a.length ? e() : t(r)
    }))
}()
}(r, (function(t) {

t.forEach((function(t) {

    e(t, "".concat(a).concat(r.name, "/"))
}))
}))
};
e.forEach((function(e) {

    r(e.webkitGetAsEntry())
}))
}
}
