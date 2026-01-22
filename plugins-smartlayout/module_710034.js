/**
 * Module: module_710034
 * Original ID: 710034
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = o(n(684190)),
i = o(n(999944));
t.default = function() {

    return (0, i.default)((function e(t, n) {

        (0, a.default)(this, e), this._handler = t, this._toolbarPlugin = n
    }), [{

        key: "injectDefaultToolbar",
        value: function() {

            var e = this;
            if (!this.toolbarInjected) {

                var t = this._toolbarPlugin.getItem("toolBar_construction", "default"),
                n = {

                    type: "button",
                    label: ResourceManager.getString("plugin_spacerebuild_menuitem_save_origin_design"),
                    name: "plugin_spacerebuild_menuitem_save_origin_design",
                    order: 300,
                    visible: "fp"  ! ==   HSApp.Config.TENANT,
                    onclick: function() {

                        e._handler.onSaveOriginDesignItemClicked()
                    }
            },
        o = {

            type: "button",
            label: ResourceManager.getString("plugin_spacerebuild_menuitem_edit_origin_design"),
            name: "plugin_spacerebuild_menuitem_edit_origin_design",
            order: 400,
            visible: "fp"  ! ==   HSApp.Config.TENANT,
            onclick: function() {

                e._handler.onEditOriginDesignItemClicked()
            }
    };
t  &&  t.add(n), t  &&  t.add(o), this.toolbarInjected = !0
}
}
}])
}()
}
