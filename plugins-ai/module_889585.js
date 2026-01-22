/**
 * Module: module_889585
 * Original ID: 889585
 */

(e, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.carouselPanelToast = void 0;
var n = "CAROUSEL_PANEL_TOAST_DISABLED_FOREVER",
a = new HSApp.Util.Storage(HSFPConstants.PluginType.Catalog),
o = !1;
t.carouselPanelToast = {

    get disabledOnce() {

        return o
    },
set disabledOnce(e) {

    o = e
},
get disabledForever() {

    return !!a.get(n)
},
set disabledForever(e) {

    a.set(n, e)
},
show: function() {

    var e = this;
    this.disabledOnce  ||  this.disabledForever  ||  LiveHint.show(ResourceManager.getString("livehint_press_shift_to_enable_multiple_entity_selection"), void 0, (function() {

        e.disabledForever = !0, e.disabledOnce = !0, LiveHint.hide()
    }), {

    canclose: !0,
    closeCallback: function() {

        e.disabledOnce = !0
    }
})
},
hide: function() {

    LiveHint.hide()
},
close: function() {

    this.hide(),
    this.disabledOnce = !1
}
}
}
