/**
 * Module: UI
 * Original ID: 383856
 * Exports: UI
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.UI = void 0;
var a = o(n(684190)),
i = o(n(999944)),
r = n(500992),
l = n(325289);
n(789606);
t.UI = function() {

    return (0, i.default)((function e() {

        (0, a.default)(this, e)
    }), [{

        key: "showLogin",
        value: function(e) {

            var t = ResourceManager.getString("plugin_single_device_login_continue_title"),
            n = ResourceManager.getString("plugin_single_device_login_continue_content"),
            o = ResourceManager.getString("plugin_single_device_login_continue_ok_btn"),
            a = ResourceManager.getString("plugin_single_device_login_continue_cancel_btn");
            return this.callModal({

                title: t,
                content: n,
                okButtonContent: o,
                cancelButtonContent: a,
                closable: !1,
                disableOk: e.disableOk,
                disableCancel: e.disableCancel,
                onOk: null  ==  e ? void 0 : e.onOk,
                onCancel: e.onCancel
            })
    }
}, {

key: "showLogout",
value: function(e) {

    var t = ResourceManager.getString("plugin_single_device_login_logout_title"),
    n = ResourceManager.getString("plugin_single_device_login_logout_content"),
    o = ResourceManager.getString("plugin_single_device_login_logout_ok_btn"),
    a = ResourceManager.getString("plugin_single_device_login_logout_cancel_btn"),
    i = ResourceManager.getString("plugin_single_device_login_logout_save_design"),
    r = !1;
    return this.callModal({

        title: t,
        content: n,
        okButtonContent: o,
        cancelButtonContent: a,
        closable: !1,
        checkbox: {

            checkboxText: i,
            checkState: r,
            callback: function(e) {

                r = e
            }
    },
disableOk: e.disableOk,
disableCancel: e.disableCancel,
onOk: function(t) {

    var n;
    null   == =  (n = e.onOk)  ||  void 0   == =  n  ||  n.call(e, {

        key: t.key,
        saveDesign: r
    })
},
onCancel: function(t) {

    var n;
    null   == =  (n = e.onCancel)  ||  void 0   == =  n  ||  n.call(e, {

        key: t.key,
        saveDesign: r
    })
}
})
}
}, {

key: "closeModal",
value: function(e) {

    r.Modal.close(e)
}
}, {

key: "callModal",
value: function(e) {

    var t = (0, l.uuid)(),
    n = new(0, HSApp.UI.AuthPopup)({

        title: e.title,
        description: e.content,
        checkbox: null  ==  e ? void 0 : e.checkbox,
        diablePrev: e.disableCancel,
        diableNext: e.disableOk,
        prev: {

            text: e.cancelButtonContent,
            icon: "hs_xian_tuichudenglu",
            onClick: function() {

                var o;
                null  ==  e  ||  null   == =  (o = e.onCancel)  ||  void 0   == =  o  ||  o.call(e, {

                    key: t
                }), n.hide()
        }
},
next: {

    text: e.okButtonContent,
    icon: "hs_xian_go",
    onClick: function() {

        var o;
        null  ==  e  ||  null   == =  (o = e.onOk)  ||  void 0   == =  o  ||  o.call(e, {

            key: t
        }), n.hide()
}
}
});
n.show()
}
}])
}()
}
