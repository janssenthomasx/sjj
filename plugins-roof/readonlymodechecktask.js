/**
 * Module: ReadonlyModeCheckTask
 * Original ID: 146147
 * Exports: ReadonlyModeCheckTask
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ReadonlyModeCheckTask = void 0;
var r = a(n(684190)),
o = a(n(999944));
t.ReadonlyModeCheckTask = function() {

    return (0, o.default)((function e(t) {

        (0, r.default)(this, e), this.hideLivehint = !1;
        var n = (t  ||  {
        }).hideLivehint,
    a = void 0  ! ==   n  &&  n;
    this.hideLivehint = a
}), [{

    key: "execute",
    value: function(e, t) {

        var n = HSApp.Util.Url.getQueryStrings();
        if (!e.isSaveas  &&  "readOnly"   == =  (null  ==  n ? void 0 : n.editorMode)) {

            if (!this.hideLivehint  &&  !0  ! ==   e.silent) {

                var a = ResourceManager.getString("save_readonly_design_mode");
                LiveHint.show(a, 1e4, null, {

                    status: LiveHint.statusEnum.warning,
                    canclose: !0
                })
        }
    return Promise.reject({

        status: "cancel"
    })
}
return Promise.resolve({

    status: "success",
    data: {

        readonly: !1
    }
})
}
}])
}()
}
