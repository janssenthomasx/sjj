/**
 * Module: module_410162
 * Original ID: 410162
 */

(e, t, n) => {

    var r = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = r(n(460849)),
o = r(n(816475));
var i = {
};
t.default = function(e) {

    if (document.body.scrollHeight > (window.innerHeight  ||  document.documentElement.clientHeight)  &&  window.innerWidth > document.body.offsetWidth  ||  e) {

        var t = "ant-scrolling-effect",
        n = new RegExp("".concat(t), "g"),
        r = document.body.className;
        if (e) {

            if (!n.test(r)) return;
            return (0, o.default)(i),
            i = {
            },
        void(document.body.className = r.replace(n, "").trim())
    }
var l = (0, a.default)();
if (l  &&  (i = (0, o.default)({

    position: "relative",
    width: "calc(100% - ".concat(l, "px)")
}), !n.test(r))) {

var u = "".concat(r, " ").concat(t);
document.body.className = u.trim()
}
}
}
}
