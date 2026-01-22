/**
 * Module: LoadingCheckTask
 * Original ID: 368700
 * Exports: LoadingCheckTask
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.LoadingCheckTask = void 0;
var r = a(n(796219)),
o = a(n(751224)),
i = a(n(684190)),
s = a(n(999944)),
l = n(11719);
t.LoadingCheckTask = function() {

    return (0, s.default)((function e(t) {

        (0, i.default)(this, e), this.hideLivehint = !1;
        var n = (t  ||  {
        }).hideLivehint,
    a = void 0  ! ==   n  &&  n;
    this.hideLivehint = a
}), [{

    key: "execute",
    value: (e = (0, o.default)(r.default.mark((function e(t, n) {

        return r.default.wrap((function(e) {

            for (;;) switch (e.prev = e.next) {

                case 0:
                if (!l.OpenDesignHandler.loading) {

                    e.next = 1;
                    break
                }
            return this.hideLivehint  ||  MessageBox.create(ResourceManager.getString("plugin_customtails_save_loading"), [ResourceManager.getString("setting_ok")], 0, {

                title: "",
                disablemask: !0
            }).show(), e.abrupt("return", {

            status: "cancel"
        });
    case 1:
    return e.abrupt("return", {

        status: "success"
    });
case 2:
case "end":
return e.stop()
}
}), e, this)
}))), function(t, n) {

return e.apply(this, arguments)
})
}]);
var e
}()
}
